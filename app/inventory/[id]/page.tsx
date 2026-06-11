import { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import VehicleDetailPage from "@/components/vehicles/VehicleDetailPage";

interface Props {
    params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const vehicle = await prisma.vehicle.findUnique({
        where: { id: params.id },
    });

    if (!vehicle) return { title: "Vehicle Not Found" };

    const titleStr = `${vehicle.year} ${vehicle.make} ${vehicle.model} - Japanese Used Car for Sale`;
    const descStr = `Import ${vehicle.year} ${vehicle.make} ${vehicle.model} from Japan auctions via DVM JAPAN. Stock ID: ${vehicle.stockId}, ${vehicle.mileage?.toLocaleString()}km, ${vehicle.fuelType}, ${vehicle.transmission}. Quality guaranteed.`;

    return {
        title: titleStr,
        description: descStr,
        openGraph: {
            title: titleStr,
            description: descStr,
            images: JSON.parse(vehicle.images || "[]").slice(0, 1),
        }
    };
}

export default async function Page({ params }: Props) {
    const v = await prisma.vehicle.findUnique({
        where: { id: params.id },
    });

    if (!v) {
        notFound();
    }

    const images = JSON.parse(v.images || "[]");

    // Schema.org Car & Product JSON-LD
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Car",
        "name": `${v.year} ${v.make} ${v.model}`,
        "description": v.description,
        "image": images,
        "brand": {
            "@type": "Brand",
            "name": v.make
        },
        "modelDate": v.year,
        "vehicleConfiguration": v.bodyType,
        "fuelType": v.fuelType,
        "vehicleTransmission": v.transmission,
        "mileageFromOdometer": {
            "@type": "QuantitativeValue",
            "value": v.mileage,
            "unitCode": "KMT"
        },
        "color": v.color,
        "offers": {
            "@type": "Offer",
            "priceCurrency": v.currency,
            "price": v.price,
            "itemCondition": "https://schema.org/UsedCondition",
            "availability": "https://schema.org/InStock",
            "url": `https://www.dvmjapan.com/inventory/${v.id}`
        }
    };

    // Map Prisma to Frontend Vehicle type
    const vehicle = {
        id: v.id,
        stockId: v.stockId,
        make: v.make,
        model: v.model,
        year: v.year,
        price: { fob: v.price, cif: v.priceCif ?? undefined, currency: v.currency },
        engine: { displacement: (v.engineSize || 0).toString(), type: "", fuel: v.fuelType },
        transmission: v.transmission,
        mileage: v.mileage,
        color: v.color,
        images: images,
        bodyType: v.bodyType || "",
        driveType: v.driveType || "",
        auctionGrade: v.auctionGrade || "",
        condition: v.condition || "",
        location: v.location,
        features: JSON.parse(v.features || "[]"),
        description: v.description || "",
        chassis: v.chassis ?? undefined,
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <VehicleDetailPage vehicle={vehicle as any} />
        </>
    );
}

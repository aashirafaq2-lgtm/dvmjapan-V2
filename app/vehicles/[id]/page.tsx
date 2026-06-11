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

    return {
        title: `${vehicle.year} ${vehicle.make} ${vehicle.model} | DVM JAPAN`,
        description: `Buy this ${vehicle.year} ${vehicle.make} ${vehicle.model} from Japan. Stock No: ${vehicle.stockId}, Mileage: ${vehicle.mileage}km. ${vehicle.description?.substring(0, 160)}...`,
    };
}

export default async function Page({ params }: Props) {
    const v = await prisma.vehicle.findUnique({
        where: { id: params.id },
    });

    if (!v) {
        notFound();
    }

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
        images: JSON.parse(v.images || "[]"),
        bodyType: v.bodyType || "",
        driveType: v.driveType || "",
        auctionGrade: v.auctionGrade || "",
        condition: v.condition || "",
        location: v.location,
        features: JSON.parse(v.features || "[]"),
        description: v.description || "",
        chassis: v.chassis ?? undefined,
    };

    return <VehicleDetailPage vehicle={vehicle as any} />;
}

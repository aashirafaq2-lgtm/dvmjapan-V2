import { PrismaClient } from '@prisma/client';

const oldDbUrl = "postgresql://root:I64P9t9h9Y7d726b@187.77.152.99:5432/dvmjapan?schema=public";
const newDbUrl = "postgresql://neondb_owner:npg_9mGY3bECnPgM@ep-noisy-rain-aq2ooqqj.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require";

async function main() {
    const oldPrisma = new PrismaClient({ datasourceUrl: oldDbUrl });
    const newPrisma = new PrismaClient({ datasourceUrl: newDbUrl });

    try {
        console.log("Fetching data from OLD database...");
        const users = await oldPrisma.user.findMany();
        const vehicles = await oldPrisma.vehicle.findMany();
        const inquiries = await oldPrisma.inquiry.findMany();
        const auctions = await oldPrisma.auctionListing.findMany();
        const content = await oldPrisma.content.findMany();

        console.log(`Found ${users.length} users, ${vehicles.length} vehicles, ${inquiries.length} inquiries.`);

        console.log("Migrating Users...");
        for (const user of users) {
            await newPrisma.user.upsert({
                where: { email: user.email },
                update: user,
                create: user,
            });
        }

        console.log("Migrating Vehicles...");
        for (const vehicle of vehicles) {
            await newPrisma.vehicle.upsert({
                where: { stockId: vehicle.stockId },
                update: vehicle,
                create: vehicle,
            });
        }

        console.log("Migrating Inquiries...");
        for (const inquiry of inquiries) {
            await newPrisma.inquiry.upsert({
                where: { id: inquiry.id },
                update: inquiry,
                create: inquiry,
            });
        }

        console.log("Migrating Auctions...");
        for (const auction of auctions) {
            await newPrisma.auctionListing.upsert({
                where: { id: auction.id },
                update: auction,
                create: auction,
            });
        }

        console.log("Migrating Content...");
        for (const c of content) {
            await newPrisma.content.upsert({
                where: { key: c.key },
                update: c,
                create: c,
            });
        }

        console.log("SUCCESS: Data migration completed!");
    } catch (error) {
        console.error("Migration failed:", error);
    } finally {
        await oldPrisma.$disconnect();
        await newPrisma.$disconnect();
    }
}

main();

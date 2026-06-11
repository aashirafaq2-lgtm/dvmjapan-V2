import axios from 'axios';
import * as cheerio from 'cheerio';
import { PrismaClient } from '@prisma/client';
import sharp from 'sharp';
import { v2 as cloudinary } from 'cloudinary';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const LOGO_PATH = path.join(process.cwd(), 'public', 'logo.png');

async function downloadImage(url: string): Promise<Buffer> {
    const response = await axios.get(url, { responseType: 'arraybuffer', timeout: 30000 });
    return Buffer.from(response.data);
}

async function addWatermark(imageBuffer: Buffer): Promise<Buffer> {
    if (!fs.existsSync(LOGO_PATH)) return imageBuffer;
    try {
        const image = sharp(imageBuffer);
        const metadata = await image.metadata();
        const logoWidth = Math.round((metadata.width || 800) * 0.18);
        const logoBuffer = await sharp(LOGO_PATH).resize(logoWidth).png().toBuffer();
        return await image.composite([{ input: logoBuffer, gravity: 'southeast' }]).jpeg({ quality: 85 }).toBuffer();
    } catch { return imageBuffer; }
}

async function uploadToCloudinary(buffer: Buffer, stockId: string): Promise<string> {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream({ folder: `DVM_JAPAN/MANUAL/${stockId}` }, (error, result) => {
            if (error) reject(error); else resolve(result?.secure_url || '');
        }).end(buffer);
    });
}

async function scrapeSingle(url: string) {
    console.log(`🚀 Adding vehicle from: ${url}`);
    const { data: html } = await axios.get(url);
    const $ = cheerio.load(html);

    const title = $('h1').first().text().trim();
    const stockId = `DVM-MDK-${url.split('/').pop()}`;

    const details: any = { make: title.split(' ')[0], model: title.split(' ').slice(1).join(' ') };
    $('.specs-table tr').each((i, el) => {
        const label = $(el).find('th').text().toLowerCase();
        const value = $(el).find('td').text().trim();
        if (label.includes('year')) details.year = parseInt(value);
        if (label.includes('mileage')) details.mileage = parseInt(value.replace(/[^\d]/g, ''));
        if (label.includes('transmission')) details.transmission = value.includes('Auto') ? 'Automatic' : 'Manual';
        if (label.includes('fuel')) details.fuelType = value;
        if (label.includes('location')) details.location = value;
    });

    // Simple Price Extraction (from our previous fix)
    let priceUsd = 0;
    const priceSelectors = ['span.vehicle-price-discounted', 'span.vehicle-price', '.fob-price span'];
    for (const sel of priceSelectors) {
        const txt = $(sel).first().text().trim();
        if (txt.includes('$')) {
            priceUsd = parseInt(txt.replace(/[^\d]/g, '')) || 0;
            if (priceUsd > 0) break;
        }
    }

    const images: string[] = [];
    $('.carousel-item img, .vehicle-thumb-item img').each((i, el) => {
        const src = $(el).attr('src') || $(el).attr('data-src');
        if (src && !src.includes('logo') && images.length < 5) {
            images.push(src.startsWith('http') ? src : 'https://mdkjapan.com' + src);
        }
    });

    const cloudUrls: string[] = [];
    for (const imgUrl of images) {
        try {
            const buf = await downloadImage(imgUrl);
            const cdnUrl = await uploadToCloudinary(await addWatermark(buf), stockId);
            if (cdnUrl) cloudUrls.push(cdnUrl);
        } catch { }
    }

    await prisma.vehicle.upsert({
        where: { stockId },
        update: {},
        create: {
            stockId,
            make: details.make.toUpperCase(),
            model: details.model,
            year: details.year || 2018,
            price: priceUsd,
            currency: 'USD',
            mileage: details.mileage || 0,
            transmission: details.transmission || 'Automatic',
            fuelType: details.fuelType || 'Petrol',
            bodyType: 'Used Car',
            location: details.location || 'Japan',
            images: JSON.stringify(cloudUrls),
            status: 'available',
            description: `${title} - Now available at DVM Japan.`,
            features: JSON.stringify(['AC', 'Power Windows', 'FM Radio']),
            condition: 'Used',
            color: 'White'
        }
    });

    console.log(`✅ Vehicle Added Successfully: ${title} ($${priceUsd})`);
}

const targetUrl = process.argv[2];
if (!targetUrl) {
    console.error('Usage: npx tsx scripts/add-single-mdk.ts <URL>');
    process.exit(1);
}

scrapeSingle(targetUrl).catch(console.error).finally(() => prisma.$disconnect());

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

const BASE_URL = 'https://www.tc-v.com';
const SEARCH_URL = 'https://www.tc-v.com/used_car/';
const LOGO_PATH = path.join(process.cwd(), 'public', 'logo.png');

async function delay(ms: number) {
    return new Promise(r => setTimeout(r, ms));
}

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
        cloudinary.uploader.upload_stream({ folder: `DVM_JAPAN/TCV_${stockId}` }, (error, result) => {
            if (error) reject(error); else resolve(result?.secure_url || '');
        }).end(buffer);
    });
}

async function scrapeTCV() {
    console.log('🚀 Starting TCV (TradeCarView) Perfection Scraper...');
    let count = 0;
    let page = 1;

    while (count < 200) {
        console.log(`\n--- Fetching Page ${page} ---`);
        const { data: html } = await axios.get(`${SEARCH_URL}?pn=${page}`, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36' }
        });
        const $ = cheerio.load(html);

        const links: string[] = [];
        $('a.title-wrap__title').each((i, el) => {
            const href = $(el).attr('href');
            if (href) links.push(href.startsWith('http') ? href : BASE_URL + href);
        });

        if (links.length === 0) break;

        for (const link of links) {
            if (count >= 200) break;
            try {
                await delay(2000);
                const { data: vHtml } = await axios.get(link, {
                    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36' }
                });
                const v$ = cheerio.load(vHtml);

                const title = v$('h1').first().text().trim();
                const priceFob = parseInt(v$('.price-box__price, .price-fob').first().text().replace(/[^\d]/g, '')) || 0;

                const specs: any = {};
                v$('th').each((i, el) => {
                    const label = v$(el).text().trim().toLowerCase();
                    const value = v$(el).next('td').text().trim();
                    if (label) specs[label] = value;
                });

                const stockId = `DVM-TCV-${Math.floor(100000 + Math.random() * 900000)}`;

                // Get 3 images
                const imgs: string[] = [];
                v$('.sh_gallery_item img, .detail_gallery img').each((i, el) => {
                    const src = $(el).attr('src') || $(el).attr('data-src');
                    if (src && !src.includes('logo') && imgs.length < 3) {
                        imgs.push(src.startsWith('http') ? src : BASE_URL + src);
                    }
                });

                const cloudUrls: string[] = [];
                for (const imgUrl of imgs) {
                    try {
                        const buf = await downloadImage(imgUrl);
                        const cdnUrl = await uploadToCloudinary(await addWatermark(buf), stockId);
                        if (cdnUrl) cloudUrls.push(cdnUrl);
                    } catch { }
                }

                await prisma.vehicle.create({
                    data: {
                        stockId,
                        make: title.split(' ')[0].toUpperCase(),
                        model: title.split(' ').slice(1).join(' '),
                        year: parseInt(specs['year']) || 2019,
                        price: priceFob,
                        currency: 'USD',
                        mileage: parseInt(specs['mileage']?.replace(/[^\d]/g, '')) || 0,
                        bodyType: specs['body type'] || 'Sedan',
                        transmission: specs['transmission'] || 'Automatic',
                        fuelType: specs['fuel'] || 'Petrol',
                        location: 'Japan',
                        color: specs['color'] || 'Pearl',
                        condition: 'Used',
                        images: JSON.stringify(cloudUrls.length > 0 ? cloudUrls : imgs),
                        status: 'available',
                        description: `${title} - Exported by DVM Japan. Certified high grade stock.`,
                        features: JSON.stringify(['AC', 'Power Steering', 'Power Windows', 'ABS']),
                    }
                });

                count++;
                console.log(`[${count}/200] Added ${title} - $${priceFob}`);
            } catch (e) { console.log('Link skip'); }
        }
        page++;
    }
    console.log('\n🎉 TCV Import Complete!');
}

scrapeTCV().catch(console.error).finally(() => prisma.$disconnect());

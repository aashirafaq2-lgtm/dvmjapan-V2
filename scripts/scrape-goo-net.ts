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

const BASE_URL = 'https://www.goo-net-exchange.com';
const LOGO_PATH = path.join(process.cwd(), 'public', 'logo.png');
const EXCHANGE_RATE = 0.0065;

const USER_AGENTS = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
];

async function delay(ms: number) {
    return new Promise(r => setTimeout(r, ms));
}

async function downloadImage(url: string): Promise<Buffer> {
    const response = await axios.get(url, {
        responseType: 'arraybuffer',
        timeout: 30000,
        headers: { 'User-Agent': USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)] }
    });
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
        cloudinary.uploader.upload_stream({ folder: `DVM_JAPAN/GOO_${stockId}` }, (error, result) => {
            if (error) reject(error); else resolve(result?.secure_url || '');
        }).end(buffer);
    });
}

async function scrapeGooNet() {
    console.log('--- Goo-net High Performance Car Scraper ---');
    let count = 0;
    let page = 1;

    while (count < 400) {
        console.log(`\nFetching Search Page ${page}...`);
        await delay(5000 + Math.random() * 5000);

        try {
            const searchUrl = `${BASE_URL}/php/search/summary.php?page=${page}`;
            const { data: html } = await axios.get(searchUrl, {
                headers: {
                    'User-Agent': USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)],
                    'Referer': 'https://www.google.com/',
                    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8'
                }
            });
            const $ = cheerio.load(html);

            const links: string[] = [];
            $('.item_box a, a.spread_link_new_tab').each((i, el) => {
                const href = $(el).attr('href');
                if (href) links.push(href.startsWith('http') ? href : BASE_URL + href);
            });

            const uniqueLinks = [...new Set(links)];
            console.log(`Found ${uniqueLinks.length} vehicles.`);

            if (uniqueLinks.length === 0) {
                console.log('No links found. Possible block. Waiting longer...');
                await delay(30000);
                page++;
                continue;
            }

            for (const link of uniqueLinks) {
                if (count >= 400) break;
                try {
                    await delay(3000 + Math.random() * 3000);
                    const { data: vHtml } = await axios.get(link, {
                        headers: { 'User-Agent': USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)] }
                    });
                    const v$ = cheerio.load(vHtml);

                    const title = v$('h1').text().trim();
                    const jpyPrice = parseInt(v$('.price_body .num').text().replace(/[^0-9]/g, '')) || 0;
                    const usdPrice = Math.round(jpyPrice * EXCHANGE_RATE);

                    const specs: any = {};
                    v$('.specs_table tr').each((i, el) => {
                        const label = v$(el).find('th').text().trim().toLowerCase();
                        specs[label] = v$(el).find('td').text().trim();
                    });

                    const stockId = `DVM-GOO-${Math.floor(100000 + Math.random() * 900000)}`;

                    const imgs: string[] = [];
                    v$('img').each((i, el) => {
                        const src = v$(el).attr('src');
                        if (src?.includes('stock') && !src.includes('logo')) imgs.push(src);
                    });

                    const cloudUrls: string[] = [];
                    for (const imgUrl of imgs.slice(0, 3)) {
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
                            price: usdPrice,
                            currency: 'USD',
                            mileage: parseInt(specs['mileage']?.replace(/[^0-9]/g, '')) || 0,
                            bodyType: specs['body style'] || 'Sedan',
                            transmission: specs['transmission'] || 'Automatic',
                            fuelType: specs['fuel'] || 'Petrol',
                            location: 'Japan',
                            color: 'Stock',
                            condition: 'Used',
                            features: JSON.stringify([]),
                            images: JSON.stringify(cloudUrls.length > 0 ? cloudUrls : imgs.slice(0, 3)),
                            status: 'available',
                            description: `${title} imported for DVM Japan. High quality and inspected.`,
                        }
                    });

                    count++;
                    console.log(`[${count}/400] Added ${title} - $${usdPrice}`);
                } catch (e) { console.log('Error vehicle link skip'); }
            }
            page++;
        } catch (e) {
            console.log('Search page error, retrying...');
            await delay(10000);
        }
    }
}

scrapeGooNet().catch(console.error).finally(() => prisma.$disconnect());

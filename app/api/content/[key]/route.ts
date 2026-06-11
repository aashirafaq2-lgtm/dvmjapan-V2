import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAuthFromRequest, verifyToken } from "@/lib/auth";
import { siteConfig } from "@/lib/site-config";

const PRISMA_KEYS = ["site_config", "hero", "faq", "testimonials", "seo", "pricing", "blog"];

const defaultHero = {
  eyebrow: "Premium Japanese Imports",
  title: "Drive Your Dream Car Home",
  subtitle: "From Japan's finest auctions to your driveway. Quality-checked, hassle-free.",
  ctaPrimary: "Browse Inventory",
  ctaSecondary: "How It Works",
};

const defaultFaq: { question: string; answer: string }[] = [];
const defaultTestimonials: { name: string; role: string; text: string; rating: number }[] = [];
const defaultSeo = {
  pages: [
    { path: "/", title: "Home", metaTitle: "DVM JAPAN - Premium Japanese Car Import Marketplace", metaDesc: "Import high-quality used Japanese vehicles." },
    { path: "/inventory", title: "Inventory", metaTitle: "Vehicle Inventory - Browse Japanese Cars", metaDesc: "Browse our extensive inventory." },
    { path: "/about", title: "About", metaTitle: "About Us - DVM JAPAN", metaDesc: "Your trusted partner for Japanese vehicle imports." },
  ],
};
const defaultPricing = {
  rules: [
    { id: "1", name: "Base Shipping Cost - Africa", amount: "$2,700", type: "Shipping" },
    { id: "2", name: "Base Shipping Cost - Middle East", amount: "$2,200", type: "Shipping" },
    { id: "3", name: "Insurance Rate", amount: "2%", type: "Insurance" },
    { id: "4", name: "Documentation Fee", amount: "$300", type: "Service" },
  ],
  notes: "Vehicle prices are set individually based on auction purchase price, market value, and condition. Shipping costs vary by destination and vehicle size.",
};
const defaultBlog: { id: string; title: string; slug: string; excerpt: string; content: string; author: string; publishedAt: string; image: string; category: string; tags: string[] }[] = [
  {
    id: "1",
    slug: "how-to-buy-from-japan-auctions",
    title: "How to Buy Cars Directly from Japanese Auctions",
    excerpt: "A comprehensive guide on searching, bidding, and winning your dream car from Japan's largest auction houses.",
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80",
    author: "DVM Japan Expert",
    publishedAt: "2024-05-15",
    category: "Guides",
    content: "## How to Buy Cars Directly from Japanese Auctions\n\nJapan hosts over 150 dedicated vehicle auction houses every week. DVM JAPAN gives you direct access to bid on any of these vehicles.\n\n## Step 1: Choose Your Vehicle\nBrowse DVM JAPAN's live inventory or tell us your requirements (make, model, year, budget).\n\n## Step 2: DVM Bids on Your Behalf\nOur experienced auction team monitors listings and bids competitively to secure your vehicle at the best price.\n\n## Step 3: Inspection & Export\nEvery vehicle passes a JEVIC pre-export inspection before leaving Japan.\n\n## Step 4: Shipping to Your Country\nWe arrange RORO or Container shipping to your nearest port with full tracking.",
    tags: ["Auction", "Import Guide", "DVM JAPAN"]
  },
  {
    id: "2",
    slug: "top-5-reliable-japanese-suvs",
    title: "Top 5 Most Reliable Japanese SUVs for Export",
    excerpt: "Looking for durability? Check out our top picks for SUVs that perform exceptionally well in all climates.",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80",
    author: "DVM Japan Expert",
    publishedAt: "2024-05-20",
    category: "Reviews",
    content: "## Top 5 Most Reliable Japanese SUVs for Global Export\n\nWhen it comes to quality, durability, and resale value, Japanese SUVs are unmatched. DVM JAPAN sources thousands of these vehicles weekly.\n\n## 1. Toyota Land Cruiser\nGlobally recognized as the most reliable 4x4. Excels on rough terrain in Africa and the Caribbean.\n\n## 2. Nissan X-Trail\nPerfect for UK and Ireland export. Excellent fuel economy and modern safety features.\n\n## 3. Toyota RAV4\nA best-seller worldwide with exceptional reliability and low running costs.\n\n## 4. Honda CR-V\nRenowned for spacious interior and low maintenance. Ideal for Jamaica and East Africa buyers.\n\n## 5. Mitsubishi Outlander\nPowerful SUV favored by buyers in Zambia and Zimbabwe for on and off-road performance.",
    tags: ["SUV", "Reliability", "Toyota", "DVM JAPAN"]
  },
  {
    id: "3",
    slug: "import-used-cars-japan-jamaica-guide",
    title: "Importing Used Cars from Japan to Jamaica: The Ultimate Guide (2026)",
    excerpt: "Everything you need to know about age limits, import permits, and Kingston port shipping for your next Japanese car.",
    image: "https://images.unsplash.com/photo-1543731068-7e0f5beff43a?q=80&w=1000&auto=format&fit=crop",
    author: "DVM Compliance Office",
    publishedAt: "2024-06-10",
    category: "Market Guides",
    content: "## Importing Used Cars from Japan to Jamaica\n\nJamaica is one of the most active markets for Japanese used cars. DVM JAPAN is the trusted exporter for Jamaican buyers.\n\n## Age Limit\nAll imported vehicles must be no older than 5-6 years from manufacture date.\n\n## Required Documents\n- Import Permit from Jamaica Trade Board\n- Bill of Lading\n- Export Certificate from Japan\n- DVM JAPAN Invoice\n\n## Shipping\nDVM JAPAN ships to Kingston Port and Montego Bay. Transit time: 30-45 days.\n\n## Costs\nTypical RORO shipping to Jamaica: approximately $2,000 USD. Contact DVM JAPAN for a full quote.",
    tags: ["Jamaica", "Import Rules", "DVM JAPAN", "Kingston Port"]
  },
  {
    id: "4",
    slug: "choice-dvm-japan-africa-buyers",
    title: "Why DVM Japan is the #1 Choice for African Car Buyers",
    excerpt: "Focusing on Kenya, Tanzania, and Zambia, learn how DVM Japan manages QISJ/JEVIC inspections and Mombasa port delivery.",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=80",
    author: "DVM Logistics Manager",
    publishedAt: "2024-06-11",
    category: "Shipping",
    content: "## Why DVM JAPAN is the #1 Choice for African Car Buyers\n\nAfrica is the largest global market for Japanese used cars. DVM JAPAN ships to Kenya, Tanzania, Uganda, Zambia, and Zimbabwe.\n\n## Kenya: Mombasa Port\nDVM JAPAN ships to Mombasa Port. Vehicles must be under 8 years old with QISJ inspection. Transit: 25-35 days.\n\n## Tanzania: Dar es Salaam\nMain hub for East and Central Africa. DVM JAPAN handles full documentation.\n\n## Zambia: Via Dar es Salaam\nFull transit arranged from Japan to Lusaka via trusted car-carrier partners.\n\n## Why Choose DVM JAPAN?\n- Direct auction access\n- Transparent pricing\n- Full JEVIC documentation\n- Dedicated Africa export team",
    tags: ["Africa", "Kenya", "Mombasa", "Zambia", "DVM JAPAN"]
  },
  {
    id: "5",
    slug: "japanese-used-car-auction-save-money",
    title: "Japanese Used Car Auction: How to Save 30% on Market Price with DVM",
    excerpt: "Stop paying retail. Learn how DVM Japan gives you direct access to bid at USS, TAA, and CAA auction houses for the best rates.",
    image: "https://images.unsplash.com/photo-1517524204412-1a989ef7af30?q=80&w=2000&auto=format&fit=crop",
    author: "DVM Auction Specialist",
    publishedAt: "2024-06-12",
    category: "Savings",
    content: "## Save 30% on Market Price with DVM JAPAN Japan Auctions\n\nBuying directly through DVM JAPAN's auction access means paying wholesale auction price, often 20-35% cheaper than retail.\n\n## Japan's Major Auction Houses\n- USS - Japan's largest network\n- TAA - Toyota group auctions\n- CAA - Central Auto Auction\n- HAA Kobe - Popular export vehicles\n\n## Auction Grading System\n- Grade 5: Perfect condition\n- Grade 4: Excellent, minor marks\n- Grade 3.5: Good condition (DVM recommends 3.5+)\n- Grade 3: Average\n\n## DVM JAPAN Fees\nFlat fee model. No hidden commissions. You pay auction price plus a transparent DVM service fee.",
    tags: ["Auction", "Japan Auction", "USS", "DVM JAPAN", "Save Money"]
  }
];


function getDefaultForKey(key: string): unknown {
  if (key === "site_config") return siteConfig;
  if (key === "hero") return defaultHero;
  if (key === "faq") return defaultFaq;
  if (key === "testimonials") return defaultTestimonials;
  if (key === "seo") return defaultSeo;
  if (key === "pricing") return defaultPricing;
  if (key === "blog") return defaultBlog;
  return null;
}

/** GET: from Prisma for site_config/hero; else 404 (no proxy). */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ key: string }> }
) {
  const { key } = await params;
  if (!key) return NextResponse.json({ error: "Missing key" }, { status: 400 });

  if (!PRISMA_KEYS.includes(key)) {
    return NextResponse.json({ error: "Unknown content key" }, { status: 404 });
  }

  try {
    const row = await prisma.content.findUnique({
      where: { key },
    });
    if (row?.value != null) {
      try {
        return NextResponse.json({ data: JSON.parse(row.value) });
      } catch {
        return NextResponse.json({ data: row.value });
      }
    }
  } catch {
    // DB error
  }
  const fallback = getDefaultForKey(key);
  return NextResponse.json(fallback != null ? { data: fallback } : {});
}

/** PUT: admin only; save to Prisma for site_config/hero. */
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ key: string }> }
) {
  const { key } = await params;
  if (!key) return NextResponse.json({ error: "Missing key" }, { status: 400 });

  if (!PRISMA_KEYS.includes(key)) {
    return NextResponse.json({ error: "Unknown content key" }, { status: 404 });
  }

  const token = getAuthFromRequest(req);
  const payload = token ? verifyToken(token) : null;
  if (!payload || payload.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const value = (body as { value?: unknown })?.value ?? body;
  if (value === undefined || value === null) {
    return NextResponse.json({ error: "Missing value" }, { status: 400 });
  }

  try {
    await prisma.content.upsert({
      where: { key },
      create: { key, value: JSON.stringify(value) },
      update: { value: JSON.stringify(value) },
    });
    return NextResponse.json({ success: true, data: value });
  } catch (e) {
    console.error("Content save error:", e);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}

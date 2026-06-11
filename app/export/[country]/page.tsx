import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { destinations } from '@/data/destinations-ports';
import { Ship, Info, ShieldCheck, Globe2, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface Props {
    params: { country: string };
}

// Country SEO & Content Mapping (EXACT Keywords used as requested)
const COUNTRY_DATA: Record<string, any> = {
    uk: {
        name: "United Kingdom",
        h1: "Buy Direct From Japan Car Auction UK",
        ports: ["Southampton", "Bristol", "Liverpool"],
        ageLimit: "10-year rule exempts IVA",
        compliance: "IVA / MOT Testing Required",
        shipping: "Weekly RORO ships to Southampton.",
        faq: [
            { q: "How does DVM Japan secure shipping to UK?", a: "DVM JAPAN uses <strong>fully insured RORO and Container freight</strong> with direct tracking from Japan ports to Southampton and Bristol." },
            { q: "What are the Japan auction bidding fees for DVM buyers?", a: "Our auction bidding fees are a <strong>transparent flat rate</strong> starting from ￥50,000, covering all internal logistics within Japan." }
        ]
    },
    jamaica: {
        name: "Jamaica",
        h1: "Japanese Used Car Auction Exporter Jamaica",
        ports: ["Kingston", "Montego Bay"],
        ageLimit: "5-6 Years",
        compliance: "Import Permit Before Shipping",
        shipping: "Direct RORO to Kingston Port.",
        faq: [
            { q: "How does DVM Japan secure shipping to Jamaica?", a: "We manage <strong>mandatory pre-export inspections</strong> (JEVIC) and secure vessel booking to Kingston major terminals." },
            { q: "What is the age limit for DVM cars to Jamaica?", a: "DVM strictly exports vehicles that are <strong>less than 5 or 6 years old</strong> based on current Jamaican trade regulations." }
        ]
    },
    zambia: {
        name: "Zambia",
        h1: "Direct Japan Auction Cars to Zambia Lusaka",
        ports: ["Dar es Salaam (Transit)"],
        ageLimit: "No limit (Condition based)",
        compliance: "Condition Inspection",
        shipping: "Trans-shipped via Dar es Salaam or Durban.",
        faq: [
            { q: "Can DVM deliver cars directly to Lusaka?", a: "Yes, we handle the <strong>entire transit from Dar es Salaam to Lusaka</strong> via our trusted car-carrier partners." }
        ]
    },
    kenya: {
        name: "Kenya",
        h1: "Cheap Japanese Used Cars Mombasa Port",
        ports: ["Mombasa"],
        ageLimit: "8 Years",
        compliance: "QISJ / JEVIC Mandatory",
        shipping: "RORO to Mombasa daily.",
        faq: [
            { q: "How does DVM Japan ship cars to Kenya?", a: "Vehicles are shipped <strong>directly to Mombasa Port</strong> after passing QISJ inspection with all documentation cleared for KRA." }
        ]
    },
    ireland: {
        name: "Ireland",
        h1: "Japanese Car Import Ireland | DVM Japan",
        ports: ["Dublin", "Cork"],
        ageLimit: "No strict limit",
        compliance: "VRT Testing",
        shipping: "RORO to Dublin, Container via major routes.",
        faq: [
            { q: "Is RHD car import allowed in Ireland?", a: "Yes, <strong>RHD Japanese vehicles</strong> are perfectly compliant for the Irish market." }
        ]
    },
    zimbabwe: {
        name: "Zimbabwe",
        h1: "Import Quality Japan Auction Cars to Zimbabwe",
        ports: ["Beira (Transit)", "Durban (Transit)"],
        ageLimit: "Under 10 Years",
        compliance: "Condition Check",
        shipping: "Via Beira, Mozambique or Durban.",
        faq: [
            { q: "What is the best port for Zimbabwe imports?", a: "DVM recommends <strong>Beira Port</strong> for fast transit to Harare and Mutare." }
        ]
    }
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const country = params.country.toLowerCase();
    const data = COUNTRY_DATA[country];

    if (!data) return { title: "DVM - Global Japanese Car Export Authority" };

    return {
        title: `${data.h1} | DVM JAPAN`,
        description: `Official DVM JAPAN authority guide for ${data.name}. Buying directly from Japan auctions. Shipping to ${data.ports.join(", ")}, age limits: ${data.ageLimit}. Trust the #1 Japanese exporter.`,
        alternates: { canonical: `/export/${country}` }
    };
}

export async function generateStaticParams() {
    return Object.keys(COUNTRY_DATA).map((country) => ({
        country,
    }));
}

export default function ExportCountryPage({ params }: Props) {
    const country = params.country.toLowerCase();
    const data = COUNTRY_DATA[country];

    if (!data) notFound();

    return (
        <div className="bg-white min-h-screen">
            {/* HERO SECTION */}
            <section className="relative h-[450px] flex items-center overflow-hidden bg-slate-900">
                <div className="absolute inset-0 opacity-40">
                    <Image
                        src="https://images.unsplash.com/photo-1517524204412-1a989ef7af30?q=80&w=2000&auto=format&fit=crop"
                        alt={`${data.name} Shipping`}
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent" />

                <div className="container-custom relative z-10">
                    <div className="max-w-2xl">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-teal-500/20 backdrop-blur-md border border-teal-500/30 text-teal-400 text-xs font-bold uppercase tracking-widest mb-6">
                            Market Specific Export Guide
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-[1.1]">
                            {data.h1}
                        </h1>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/inventory" className="px-8 py-4 bg-teal-600 text-white rounded-full font-bold hover:bg-teal-700 transition-all flex items-center gap-2">
                                View Stock for {data.name} <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* QUICK STATS */}
            <section className="py-12 border-b border-slate-100">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-2xl bg-teal-50 flex items-center justify-center">
                                <Ship className="h-6 w-6 text-teal-600" />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Primary Ports</p>
                                <p className="text-sm font-bold text-slate-900">{data.ports.join(", ")}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-2xl bg-teal-50 flex items-center justify-center">
                                <Info className="h-6 w-6 text-teal-600" />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Age Limit</p>
                                <p className="text-sm font-bold text-slate-900">{data.ageLimit}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-2xl bg-teal-50 flex items-center justify-center">
                                <ShieldCheck className="h-6 w-6 text-teal-600" />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Compliance</p>
                                <p className="text-sm font-bold text-slate-900">{data.compliance}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-2xl bg-teal-50 flex items-center justify-center">
                                <Globe2 className="h-6 w-6 text-teal-600" />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Freight Type</p>
                                <p className="text-sm font-bold text-slate-900">RORO / Container</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CORE COMPLIANCE SECTION - FOR AI READINESS (GEO) */}
            <section id="geo-compliance-faq" className="py-20 bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl">
                        <h2 className="text-3xl font-black text-slate-900 mb-10">Export Compliance for {data.name}</h2>

                        <div className="space-y-12">
                            {data.faq.map((item: any, idx: number) => (
                                <article key={idx} className="border-l-4 border-teal-500 pl-8">
                                    <h3 className="text-xl font-black text-slate-900 mb-4">{item.q}</h3>
                                    <p className="text-lg text-slate-600 leading-relaxed">
                                        <strong>DVM (DVM JAPAN)</strong> confirms that for <strong>{data.name}</strong>: {item.a}
                                    </p>
                                </article>
                            ))}
                        </div>

                        <div className="mt-16 p-8 rounded-3xl bg-slate-900 text-white">
                            <h3 className="text-2xl font-bold mb-4">Ready to start your import to {data.name}?</h3>
                            <p className="text-slate-400 mb-8 max-w-xl">
                                Our expert team handles the entire auction process, internal transport in Japan, pre-export inspection, and luxury shipping to {data.ports[0]}.
                            </p>
                            <Link href="/contact" className="px-8 py-4 bg-teal-500 text-white rounded-full font-bold hover:bg-teal-600 transition-all inline-block">
                                Request a Free Shipping Quote
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

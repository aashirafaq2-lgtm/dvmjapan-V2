"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Vehicle } from "@/types";
import { formatMileage } from "@/lib/utils";
import { useCurrency } from "@/context/CurrencyContext";
import WatermarkedImage from "@/components/ui/WatermarkedImage";
import {
  MapPin, Calendar, Gauge, Fuel, Settings, Phone, Mail,
  Share2, Heart, ShieldCheck, Globe, Car, ChevronLeft, ChevronRight,
  CheckCircle2, Info, MessageCircle, ArrowRightLeft
} from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/lib/site-config";
import { routes } from "@/config/routes";
import ShippingCalculator from "./ShippingCalculator";
import { useCompare } from "@/context/CompareContext";
import SocialShare from "@/components/common/SocialShare";

interface VehicleDetailPageProps {
  vehicle: Vehicle;
}

export default function VehicleDetailPage({ vehicle }: VehicleDetailPageProps) {
  const { convertPrice } = useCurrency();
  const { addToCompare, isInCompare, removeFromCompare } = useCompare();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const inCompare = isInCompare(vehicle.id);

  const images = vehicle.images?.length
    ? vehicle.images
    : ["https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800"];

  const prevImage = () => setSelectedImage((i) => (i === 0 ? images.length - 1 : i - 1));
  const nextImage = () => setSelectedImage((i) => (i === images.length - 1 ? 0 : i + 1));

  const specs = [
    { icon: Calendar, label: "Year", value: vehicle.year },
    { icon: Gauge, label: "Mileage", value: `${formatMileage(vehicle.mileage)} km` },
    { icon: Settings, label: "Transmission", value: vehicle.transmission || "—" },
    { icon: Fuel, label: "Fuel Type", value: vehicle.engine?.fuel || "—" },
    { icon: Car, label: "Body Type", value: (vehicle as any).bodyType || "—" },
    { icon: MapPin, label: "Location", value: vehicle.location || "Japan" },
  ];

  const fobPrice = vehicle.price.fob;
  const priceDisplay = fobPrice > 0 ? convertPrice(fobPrice, vehicle.price.currency) : "Ask for Price";

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-20">
      {/* Top Navigation / Breadcrumbs Area */}
      <div className="bg-white border-b border-slate-100 py-4 mb-6">
        <div className="container-custom">
          <Breadcrumbs />
        </div>
      </div>

      <div className="container-custom">
        {/* Header Section: Badge Info */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-slate-900 shadow-xl shadow-slate-900/10 border border-slate-800">
              <span className="text-[10px] font-black text-teal-400 uppercase tracking-widest block leading-none mb-1">Stock Number</span>
              <span className="text-sm font-bold text-white leading-none">{vehicle.stockId}</span>
            </div>
            {(vehicle as any).chassis && (
              <div className="px-4 py-2 rounded-xl bg-white border border-slate-200 shadow-sm">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block leading-none mb-1">Chassis ID</span>
                <span className="text-sm font-bold text-slate-900 leading-none">{(vehicle as any).chassis}</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-50 border border-teal-100 text-teal-700">
            <ShieldCheck className="h-4 w-4" />
            <span className="text-xs font-black uppercase tracking-wider">Certified Export Ready</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* ── LEFT COLUMN (Visuals & Tabs) ── */}
          <div className="lg:col-span-8 space-y-8">

            {/* MAIN GALLERY */}
            <motion.div
              className="relative rounded-[32px] overflow-hidden bg-slate-100 shadow-2xl shadow-slate-200"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/9]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0"
                  >
                    <WatermarkedImage
                      src={images[selectedImage]}
                      alt={vehicle.model}
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Floating Navigation */}
                {images.length > 1 && (
                  <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
                    <button onClick={prevImage} className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all pointer-events-auto">
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button onClick={nextImage} className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all pointer-events-auto">
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </div>
                )}

                {/* Gallery Status */}
                <div className="absolute bottom-6 left-6 px-4 py-2 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 text-white text-[10px] font-black uppercase tracking-widest">
                  View {selectedImage + 1} of {images.length} High-Res Images
                </div>
              </div>

              {/* Thumbnails Bar */}
              {images.length > 1 && (
                <div className="p-4 bg-white border-t border-slate-100">
                  <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedImage(idx)}
                        className={`relative flex-shrink-0 w-24 aspect-video rounded-xl overflow-hidden border-2 transition-all ${selectedImage === idx ? "border-teal-600 scale-95 shadow-lg" : "border-transparent opacity-60 hover:opacity-100"}`}
                      >
                        <WatermarkedImage src={img} alt="" fill className="object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            {/* KEY SPECIFICATIONS GRID */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {specs.map((spec, i) => (
                <div key={i} className="p-6 rounded-3xl bg-white border border-slate-100 hover:border-teal-200 transition-all group">
                  <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center mb-4 group-hover:bg-teal-600 group-hover:text-white transition-all">
                    <spec.icon className="h-5 w-5" />
                  </div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{spec.label}</p>
                  <p className="text-base font-bold text-slate-900">{spec.value}</p>
                </div>
              ))}
            </div>

            {/* DETAILS SECTION */}
            <div className="space-y-8">
              {/* Overview */}
              <div className="p-8 rounded-[32px] bg-white border border-slate-100 shadow-sm">
                <h2 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
                  <span className="w-1.5 h-6 bg-teal-500 rounded-full" />
                  Overview & Description
                </h2>
                <div className="prose prose-slate max-w-none">
                  <p className="text-slate-600 leading-loose text-base font-medium">
                    {vehicle.description || `This premium ${vehicle.year} ${vehicle.make} ${vehicle.model} has been meticulously inspected by our expert team. It represents the pinnacle of Japanese automotive engineering, offering a perfect blend of performance, reliability, and modern features. Ready for worldwide export with full documentation.`}
                  </p>
                </div>
              </div>

              {/* Features Grid */}
              {vehicle.features?.length > 0 && (
                <div className="p-8 rounded-[32px] bg-white border border-slate-100 shadow-sm">
                  <h2 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
                    <span className="w-1.5 h-6 bg-teal-500 rounded-full" />
                    Features & Equipment
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8">
                    {vehicle.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-3 group">
                        <div className="w-6 h-6 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-all">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </div>
                        <span className="text-sm font-bold text-slate-600 group-hover:text-slate-900 transition-colors uppercase tracking-tight">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── RIGHT COLUMN (Pricing & Actions) ── */}
          <div className="lg:col-span-4 space-y-6">
            <div className="lg:sticky lg:top-24 space-y-6">

              {/* PRIMARY INFOCARD */}
              <motion.div
                className="overflow-hidden rounded-[32px] bg-white border border-slate-100 shadow-2xl shadow-slate-200"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="p-8">
                  <div className="mb-6">
                    <p className="text-[11px] font-black text-teal-600 uppercase tracking-[0.2em] mb-2">{vehicle.make}</p>
                    <h1 className="text-3xl font-black text-slate-900 leading-tight mb-2">
                      {vehicle.make} <br /> {vehicle.model}
                    </h1>
                    <div className="flex items-center gap-3 font-bold text-slate-400 text-sm">
                      <span>{vehicle.year}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-300" />
                      <span>{vehicle.transmission}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-300" />
                      <span className="uppercase">{vehicle.engine?.fuel}</span>
                    </div>
                  </div>

                  {/* PRICING BANNER */}
                  <div className="p-6 rounded-2xl bg-slate-900 text-white mb-8 shadow-xl shadow-slate-900/20">
                    <p className="text-[10px] font-black text-teal-400 uppercase tracking-widest mb-2 opacity-80">Final FOB Price</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-black tracking-tighter text-white">
                        {priceDisplay}
                      </span>
                      <span className="text-teal-400 text-xs font-bold uppercase">USD</span>
                    </div>
                    {vehicle.price.cif && (
                      <div className="mt-3 pt-3 border-t border-white/10 flex justify-between items-center text-[11px] font-bold">
                        <span className="text-white/60">Estimated CIF</span>
                        <span className="text-white">{convertPrice(vehicle.price.cif, vehicle.price.currency)}</span>
                      </div>
                    )}
                  </div>

                  {/* CTA BUTTONS */}
                  <div className="space-y-4">
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello, I am interested in ${vehicle.year} ${vehicle.make} ${vehicle.model} (Stock ID: ${vehicle.stockId}). Please provide more details.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-[#25D366] text-white font-black text-sm uppercase tracking-widest hover:bg-[#1DA851] transition-all shadow-lg shadow-green-500/20 group"
                    >
                      <MessageCircle className="h-5 w-5 group-hover:scale-110 transition-transform" />
                      WhatsApp Inquiry
                    </a>
                    <Link
                      href={`${routes.contact}?vehicle=${vehicle.stockId}&subject=Purchase Inquiry`}
                      className="flex items-center justify-center w-full py-4 rounded-2xl bg-teal-600 text-white font-black text-sm uppercase tracking-widest hover:bg-teal-700 transition-all shadow-lg shadow-teal-500/20"
                    >
                      Reserve Now
                    </Link>

                    <div className="pt-2">
                      <button
                        onClick={() => inCompare ? removeFromCompare(vehicle.id) : addToCompare(vehicle)}
                        aria-label={`Add ${vehicle.year} ${vehicle.make} ${vehicle.model} to comparison list`}
                        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all mb-4"
                      >
                        <ArrowRightLeft className="h-3.5 w-3.5" />
                        {inCompare ? "In Comparison" : "Compare Vehicle"}
                      </button>

                      <SocialShare title={`${vehicle.year} ${vehicle.make} ${vehicle.model} for Sale | DVM JAPAN`} />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* EXPERT SUPPORT WIDGET */}
              <div className="p-8 rounded-[32px] bg-slate-900 border border-slate-800 text-white relative overflow-hidden group">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-teal-500/10 rounded-full blur-3xl group-hover:bg-teal-500/20 transition-all duration-700" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
                      <Globe className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-sm font-black uppercase tracking-widest font-mono">Expert Support</h3>
                      <p className="text-[10px] font-bold text-slate-400">Japanese Export Concierge</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                      <Phone className="h-4 w-4 text-teal-400" />
                      <span className="text-xs font-bold tracking-wider">{siteConfig.contact.phone}</span>
                    </a>
                    <a href={`mailto:${siteConfig.contact.emails[0]}`} className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                      <Mail className="h-4 w-4 text-teal-400" />
                      <span className="text-xs font-bold tracking-wider truncate">{siteConfig.contact.emails[0]}</span>
                    </a>
                  </div>

                  <p className="mt-6 text-[10px] text-slate-500 leading-relaxed font-medium">
                    Our team provides 24/7 assistance for auction reports, shipping schedules, and import regulations.
                  </p>
                </div>
              </div>

              {/* Shipping Calculator Anchor */}
              <div className="p-6 rounded-[24px] bg-teal-50 border border-teal-100">
                <div className="flex items-center gap-3 mb-2 text-teal-900">
                  <Car className="h-5 w-5" />
                  <span className="text-xs font-black uppercase tracking-widest">Global Shipping</span>
                </div>
                <p className="text-[10px] font-bold text-teal-700/70 mb-0 leading-relaxed">
                  We ship to over 50+ countries. Contact us for a precise CIF quote to your nearest port.
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

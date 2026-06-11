"use client";

import { motion } from "framer-motion";
import WatermarkedImage from "@/components/ui/WatermarkedImage";
import Link from "next/link";
import { Car, MapPin, Calendar, Fuel, Gauge, ArrowRight, ArrowRightLeft } from "lucide-react";
import { routes } from "@/config/routes";
import { formatMileage } from "@/lib/utils";
import { useCurrency } from "@/context/CurrencyContext";
import { useCompare } from "@/context/CompareContext";
import Badge from "@/components/ui/Badge";

export interface VehicleCardProps {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  currency?: string;
  mileage: number;
  fuelType: string;
  location: string;
  image: string;
  auctionGrade?: string;
  condition?: string;
  stockId?: string;
  featured?: boolean;
}

export default function VehicleCard({
  id,
  make,
  model,
  year,
  price,
  currency = "USD",
  mileage,
  fuelType,
  location,
  image,
  auctionGrade,
  condition,
  stockId,
  featured = false,
}: VehicleCardProps) {
  const { convertPrice } = useCurrency();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();

  const inCompare = isInCompare(id);

  const vehicle = { id, make, model, year, price, currency, mileage, fuelType, location, images: [image], stockId, featured, auctionGrade, condition };

  return (
    <motion.div
      className="group relative flex flex-col bg-transparent overflow-visible"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Container with shadow transition */}
      <div className="relative flex flex-col bg-white rounded-[24px] transition-all duration-500 group-hover:shadow-[0_20px_50px_rgba(20,184,166,0.12)]">

        {/* Image Container */}
        <Link href={routes.vehicleDetail(id)} className="relative block aspect-[4/3] w-full p-2">
          <div className="relative w-full h-full rounded-[20px] overflow-hidden">
            <WatermarkedImage
              src={image}
              alt={`${year} ${make} ${model}`}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-in-out"
            />

            {/* Soft Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Floating Year Tag */}
            <div className="absolute top-4 left-4">
              <div className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-white/50">
                <span className="text-xs font-black text-slate-900">{year}</span>
              </div>
            </div>

            {/* Premium Price Tag */}
            <div className="absolute bottom-4 right-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <div className="px-4 py-2 rounded-xl bg-teal-600 text-white shadow-xl shadow-teal-600/20 ring-1 ring-white/20">
                <span className="text-sm font-black tracking-tight">
                  {price > 0 ? convertPrice(price, currency) : 'On Request'}
                </span>
              </div>
            </div>

            {/* Auction Grade (if any) */}
            {auctionGrade && (
              <div className="absolute top-4 right-4">
                <div className="w-9 h-9 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-[10px] font-bold text-white shadow-lg">
                  {auctionGrade}
                </div>
              </div>
            )}
          </div>
        </Link>

        {/* Info Content */}
        <div className="p-5 pt-2">
          <div className="flex items-center justify-between mb-2">
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-teal-600 uppercase tracking-[0.2em] mb-0.5">{make}</span>
              <h3 className="text-lg font-black text-slate-900 leading-tight group-hover:text-teal-600 transition-colors">
                {model}
              </h3>
            </div>
          </div>

          {/* Minimal Specs Bar */}
          <div className="flex items-center gap-3 py-3 border-t border-slate-50 mt-1">
            <div className="flex items-center gap-1.5 grayscale group-hover:grayscale-0 transition-all">
              <Gauge className="h-3.5 w-3.5 text-teal-600" />
              <span className="text-[11px] font-bold text-slate-500 group-hover:text-slate-900 transition-colors">{formatMileage(mileage)}km</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-slate-200" />
            <div className="flex items-center gap-1.5 grayscale group-hover:grayscale-0 transition-all">
              <Fuel className="h-3.5 w-3.5 text-teal-600" />
              <span className="text-[11px] font-bold text-slate-500 group-hover:text-slate-900 transition-colors">{fuelType}</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-slate-200" />
            <div className="flex items-center gap-1.5 grayscale group-hover:grayscale-0 transition-all">
              <MapPin className="h-3.5 w-3.5 text-teal-600" />
              <span className="text-[11px] font-bold text-slate-500 group-hover:text-slate-900 transition-colors truncate max-w-[60px]">{location.split(',')[0]}</span>
            </div>
          </div>

          {/* Quick Action Footer */}
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Stock ID</span>
              <span className="text-[9px] font-black text-slate-900 uppercase">{stockId?.replace('MDK-', 'DVM-') || 'DVM-AVAIL'}</span>
            </div>

            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                inCompare ? removeFromCompare(id) : addToCompare(vehicle as any);
              }}
              className={`flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest transition-all ${inCompare ? "text-teal-600" : "text-slate-400 hover:text-teal-600"}`}
            >
              {inCompare ? "Ready" : "Compare"}
              <ArrowRightLeft className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute -inset-2 bg-teal-500/5 rounded-[32px] scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700 -z-10" />
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import { Star, MapPin, CheckCircle2, Quote, Trophy } from "lucide-react";
import Link from "next/link";
import { routes } from "@/config/routes";

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── MINIMALIST STRONG HEADER ── */}
      <section className="bg-white pt-24 pb-12 border-b border-slate-200">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-50 text-teal-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
              <Trophy className="h-3 w-3" /> Global Reputation
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tighter">
              The <span className="text-teal-600">Wall of Trust</span>
            </h1>
            <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto font-medium">
              Join thousands of satisfied owners worldwide. Our reputation is built on transparency,
              verified auction data, and 100% secure logistics.
            </p>
          </div>
        </div>
      </section>

      {/* ── TRUST STATS BAR ── */}
      <div className="bg-white border-b border-slate-100 shadow-sm sticky top-16 md:top-24 z-30">
        <div className="container-custom py-3">
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-16">
            <div className="flex items-center gap-1.5">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-teal-500 text-teal-500" />)}
              </div>
              <span className="text-[11px] font-black text-slate-900 uppercase tracking-wider">4.9/5 Average</span>
            </div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest"><span className="text-teal-600">5,400+</span> Verified Reviews</div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest"><span className="text-teal-600">52</span> Countries Served</div>
          </div>
        </div>
      </div>

      {/* ── COMPACT 6-COLUMN GRID ── */}
      <section className="py-12 md:py-20">
        <div className="container-custom px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: idx * 0.02 }}
                className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-teal-500/30 transition-all group flex flex-col h-full"
              >
                {/* Header: Name & Verification */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex flex-col">
                    <span className="text-xs font-black text-slate-900 truncate max-w-[100px] leading-none mb-1">{t.name}</span>
                    <div className="flex items-center gap-1 text-[9px] text-slate-400 font-bold uppercase tracking-tighter">
                      <MapPin className="h-2 w-2" /> {t.location.split(',')[0]}
                    </div>
                  </div>
                  <CheckCircle2 className="h-3 w-3 text-teal-500 shrink-0" />
                </div>

                {/* Stars */}
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-2.5 w-2.5 fill-teal-500 text-teal-500" />
                  ))}
                </div>

                {/* Comment */}
                <div className="relative flex-1">
                  <Quote className="absolute -left-1 -top-1 h-4 w-4 text-slate-50 opacity-10" />
                  <p className="text-[11px] text-slate-600 leading-[1.4] line-clamp-4 font-medium italic relative z-10">
                    "{t.comment}"
                  </p>
                </div>

                {/* Bottom Meta */}
                <div className="mt-4 pt-3 border-t border-slate-50">
                  <div className="text-[9px] font-black text-teal-600 uppercase tracking-wider truncate mb-1">
                    {t.vehicle}
                  </div>
                  <div className="text-[8px] font-bold text-slate-300 uppercase tracking-widest">{t.date}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="px-8 py-3 bg-slate-900 text-white rounded-lg font-black text-[10px] tracking-[0.2em] shadow-xl hover:bg-teal-600 transition-all uppercase">
              Load All Reviews
            </button>
          </div>
        </div>
      </section>

      {/* ── STRONG FOOTER CTA ── */}
      <section className="py-20 border-t border-slate-200 bg-white">
        <div className="container-custom">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-2xl font-black text-slate-900 mb-4 tracking-tighter uppercase">Ready to Buy?</h2>
            <p className="text-slate-500 text-xs mb-8 font-medium">
              Join the thousands who chose DVM Japan for direct auction access.
            </p>
            <div className="flex justify-center gap-3">
              <Link href={routes.inventory} className="px-6 py-3 bg-teal-600 text-white rounded-lg font-black text-[10px] tracking-widest uppercase hover:bg-teal-700 transition-all">
                View Inventory
              </Link>
              <Link href={routes.contact} className="px-6 py-3 border border-slate-200 text-slate-600 rounded-lg font-black text-[10px] tracking-widest uppercase hover:bg-slate-50 transition-all">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { routes } from "@/config/routes";
import { formatDate } from "@/lib/utils";

export interface BlogCardProps {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  publishedAt: string;
  category?: string;
  readingTime?: number;
  featured?: boolean;
}

export default function BlogCard({
  slug,
  title,
  excerpt,
  image,
  publishedAt,
  category,
}: BlogCardProps) {
  return (
    <motion.article
      className="bg-white rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {/* Image with Fallback */}
      <Link href={routes.blogPost(slug)} className="block relative h-44 overflow-hidden bg-slate-100">
        <div
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
          style={{
            backgroundImage: `url(${image}), url('https://images.unsplash.com/photo-1492144531280-a511bb1a79f7?q=80&w=800')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors shadow-[inset_0_0_100px_rgba(0,0,0,0.2)]" />
        {category && (
          <div className="absolute top-3 right-3">
            <span className="px-2 py-0.5 rounded bg-teal-500 text-[9px] font-black text-white uppercase tracking-widest shadow-lg">
              {category}
            </span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-tight mb-2">
          <Calendar className="h-3 w-3" />
          {formatDate(publishedAt)}
        </div>

        <h3 className="text-base font-black text-slate-900 mb-2 group-hover:text-teal-600 transition-colors leading-snug line-clamp-2">
          {title}
        </h3>

        <p className="text-slate-500 text-[11px] mb-6 line-clamp-3 leading-relaxed flex-1 italic">
          {excerpt}
        </p>

        <Link
          href={routes.blogPost(slug)}
          className="inline-flex items-center gap-1 text-teal-600 hover:gap-2 font-black text-[10px] uppercase tracking-widest transition-all mt-auto"
        >
          Read Article <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.article>
  );
}

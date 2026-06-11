"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { blogPosts as fallbackPosts } from "@/data/blog";
import { Calendar, User, Clock, ArrowRight, BookOpen, TrendingUp, Globe2 } from "lucide-react";

type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  publishedAt: string;
  category: string;
  content?: string;
  tags?: string[];
};

const CATEGORY_COLORS: Record<string, string> = {
  "Guides": "bg-blue-100 text-blue-700",
  "Reviews": "bg-purple-100 text-purple-700",
  "Market Guides": "bg-amber-100 text-amber-700",
  "Shipping": "bg-teal-100 text-teal-700",
  "Savings": "bg-green-100 text-green-700",
};

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function readTime(content?: string) {
  return Math.max(3, Math.ceil((content?.length ?? 500) / 1000));
}

function FeaturedCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 h-[520px] md:h-[580px]">
        {/* Background Image */}
        <div
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
          style={{
            backgroundImage: `url(${post.image}), url('https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200')`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="flex items-center gap-3 mb-5">
            <span className="px-3 py-1.5 rounded-full bg-teal-500 text-white text-xs font-bold uppercase tracking-widest">
              ✦ Featured
            </span>
            <span className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-white/20 text-white`}>
              {post.category}
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4 group-hover:text-teal-300 transition-colors max-w-2xl">
            {post.title}
          </h2>

          <p className="text-white/70 text-lg leading-relaxed mb-6 max-w-xl line-clamp-2">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-white/60 text-sm">
              <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5" />{post.author}</span>
              <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{formatDate(post.publishedAt)}</span>
              <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{readTime(post.content)} min read</span>
            </div>
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-slate-900 font-bold text-sm group-hover:bg-teal-400 transition-colors">
              Read Article <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

function BlogCard({ post, index }: { post: Post; index: number }) {
  const categoryClass = CATEGORY_COLORS[post.category] ?? "bg-slate-100 text-slate-600";

  return (
    <Link href={`/blog/${post.slug}`} className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-slate-200">
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
          style={{
            backgroundImage: `url(${post.image}), url('https://images.unsplash.com/photo-1492144531280-a511bb1a79f7?q=80&w=800')`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${categoryClass}`}>
          {post.category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
          <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{formatDate(post.publishedAt)}</span>
          <span>·</span>
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{readTime(post.content)} min</span>
        </div>

        <h3 className="text-lg font-black text-slate-900 leading-snug mb-3 group-hover:text-teal-600 transition-colors line-clamp-2">
          {post.title}
        </h3>

        <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 flex-1">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between mt-5 pt-5 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-teal-100 flex items-center justify-center">
              <User className="h-3.5 w-3.5 text-teal-700" />
            </div>
            <span className="text-xs font-semibold text-slate-600">{post.author}</span>
          </div>
          <span className="flex items-center gap-1 text-teal-600 text-xs font-bold group-hover:gap-2 transition-all">
            Read More <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

const STATS = [
  { icon: BookOpen, label: "Expert Articles", value: "5+" },
  { icon: Globe2, label: "Markets Covered", value: "6" },
  { icon: TrendingUp, label: "Auction Insights", value: "Weekly" },
];

export default function BlogPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    fetch("/api/content/blog")
      .then((r) => r.json())
      .then((json) => {
        const data = json?.data;
        setPosts(Array.isArray(data) && data.length > 0 ? data : fallbackPosts);
      })
      .catch(() => setPosts(fallbackPosts))
      .finally(() => setLoading(false));
  }, []);

  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const filtered = activeCategory === "All" ? posts : posts.filter((p) => p.category === activeCategory);
  const [featured, ...rest] = filtered;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── HERO ── */}
      <section className="bg-gradient-to-br from-slate-900 via-[#1A2744] to-slate-900 pt-16 pb-20 px-4">
        <div className="container-custom text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-teal-500/20 border border-teal-500/30 text-teal-400 text-xs font-bold uppercase tracking-widest mb-6">
            DVM JAPAN Knowledge Hub
          </span>
          <h1 className="text-4xl md:text-7xl font-black text-white leading-[1.05] mb-6">
            Expert Guides for<br />
            <span className="text-teal-400">Japanese Car</span> Buyers
          </h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed mb-12">
            Real insights on importing, auctions, shipping regulations, and market-specific compliance from DVM JAPAN's export specialists.
          </p>

          {/* Stats */}
          <div className="inline-flex flex-wrap justify-center gap-8 px-8 py-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            {STATS.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-teal-500/20 flex items-center justify-center">
                  <Icon className="h-4 w-4 text-teal-400" />
                </div>
                <div className="text-left">
                  <div className="text-white font-black text-lg leading-none">{value}</div>
                  <div className="text-slate-400 text-xs">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORY FILTERS ── */}
      <div className="sticky top-16 md:top-24 z-10 bg-white border-b border-slate-200 shadow-sm">
        <div className="container-custom py-3 flex gap-2 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-5 py-2 rounded-full text-sm font-bold transition-all ${activeCategory === cat
                ? "bg-teal-600 text-white shadow-md shadow-teal-600/30"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div className="container-custom py-14">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-slate-500">Loading articles...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-400">No articles found.</div>
        ) : (
          <div className="space-y-14">
            {/* Featured */}
            {featured && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px flex-1 bg-slate-200" />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Featured Article</span>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>
                <FeaturedCard post={featured} />
              </div>
            )}

            {/* Grid */}
            {rest.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="h-px flex-1 bg-slate-200" />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">All Articles</span>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rest.map((post, i) => (
                    <BlogCard key={post.id} post={post} index={i} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Newsletter CTA */}
        <div className="mt-20 rounded-3xl bg-gradient-to-r from-slate-900 to-[#1A2744] p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-black text-white mb-2">Stay Ahead of the Market</h2>
            <p className="text-slate-400 max-w-sm">Get the latest auction tips, import rules, and DVM JAPAN stock updates directly in your inbox.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 md:w-72 rounded-xl px-4 py-3 bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <button className="px-6 py-3 bg-teal-500 text-white rounded-xl font-bold hover:bg-teal-400 transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

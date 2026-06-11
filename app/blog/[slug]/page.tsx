import { Metadata } from 'next';
import { notFound } from "next/navigation";
import Link from "next/link";
import { getBlogPostBySlug } from "@/data/blog";
import { formatDate } from "@/lib/utils";
import { Calendar, User, ArrowLeft, Tag, ArrowRight, Clock } from "lucide-react";
import { routes } from "@/config/routes";
import SocialShare from "@/components/common/SocialShare";

interface Props {
  params: { slug: string };
}

// ── SERVER-SIDE METADATA ──
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: `${post.title} | DVM JAPAN Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    }
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) notFound();

  const readingTime = Math.ceil((post.content?.length ?? 0) / 1000);

  // Schema.org Article & BlogPosting
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt,
    "image": post.image,
    "datePublished": post.publishedAt,
    "author": {
      "@type": "Person",
      "name": post.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "DVM JAPAN",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.dvmjapan.com/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.dvmjapan.com/blog/${post.slug}`
    }
  };

  // Parse markdown-style content into HTML
  const parseContent = (text: string) => {
    return text
      .split("\n")
      .map((line) => {
        if (line.startsWith("## ")) return `<h2 class="text-2xl font-black text-slate-900 mt-10 mb-4">${line.slice(3)}</h2>`;
        if (line.startsWith("### ")) return `<h3 class="text-xl font-bold text-slate-800 mt-8 mb-3">${line.slice(4)}</h3>`;
        if (line.startsWith("- ")) return `<li class="text-slate-700 text-lg leading-relaxed ml-4 list-disc">${line.slice(2)}</li>`;
        if (line.match(/^\d+\. /)) return `<li class="text-slate-700 text-lg leading-relaxed ml-4 list-decimal">${line.replace(/^\d+\. /, "")}</li>`;
        if (line.trim() === "") return `<div class="h-2"></div>`;
        return `<p class="text-slate-700 text-lg leading-relaxed mb-2">${line.replace(/\*\*(.*?)\*\*/g, "<strong class='text-slate-900 font-bold'>$1</strong>")}</p>`;
      })
      .join("");
  };

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Image */}
      <div
        className="relative h-[400px] md:h-[500px] w-full bg-slate-200 flex items-end"
        style={{
          backgroundImage: `url(${post.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        <div className="relative z-10 container-custom pb-10 w-full">
          <Link
            href={routes.blog}
            className="inline-flex items-center gap-2 text-white/80 hover:text-teal-400 mb-6 transition-colors group text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Blog
          </Link>
          <span className="inline-block px-3 py-1 rounded-full bg-teal-500 text-white text-xs font-bold uppercase tracking-widest mb-4">
            {post.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white leading-tight max-w-3xl">
            {post.title}
          </h1>
        </div>
      </div>

      {/* Meta Bar */}
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="container-custom py-4 flex flex-wrap items-center gap-6 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-teal-600" />
            <span className="font-medium text-slate-700">{post.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-teal-600" />
            <span>{formatDate(post.publishedAt)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-teal-600" />
            <span>{readingTime} min read</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container-custom py-12 md:py-16">
        <div className="max-w-3xl mx-auto">
          {/* Excerpt */}
          <p className="text-xl text-slate-500 leading-relaxed mb-10 pb-10 border-b border-slate-100 font-medium">
            {post.excerpt}
          </p>

          {/* Article Body */}
          <article
            className="min-h-[200px]"
            dangerouslySetInnerHTML={{ __html: parseContent(post.content ?? "") }}
          />

          {/* Tags */}
          {Array.isArray(post.tags) && post.tags.length > 0 && (
            <div className="mt-14 pt-8 border-t border-slate-200">
              <div className="flex flex-wrap items-center gap-3">
                <Tag className="h-4 w-4 text-slate-400" />
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold hover:bg-teal-50 hover:text-teal-700 transition-colors cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* New Social Share Section */}
          <div className="mt-6 mb-12">
            <SocialShare title={post.title} />
          </div>

          {/* CTA */}
          <div className="mt-12 p-8 md:p-10 rounded-3xl bg-slate-900 text-white">
            <h3 className="text-2xl font-black mb-3">Ready to Import Your Japanese Car?</h3>
            <p className="text-slate-400 mb-6 max-w-lg">
              DVM JAPAN handles the entire process — auction bidding, inspection, shipping, and delivery to your country.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/inventory"
                className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500 text-white rounded-full font-bold hover:bg-teal-600 transition-colors"
              >
                Browse Inventory <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white rounded-full font-medium hover:bg-white/10 transition-colors"
              >
                Contact DVM Japan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

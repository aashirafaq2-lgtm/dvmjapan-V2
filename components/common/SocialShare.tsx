"use client";

import { Facebook, Twitter, Linkedin, Send } from "lucide-react";
import { usePathname } from "next/navigation";

export default function SocialShare({ title }: { title: string }) {
    const pathname = usePathname();
    const url = `https://www.dvmjapan.com${pathname}`;

    const shareLinks = [
        {
            name: "Facebook",
            icon: <Facebook className="w-4 h-4" />,
            href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
            color: "bg-[#1877F2]",
        },
        {
            name: "WhatsApp",
            icon: <Send className="w-4 h-4" />,
            href: `https://api.whatsapp.com/send?text=${encodeURIComponent(title + " " + url)}`,
            color: "bg-[#25D366]",
        },
        {
            name: "Twitter",
            icon: <Twitter className="w-4 h-4" />,
            href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
            color: "bg-[#1DA1F2]",
        },
        {
            name: "LinkedIn",
            icon: <Linkedin className="w-4 h-4" />,
            href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
            color: "bg-[#0077B5]",
        },
    ];

    return (
        <div className="flex flex-wrap items-center gap-3 mt-8 pt-8 border-t border-slate-100">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Share This:</span>
            <div className="flex items-center gap-2">
                {shareLinks.map((link) => (
                    <a
                        key={link.name}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${link.color} text-white p-2 rounded-full hover:scale-110 transition-transform shadow-lg shadow-black/5`}
                        title={link.name}
                    >
                        {link.icon}
                    </a>
                ))}
            </div>
        </div>
    );
}

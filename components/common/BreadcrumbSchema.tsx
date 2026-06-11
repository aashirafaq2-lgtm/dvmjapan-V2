"use client";

import { usePathname } from "next/navigation";

export default function BreadcrumbSchema() {
    const pathname = usePathname();
    const baseUrl = "https://www.dvmjapan.com";

    const pathSegments = pathname.split("/").filter((segment) => segment !== "");

    const breadcrumbList = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": baseUrl
            },
            ...pathSegments.map((segment, index) => {
                const url = `${baseUrl}/${pathSegments.slice(0, index + 1).join("/")}`;
                const name = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " ");
                return {
                    "@type": "ListItem",
                    "position": index + 2,
                    "name": name,
                    "item": url
                };
            })
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbList) }}
        />
    );
}

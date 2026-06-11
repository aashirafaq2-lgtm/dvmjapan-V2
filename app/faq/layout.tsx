import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ - Japanese Car Import Questions Answered | DVM JAPAN",
  description: "Get answers to frequently asked questions about importing Japanese used cars. Learn about FOB vs CIF pricing, auction grades, shipping timelines, payment methods, and vehicle inspection processes at DVM JAPAN.",
  keywords: ["Japanese car import FAQ", "FOB CIF meaning", "Japan auction grades", "how to import car from Japan", "Japan car shipping time"],
  alternates: {
    canonical: "/faq",
  },
};

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

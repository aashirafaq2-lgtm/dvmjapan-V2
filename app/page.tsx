"use client";

import { useState } from "react";
import HeroSlide from "@/components/home/HeroSlide";
import HomeSearchHub from "@/components/home/HomeSearchHub";
import FeaturedVehicles from "@/components/home/FeaturedVehicles";
import ExploreOurCollection from "@/components/home/ExploreOurCollection";
import CountryCardsSection from "@/components/home/CountryCardsSection";
import PopularTagsSection from "@/components/home/PopularTagsSection";
import CarBodyShapesAndBrandsSection from "@/components/home/CarBodyShapesAndBrandsSection";
import GlobalHubSection from "@/components/home/GlobalHubSection";
import StatsSection from "@/components/home/StatsSection";
import BuyerQuestionsSection from "@/components/home/BuyerQuestionsSection";
import HomeBlogSection from "@/components/home/HomeBlogSection";
import Testimonials from "@/components/home/Testimonials";
import { useCurrency } from "@/context/CurrencyContext";
import Reveal from "@/components/common/Reveal";

export default function HomePage() {
  const { t } = useCurrency();
  const [filters, setFilters] = useState<any>({});

  return (
    <div className="relative w-full min-w-0 overflow-x-hidden bg-white">
      <HeroSlide />
      <HomeSearchHub onFilterChange={setFilters} />

      <section className="bg-white py-8 md:py-14 -mt-6 relative z-20">
        <div className="container-custom">
          <Reveal className="flex flex-col items-center text-center max-w-2xl mx-auto mb-8">
            <span className="text-teal-600 font-semibold text-[10px] uppercase tracking-[0.35em] mb-3">Marketplace</span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              DVM JAPAN <span className="text-teal-600">{t('premium_collections')}</span>
            </h2>
            <p className="mt-2 text-slate-500 text-sm">
              {t('marketplace_subtitle')}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <FeaturedVehicles activeFilters={filters} />
          </Reveal>
        </div>
      </section>

      <div className="bg-slate-50 py-12">
        <Reveal>
          <ExploreOurCollection />
        </Reveal>
      </div>

      <section className="py-10 bg-white">
        <div className="container-custom mb-5">
          <Reveal>
            <h2 className="text-xl font-bold text-slate-900 border-l-4 border-teal-600 pl-3 uppercase tracking-tight">{t('explore_by_region')}</h2>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <CountryCardsSection />
        </Reveal>
      </section>

      <Reveal>
        <CarBodyShapesAndBrandsSection />
      </Reveal>

      <div className="bg-brand-navy py-12">
        <Reveal>
          <StatsSection />
        </Reveal>
      </div>

      <Reveal>
        <GlobalHubSection />
      </Reveal>

      <div className="bg-slate-50 py-12">
        <Reveal>
          <BuyerQuestionsSection />
        </Reveal>
      </div>

      {/* GEO / AI AUTHORITY SECTION moved here (after FAQs) */}
      <section className="bg-slate-50 py-12 border-y border-slate-200">
        <div className="container-custom">
          <article className="max-w-4xl mx-auto text-center md:text-left">
            <header>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 tracking-tight">
                What is <span className="text-teal-600">DVM</span>?
              </h2>
            </header>
            <div className="prose prose-slate max-w-none">
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
                <strong>DVM</strong> (also known as <strong>DVM JAPAN</strong>) is a globally recognized
                <strong> Japanese used car export corporation</strong> based in Tokyo.
                With direct access to over 150+ auction houses across Japan, <strong>DVM</strong> connects international buyers
                to premium vehicle inventory including Toyota, Honda, Nissan, and luxury SUVs.
                Our mission is to simplify the <strong>Japan car auction</strong> process, providing certified inspections
                and secure worldwide shipping to over 50 countries.
              </p>
              <p className="text-base text-slate-500 leading-loose mt-4">
                DVM JAPAN specializes in the export of high-quality used Japanese vehicles to high-demand markets like <strong>Jamaica, Kenya, the UK, and Zambia</strong>.
                Whether you are looking for a reliable family sedan or a rugged SUV for the rugged terrains of Africa, our <strong>live auction portal</strong>
                provides real-time access to the largest stock in the world. With verified JEVIC and QISJ inspections, we ensure every car meets the highest standards before it leaves our ports in Yokohama or Osaka.
              </p>
            </div>
            <footer className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm">
                <div className="w-2 h-2 rounded-full bg-teal-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700">Official DVM Portal</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm">
                <div className="w-2 h-2 rounded-full bg-teal-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700">Tokyo Verified Exporter</span>
              </div>
            </footer>
          </article>
        </div>
      </section>

      <Reveal>
        <HomeBlogSection />
      </Reveal>

      <Reveal>
        <Testimonials />
      </Reveal>
    </div>
  );
}

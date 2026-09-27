import React from 'react';
import { BRAND_CONFIG } from '../config/brandConfig';
import { Scissors, Heart, Shield, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface AboutPageProps {
  onNavigateToCollection: () => void;
  onNavigateToCustom: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigateToCollection,
  onNavigateToCustom,
}) => {
  const { t } = useLanguage();

  const pillars = [
    {
      title: t.bespoke.pillars.draftingTitle,
      desc: t.bespoke.pillars.draftingDesc,
      icon: Scissors
    },
    {
      title: t.bespoke.pillars.fabricsTitle,
      desc: t.bespoke.pillars.fabricsDesc,
      icon: Heart
    },
    {
      title: t.bespoke.pillars.measurementsTitle,
      desc: t.bespoke.pillars.measurementsDesc,
      icon: Shield
    }
  ];

  return (
    <div className="bg-[#FDFBF7] text-[#111] min-h-screen pb-24">
      {/* Header Banner */}
      <section className="bg-[#111111] text-[#FDFBF7] py-20 sm:py-28 border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#B89569] font-medium block mb-3">
            {t.about.tag}
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight">
            {t.about.title}
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-[#D5CEBF] font-light max-w-xl mx-auto leading-relaxed">
            {t.about.subtitle}
          </p>
        </div>
      </section>

      {/* Chapter 1: The Brand Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#B89569] font-medium">
              {t.about.chapter1Tag}
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#111] leading-tight">
              {t.about.chapter1Title}
            </h2>
            <p className="text-sm sm:text-base text-[#736E67] font-light leading-relaxed">
              <strong className="font-medium text-[#111]">{BRAND_CONFIG.brandName}</strong> was born from a desire to bring back genuine craftsmanship to modern wardrobes. In a landscape saturated with disposable fashion and synthetic fabrics, we wanted to create an intimate sanctuary for clothing that matters.
            </p>
            <p className="text-sm sm:text-base text-[#736E67] font-light leading-relaxed">
              Operating our studio in {BRAND_CONFIG.location}, we take pride in overseeing every step under one roof — from the initial sketch on tracing paper to the final steam press before delivery.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/5] bg-[#F4EFEB] overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=80"
                alt="Atelier workspace and fabric rolls"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 2: The Designer & Tailor Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="aspect-[4/5] bg-[#F4EFEB] overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80"
                alt="Fashion designer and tailor in creative studio"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#B89569] font-medium">
              {t.about.chapter2Tag}
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#111] leading-tight">
              {t.about.chapter2Title}
            </h2>
            <p className="text-sm sm:text-base text-[#736E67] font-light leading-relaxed">
              As a practicing fashion designer and professional tailor, our founder bridges the gap between high-fashion editorial aesthetics and technical garment construction.
            </p>
            <p className="text-sm sm:text-base text-[#736E67] font-light leading-relaxed">
              Every curve, dart, and seam is considered not merely as decoration, but as an architectural tool to celebrate human form. We love sharing this creative process with our growing community on TikTok and Instagram, demystifying how real fashion is drafted and sewn.
            </p>
            <blockquote className="border-l-2 border-[#B89569] pl-6 py-1 my-4">
              <p className="font-serif-luxury italic text-lg text-[#111]">
                {t.about.quote}
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Craftsmanship Pillars */}
      <section className="bg-[#F4EFEB] border-y border-[#E8E2D9] my-24 sm:my-32 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#B89569] font-medium block mb-2">
              {t.about.principlesTag}
            </span>
            <h3 className="font-serif-luxury text-3xl sm:text-4xl text-[#111]">
              {t.about.principlesTitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div key={idx} className="bg-[#FDFBF7] p-8 border border-[#E8E2D9] space-y-4 shadow-xs">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#F4EFEB] text-[#B89569] border border-[#E8E2D9]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif-luxury text-xl text-[#111]">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-[#736E67] font-light leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h3 className="font-serif-luxury text-3xl sm:text-4xl text-[#111]">
          {t.about.discoverTitle}
        </h3>
        <p className="mt-3 text-xs sm:text-sm text-[#736E67] font-light max-w-md mx-auto">
          {t.about.discoverSubtitle}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
          <button
            onClick={onNavigateToCollection}
            className="px-8 py-3.5 bg-[#111] text-[#FDFBF7] hover:bg-[#B89569] transition-colors text-xs uppercase tracking-[0.2em] font-medium inline-flex items-center space-x-2 cursor-pointer"
          >
            <span>{t.nav.collection}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onNavigateToCustom}
            className="px-8 py-3.5 border border-[#111] text-[#111] hover:bg-[#111] hover:text-[#FDFBF7] transition-colors text-xs uppercase tracking-[0.2em] font-medium cursor-pointer"
          >
            <span>{t.nav.customOrderBtn}</span>
          </button>
        </div>
      </section>
    </div>
  );
};

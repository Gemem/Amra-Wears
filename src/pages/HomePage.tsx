import React from 'react';
import { Hero } from '../components/home/Hero';
import { FeaturedGrid } from '../components/home/FeaturedGrid';
import { BespokeCraft } from '../components/home/BespokeCraft';
import { BrandStory } from '../components/home/BrandStory';
import { HowItWorks } from '../components/home/HowItWorks';
import type { Product } from '../data/products';
import { BRAND_CONFIG } from '../config/brandConfig';
import { useLanguage } from '../context/LanguageContext';
import { ArrowUpRight, Scissors } from 'lucide-react';
import { InstagramIcon, TikTokIcon } from '../components/common/SocialIcons';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectProduct }) => {
  const { t, getLocalizedWhatsAppLink } = useLanguage();

  return (
    <div className="bg-[#FDFBF7]">
      {/* 1. Hero Section */}
      <Hero
        onExplore={() => {
          onNavigate('collection');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onCustomOrder={() => {
          onNavigate('custom-orders');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* 2. Featured Collection */}
      <FeaturedGrid
        onSelectProduct={(product) => {
          onSelectProduct(product);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onViewCollection={() => {
          onNavigate('collection');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* 3. Custom-Made Section ("YOUR VISION. OUR CRAFT.") */}
      <BespokeCraft
        onRequestCustomOrder={() => {
          onNavigate('custom-orders');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* 4. Brand Story Section ("MADE WITH INTENTION") */}
      <BrandStory
        onReadMore={() => {
          onNavigate('about');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* 5. How It Works (5-Step Visual Process) */}
      <HowItWorks
        onStartOrder={() => {
          onNavigate('custom-orders');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* 6. Social Discovery & Community (TikTok & Instagram Presence) */}
      <section className="py-20 sm:py-28 bg-[#F4EFEB] text-[#111] border-t border-[#E8E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#B89569] font-medium block mb-2">
              {t.social.tag}
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-normal tracking-tight">
              {t.social.title}
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#736E67] font-light">
              {t.social.subtitle}
            </p>
            <div className="mt-5 flex items-center justify-center space-x-6 text-xs font-medium uppercase tracking-wider">
              <a
                href={`https://tiktok.com/@${BRAND_CONFIG.tiktokHandle.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-[#111] hover:text-[#B89569] transition-colors"
              >
                <TikTokIcon className="w-3.5 h-3.5 text-[#B89569]" />
                <span>TikTok: {BRAND_CONFIG.tiktokHandle}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <span className="text-[#CCC]">•</span>
              <a
                href={`https://instagram.com/${BRAND_CONFIG.instagramHandle.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-[#111] hover:text-[#B89569] transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5 text-[#B89569]" />
                <span>Instagram: {BRAND_CONFIG.instagramHandle}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Editorial Social Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="aspect-[4/5] bg-[#E8E2D9] relative overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
                alt="Behind the scenes garment styling"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs tracking-widest uppercase">
                <span>Styling</span>
              </div>
            </div>
            <div className="aspect-[4/5] bg-[#E8E2D9] relative overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=600&q=80"
                alt="Pattern drafting and fabric cutting"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs tracking-widest uppercase">
                <span>Cutting Table</span>
              </div>
            </div>
            <div className="aspect-[4/5] bg-[#E8E2D9] relative overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80"
                alt="Finished client garment fitting"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs tracking-widest uppercase">
                <span>Fittings</span>
              </div>
            </div>
            <div className="aspect-[4/5] bg-[#E8E2D9] relative overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=600&q=80"
                alt="Hand-stitched tailoring detail"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs tracking-widest uppercase">
                <span>Hand Finishing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Bottom Conversion Banner */}
      <section className="py-20 bg-[#111111] text-[#FDFBF7] text-center border-t border-[#222]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#B89569] font-medium mb-3">
            {t.contact.tag}
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal tracking-tight">
            {t.about.discoverTitle}
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-[#9E9A93] font-light max-w-xl mx-auto leading-relaxed">
            {t.about.discoverSubtitle}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => {
                onNavigate('custom-orders');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-[#FDFBF7] text-[#111] hover:bg-[#B89569] hover:text-[#FDFBF7] transition-colors text-xs uppercase tracking-[0.2em] font-medium inline-flex items-center space-x-2 cursor-pointer"
            >
              <Scissors className="w-3.5 h-3.5 text-[#B89569]" />
              <span>{t.nav.customOrderBtn}</span>
            </button>
            <a
              href={getLocalizedWhatsAppLink('custom')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-[#FDFBF7]/40 text-[#FDFBF7] hover:border-[#FDFBF7] hover:bg-white/10 transition-colors text-xs uppercase tracking-[0.2em] font-medium inline-flex items-center space-x-2"
            >
              <span>{t.contact.whatsappTitle}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

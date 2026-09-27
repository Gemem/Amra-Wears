import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Scissors } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brandConfig';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageSwitcher } from '../common/LanguageSwitcher';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { t, getLocalizedWhatsAppLink } = useLanguage();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111111] text-[#FDFBF7] pt-16 sm:pt-24 pb-12 border-t border-[#222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16 border-b border-[#282828]">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <span className="font-serif-luxury text-3xl font-medium tracking-tight block">
              {BRAND_CONFIG.brandName}
            </span>
            <p className="text-xs uppercase tracking-[0.25em] text-[#B89569] font-light">
              {t.footer.tagline}
            </p>
            <p className="text-sm text-[#9E9A93] font-light max-w-sm leading-relaxed pt-2">
              {t.footer.desc}
            </p>
            <div className="pt-4 flex items-center space-x-3 text-xs tracking-wider text-[#D5CEBF]">
              <span className="inline-block w-2 h-2 rounded-full bg-[#B89569]"></span>
              <span>Based in {BRAND_CONFIG.location}</span>
            </div>
            {/* Language Switcher in Footer */}
            <div className="pt-2">
              <LanguageSwitcher variant="topbar" />
            </div>
          </div>

          {/* Navigation Directory */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B89569] font-medium">
              {t.footer.navHeading}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D5CEBF]">
              <li>
                <button 
                  onClick={() => handleNav('home')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('collection')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.collection}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('custom-orders')} 
                  className="hover:text-white transition-colors cursor-pointer inline-flex items-center space-x-1.5"
                >
                  <span>{t.nav.customOrders}</span>
                  <Scissors className="w-3 h-3 text-[#B89569]" />
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('lookbook')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.lookbook}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('about')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('contact')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B89569] font-medium">
              {t.footer.connectHeading}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D5CEBF]">
              <li>
                <a 
                  href={getLocalizedWhatsAppLink('general')} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors inline-flex items-center space-x-1"
                >
                  <span>WhatsApp ({BRAND_CONFIG.whatsappNumber})</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B89569]" />
                </a>
              </li>
              <li>
                <a 
                  href={`https://tiktok.com/@${BRAND_CONFIG.tiktokHandle.replace('@', '')}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors inline-flex items-center space-x-1"
                >
                  <span>TikTok ({BRAND_CONFIG.tiktokHandle})</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B89569]" />
                </a>
              </li>
              <li>
                <a 
                  href={`https://instagram.com/${BRAND_CONFIG.instagramHandle.replace('@', '')}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors inline-flex items-center space-x-1"
                >
                  <span>Instagram ({BRAND_CONFIG.instagramHandle})</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B89569]" />
                </a>
              </li>
              <li className="text-xs text-[#9E9A93] pt-1">
                Email: {BRAND_CONFIG.email}
              </li>
            </ul>
          </div>

          {/* Newsletter / Atelier Circle */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B89569] font-medium">
              {t.footer.circleHeading}
            </h4>
            <p className="text-xs text-[#9E9A93] font-light leading-relaxed">
              {t.footer.circleDesc}
            </p>
            {subscribed ? (
              <p className="text-xs text-[#B89569] uppercase tracking-wider font-medium">
                {t.footer.circleThanks}
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    required
                    className="w-full bg-[#1A1A1A] border border-[#333] px-3 py-2.5 text-xs text-white placeholder-[#777] focus:outline-hidden focus:border-[#B89569] transition-colors pr-10"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#D5CEBF] hover:text-[#B89569] transition-colors p-1 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#736E67] font-light space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} {BRAND_CONFIG.brandName}. {t.footer.rights}</p>
          <div className="flex items-center space-x-6 text-[11px] uppercase tracking-widest">
            <span>{t.footer.tailoredWith}</span>
            <span>•</span>
            <span>Worldwide Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

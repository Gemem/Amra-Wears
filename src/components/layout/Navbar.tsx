import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Scissors } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brandConfig';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageSwitcher } from '../common/LanguageSwitcher';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, getLocalizedWhatsAppLink } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'collection', label: t.nav.collection },
    { id: 'custom-orders', label: t.nav.customOrders },
    { id: 'lookbook', label: t.nav.lookbook },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Editorial Announcement Strip with Language Switcher */}
      <aside aria-label="Announcement" className="bg-[#111111] text-[#FDFBF7] text-[11px] sm:text-xs py-2 px-4 border-b border-[#222]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex-1 flex items-center justify-center space-x-3 text-center">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B89569]" />
            <span>{t.announcement.banner}</span>
            <span className="hidden md:inline">• {t.announcement.delivering}</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B89569]" />
          </div>
          {/* Topbar Language Switcher */}
          <div className="hidden sm:block shrink-0 pl-3">
            <LanguageSwitcher variant="topbar" />
          </div>
        </div>
      </aside>

      {/* Main Navbar */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled 
            ? 'bg-[#FDFBF7]/95 backdrop-blur-md shadow-xs py-3 border-b border-[#E8E2D9]' 
            : 'bg-[#FDFBF7] py-5 border-b border-[#E8E2D9]/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-[#111] p-2 -ml-2 hover:text-[#B89569] transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Brand Logo / Monogram */}
            <div className="flex-1 lg:flex-none text-center lg:text-left">
              <button
                onClick={() => handleLinkClick('home')}
                className="text-left group cursor-pointer"
              >
                <span className="font-serif-luxury text-2xl sm:text-3xl font-semibold tracking-tight text-[#111] block leading-none">
                  {BRAND_CONFIG.brandName}
                </span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#736E67] block mt-1 font-light group-hover:text-[#111] transition-colors">
                  Atelier & Bespoke
                </span>
              </button>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = currentPage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className={`text-xs uppercase tracking-[0.2em] font-medium transition-colors relative py-1 cursor-pointer ${
                      isActive ? 'text-[#111]' : 'text-[#736E67] hover:text-[#111]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#111]" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Action CTAs & Language Switcher */}
            <div className="flex items-center space-x-3">
              <div className="hidden lg:block border-r border-[#E8E2D9] pr-3">
                <LanguageSwitcher variant="navbar" />
              </div>

              <button
                onClick={() => handleLinkClick('custom-orders')}
                className="hidden sm:inline-flex items-center space-x-2 text-xs uppercase tracking-[0.15em] font-medium px-4 py-2.5 bg-[#111] text-[#FDFBF7] hover:bg-[#B89569] transition-all duration-200 cursor-pointer"
              >
                <Scissors className="w-3.5 h-3.5 text-[#FDFBF7]" />
                <span>{t.nav.customOrderBtn}</span>
              </button>

              <a
                href={getLocalizedWhatsAppLink('general')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs uppercase tracking-[0.15em] font-medium px-3.5 py-2.5 border border-[#111] text-[#111] hover:bg-[#111] hover:text-[#FDFBF7] transition-all duration-200"
              >
                <span>{t.nav.chatWhatsapp}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-down Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[90px] z-30 bg-[#FDFBF7] flex flex-col justify-between p-6 overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-200 border-t border-[#E8E2D9]">
          <nav className="space-y-4 pt-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`block w-full text-left font-serif-luxury text-3xl py-2 transition-colors cursor-pointer ${
                  currentPage === link.id ? 'text-[#B89569] italic' : 'text-[#111] hover:text-[#B89569]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="border-t border-[#E8E2D9] pt-6 mt-8 space-y-4">
            {/* Mobile Language Switcher */}
            <LanguageSwitcher variant="drawer" />

            <button
              onClick={() => handleLinkClick('custom-orders')}
              className="w-full flex items-center justify-center space-x-2 text-xs uppercase tracking-[0.2em] font-medium py-3.5 bg-[#111] text-[#FDFBF7]"
            >
              <Scissors className="w-4 h-4" />
              <span>{t.nav.customOrderBtn}</span>
            </button>

            <a
              href={getLocalizedWhatsAppLink('general')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center space-x-2 text-xs uppercase tracking-[0.2em] font-medium py-3.5 border border-[#111] text-[#111]"
            >
              <span>{t.nav.chatWhatsapp}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="flex justify-between items-center text-xs text-[#736E67] pt-4 tracking-wider">
              <span>{BRAND_CONFIG.tiktokHandle}</span>
              <span>{BRAND_CONFIG.instagramHandle}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

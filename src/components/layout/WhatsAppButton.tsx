import React, { useState } from 'react';
import { MessageCircle, X, ArrowUpRight, Scissors, Sparkles, Send } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brandConfig';
import { useLanguage } from '../../context/LanguageContext';

export const WhatsAppButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');
  const { t, getLocalizedWhatsAppLink } = useLanguage();

  const handleCustomSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customMsg.trim()) return;
    const phone = BRAND_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
    const encoded = encodeURIComponent(`Hello, ${customMsg}`);
    const link = phone && !BRAND_CONFIG.whatsappNumber.includes('[') 
      ? `https://wa.me/${phone}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
    window.open(link, '_blank', 'noopener,noreferrer');
    setCustomMsg('');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Popover / Drawer */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-[#FDFBF7] border border-[#E8E2D9] shadow-2xl p-5 text-[#111] animate-in fade-in slide-in-from-bottom-5 duration-200">
          <div className="flex items-start justify-between border-b border-[#E8E2D9] pb-3 mb-3">
            <div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-[10px] uppercase tracking-widest text-[#736E67] font-semibold">
                  {t.contact.fastestResponse}
                </span>
              </div>
              <h3 className="font-serif-luxury text-xl font-medium mt-0.5">
                {t.contact.whatsappTitle}
              </h3>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-[#736E67] hover:text-[#111] p-1 transition-colors cursor-pointer"
              aria-label="Close chat drawer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-[#736E67] font-light mb-4 leading-relaxed">
            {t.contact.whatsappDesc}
          </p>

          <div className="space-y-2 mb-4">
            <a
              href={getLocalizedWhatsAppLink('custom')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-2.5 bg-[#F4EFEB] hover:bg-[#EAE4DC] border border-[#E8E2D9] text-xs transition-colors group"
            >
              <div className="flex items-center space-x-2">
                <Scissors className="w-3.5 h-3.5 text-[#B89569]" />
                <span className="font-medium text-[#111]">{t.nav.customOrders}</span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#736E67] group-hover:text-[#111] transition-colors" />
            </a>

            <a
              href={getLocalizedWhatsAppLink('product')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-2.5 bg-[#F4EFEB] hover:bg-[#EAE4DC] border border-[#E8E2D9] text-xs transition-colors group"
            >
              <div className="flex items-center space-x-2">
                <Sparkles className="w-3.5 h-3.5 text-[#B89569]" />
                <span className="font-medium text-[#111]">{t.productDetail.requestWhatsapp}</span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#736E67] group-hover:text-[#111] transition-colors" />
            </a>
          </div>

          <form onSubmit={handleCustomSend} className="relative">
            <input
              type="text"
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              placeholder="Or write a custom message..."
              className="w-full bg-[#FFF] border border-[#D5CEBF] px-3 py-2 text-xs text-[#111] placeholder-[#9E9A93] focus:outline-hidden focus:border-[#111] pr-9"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 text-[#111] hover:text-[#B89569] transition-colors cursor-pointer"
              aria-label="Send custom question on WhatsApp"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="mt-3 text-[10px] text-center text-[#9E9A93] uppercase tracking-wider">
            WhatsApp: {BRAND_CONFIG.whatsappNumber}
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center space-x-2.5 bg-[#111111] hover:bg-[#1E1E1E] text-[#FDFBF7] px-4 py-3 shadow-2xl transition-all duration-300 border border-[#333] hover:border-[#B89569] cursor-pointer"
        aria-label="Open WhatsApp conversation options"
      >
        <div className="relative">
          <MessageCircle className="w-4 h-4 text-[#B89569] group-hover:scale-110 transition-transform" />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-500"></span>
        </div>
        <span className="text-xs uppercase tracking-[0.15em] font-medium hidden sm:inline">
          {isOpen ? 'Close' : t.nav.chatWhatsapp}
        </span>
      </button>
    </div>
  );
};

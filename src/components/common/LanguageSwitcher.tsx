import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../../i18n/translations';
import { Globe, ChevronDown } from 'lucide-react';

interface LanguageSwitcherProps {
  variant?: 'topbar' | 'navbar' | 'footer' | 'drawer';
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ variant = 'navbar' }) => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeLang = SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];

  if (variant === 'topbar') {
    return (
      <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-wider text-[#A8A49D]">
        <Globe className="w-3 h-3 text-[#B89569]" />
        {SUPPORTED_LANGUAGES.map((l, idx) => (
          <React.Fragment key={l.code}>
            <button
              onClick={() => setLanguage(l.code)}
              className={`transition-colors cursor-pointer ${
                language === l.code ? 'text-[#FDFBF7] font-semibold underline underline-offset-2' : 'hover:text-[#FDFBF7]'
              }`}
              title={l.name}
            >
              {l.code.toUpperCase()}
            </button>
            {idx < SUPPORTED_LANGUAGES.length - 1 && <span className="text-[#555]">•</span>}
          </React.Fragment>
        ))}
      </div>
    );
  }

  if (variant === 'drawer') {
    return (
      <div className="pt-2">
        <span className="block text-[10px] uppercase tracking-widest text-[#736E67] font-semibold mb-2">
          Language / ቋንቋ / اللغة
        </span>
        <div className="grid grid-cols-2 gap-2">
          {SUPPORTED_LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => setLanguage(l.code)}
              className={`py-2 px-3 text-xs border text-left flex items-center justify-between transition-colors cursor-pointer ${
                language === l.code
                  ? 'border-[#111] bg-[#111] text-[#FDFBF7]'
                  : 'border-[#D5CEBF] bg-[#FDFBF7] text-[#111] hover:bg-[#F4EFEB]'
              }`}
            >
              <span className="font-medium">{l.nativeName}</span>
              <span className="text-[10px] uppercase text-[#B89569]">{l.code}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Default Minimal Dropdown for Navbar and Footer
  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center space-x-1.5 text-xs uppercase tracking-wider px-2 py-1 text-[#111] hover:text-[#B89569] transition-colors cursor-pointer"
        aria-label="Select language"
      >
        <Globe className="w-3.5 h-3.5 text-[#B89569]" />
        <span className="font-medium">{activeLang.code.toUpperCase()}</span>
        <ChevronDown className={`w-3 h-3 text-[#736E67] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1 w-36 bg-[#FDFBF7] border border-[#E8E2D9] shadow-xl z-50 py-1 animate-in fade-in zoom-in-95 duration-150">
          {SUPPORTED_LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                setLanguage(l.code);
                setIsOpen(false);
              }}
              className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                language === l.code
                  ? 'bg-[#111] text-[#FDFBF7]'
                  : 'text-[#111] hover:bg-[#F4EFEB]'
              }`}
            >
              <span className="font-medium">{l.nativeName}</span>
              <span className="text-[10px] uppercase text-[#B89569]">{l.code}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  type SupportedLanguage,
  SUPPORTED_LANGUAGES,
  TRANSLATIONS,
  type TranslationSchema,
} from '../i18n/translations';
import { BRAND_CONFIG } from '../config/brandConfig';

interface LanguageContextType {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: TranslationSchema;
  dir: 'ltr' | 'rtl';
  getLocalizedWhatsAppLink: (intent: 'general' | 'product' | 'custom', detail?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<SupportedLanguage>(() => {
    const saved = localStorage.getItem('atelier_fashion_lang') as SupportedLanguage;
    if (saved && (saved === 'en' || saved === 'fr' || saved === 'ar' || saved === 'am')) {
      return saved;
    }
    return 'en';
  });

  const activeMeta = SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];
  const dir = activeMeta.dir;

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    localStorage.setItem('atelier_fashion_lang', language);
  }, [language, dir]);

  const setLanguage = (lang: SupportedLanguage) => {
    setLanguageState(lang);
  };

  const t = TRANSLATIONS[language];

  const getLocalizedWhatsAppLink = (
    intent: 'general' | 'product' | 'custom',
    detail?: string
  ): string => {
    let messageTemplate = '';
    switch (intent) {
      case 'product':
        messageTemplate = t.whatsappMessages.productInquiry.replace('{design}', detail || '[DESIGN NAME]');
        break;
      case 'custom':
        messageTemplate = t.whatsappMessages.customInquiry;
        break;
      case 'general':
      default:
        messageTemplate = t.whatsappMessages.generalInquiry;
        break;
    }

    const phone = BRAND_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
    const encoded = encodeURIComponent(messageTemplate);

    if (!phone || BRAND_CONFIG.whatsappNumber.includes('[')) {
      return `https://wa.me/?text=${encoded}`;
    }
    return `https://wa.me/${phone}?text=${encoded}`;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        dir,
        getLocalizedWhatsAppLink,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

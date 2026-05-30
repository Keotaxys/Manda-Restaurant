'use client'

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'lo';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  toggleLanguage: () => {},
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('language') as Language;
    if (saved === 'en' || saved === 'lo') {
      setLanguage(saved);
    }
  }, []);

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const next = prev === 'en' ? 'lo' : 'en';
      localStorage.setItem('language', next);
      return next;
    });
  };

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {/* We add a div with the language class so we can apply font globally based on context */}
      <div className={language === 'lo' ? 'font-noto-lao' : ''}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

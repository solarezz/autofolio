import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Language, translations, Translations } from './translations';

interface LanguageContextType {
  language: Language;
  t: Translations;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const params = useParams<{ lang?: string }>();
  const navigate = useNavigate();
  const [language, setLanguageState] = useState<Language>(() => {
    const lang = params.lang as Language;
    return lang && ['en', 'ru', 'de'].includes(lang) ? lang : 'en';
  });

  useEffect(() => {
    const lang = params.lang as Language;
    if (lang && ['en', 'ru', 'de'].includes(lang)) {
      setLanguageState(lang);
    }
  }, [params.lang]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    const currentHash = window.location.hash;
    navigate(`/${lang}/${currentHash}`);
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, t, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

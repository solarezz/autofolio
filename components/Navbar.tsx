import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe } from 'lucide-react';
import { useLanguage } from '../i18n';
import { Language } from '../i18n/translations';

const Navbar: React.FC = () => {
  const { language, t, setLanguage } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { label: t.nav.overview, href: '#hero' },
    { label: t.nav.workflows, href: '#projects' },
    { label: t.nav.stack, href: '#stack' },
    { label: t.nav.connect, href: '#contact' },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'ru', label: 'РУ' },
    { code: 'de', label: 'DE' },
  ];

  const otherLanguages = languages.filter(lang => lang.code !== language);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setIsExpanded(false);
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-4 md:top-6 inset-x-0 z-50 flex justify-center pointer-events-none"
    >
      <div className={`flex items-center bg-surfaceHighlight/80 backdrop-blur-md border border-border/50 px-2 py-2 rounded-full shadow-lg shadow-black/50 pointer-events-auto transition-all duration-300 ${isExpanded ? 'gap-0' : 'gap-1'}`}>
        {/* Nav items */}
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={`py-2 text-xs md:text-sm font-medium text-muted hover:text-white hover:bg-white/5 rounded-full transition-all duration-300 whitespace-nowrap ${isExpanded ? 'px-1.5 md:px-4' : 'px-3 md:px-4'}`}
          >
            {item.label}
          </a>
        ))}

        {/* Language Switcher - Inline Expand */}
        <div className="flex items-center gap-1 ml-2 pl-2 border-l border-border/50" ref={langRef}>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1.5 px-2 md:px-3 py-2 text-sm font-medium text-muted hover:text-white hover:bg-white/5 rounded-full transition-all duration-300"
          >
            <Globe className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span className="text-xs font-mono">{language.toUpperCase()}</span>
          </button>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 'auto', opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="flex items-center gap-0.5 overflow-hidden"
              >
                {otherLanguages.map((lang) => (
                  <motion.button
                    key={lang.code}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    onClick={() => handleLanguageChange(lang.code)}
                    className="px-2 md:px-2.5 py-1.5 text-xs font-mono text-muted hover:text-white hover:bg-white/5 rounded-full transition-all duration-200"
                  >
                    {lang.label}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;

import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Circle, ArrowDown } from 'lucide-react';
import { useLanguage } from '../i18n';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 z-10 pt-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-mono tracking-wide"
      >
        <Circle className="w-2 h-2 fill-current animate-pulse" />
        SYSTEM OPERATIONAL
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <span className="text-xl md:text-2xl font-mono text-white/80 block mb-2">{t.hero.greeting}</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 px-4"
      >
        {t.hero.title} <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
          {t.hero.subtitle}
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="max-w-2xl text-base md:text-lg text-muted leading-relaxed mb-10 px-4"
      >
        {t.hero.bio}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto px-4"
      >
        <a
          href="#projects"
          className="flex items-center justify-center gap-2 bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
        >
          {t.hero.ctaProjects}
          <Terminal className="w-4 h-4" />
        </a>
        <a
          href="#contact"
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium text-white border border-border hover:bg-white/5 transition-colors"
        >
          {t.hero.ctaContact}
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 text-muted/50 animate-bounce"
      >
        <ArrowDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
};

export default Hero;
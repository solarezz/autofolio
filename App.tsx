import React from 'react';
import GridBackground from './components/GridBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import Contact from './components/Contact';
import { useLanguage } from './i18n';

const App: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="relative min-h-screen selection:bg-primary/30 selection:text-white">
      <GridBackground />
      <Navbar />

      <main className="relative">
        <Hero />
        <Projects />
        <TechStack />
        <Contact />
      </main>

      <footer className="relative z-10 py-8 text-center text-xs text-muted border-t border-white/5 bg-background">
        <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
        <p className="mt-2 font-mono opacity-50">{t.footer.status}</p>
      </footer>
    </div>
  );
};

export default App;
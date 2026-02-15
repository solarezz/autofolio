import React from 'react';
import { Mail, Github, Send } from 'lucide-react';
import { useLanguage } from '../i18n';

const Contact: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-16 md:py-24 px-4 relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4">{t.contact.title}</h2>
        <p className="text-sm md:text-base text-muted mb-6 md:mb-8">{t.contact.subtitle}</p>

        <div className="flex justify-center">
          <div className="bg-surface/50 border border-border p-4 md:p-8 rounded-2xl flex flex-col justify-center items-start space-y-4 md:space-y-6 w-full max-w-lg shadow-2xl backdrop-blur-sm">
            <a href="mailto:marksolarezz@gmail.com" className="flex items-center gap-4 text-gray-400 hover:text-primary transition-colors group w-full p-2 rounded-lg hover:bg-white/5">
              <div className="p-3 bg-white/5 rounded-lg group-hover:bg-primary/10 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-mono text-xs text-muted">{t.contact.email}</span>
                <span className="font-mono text-sm">marksolarezz@gmail.com</span>
              </div>
            </a>

            <a href="https://t.me/solarezzov" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-400 hover:text-[#229ED9] transition-colors group w-full p-2 rounded-lg hover:bg-white/5">
              <div className="p-3 bg-white/5 rounded-lg group-hover:bg-[#229ED9]/10 transition-colors">
                <Send className="w-5 h-5" />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-mono text-xs text-muted">{t.contact.telegram}</span>
                <span className="font-mono text-sm">t.me/solarezzov</span>
              </div>
            </a>

            <a href="https://github.com/solarezz" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group w-full p-2 rounded-lg hover:bg-white/5">
              <div className="p-3 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                <Github className="w-5 h-5" />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-mono text-xs text-muted">{t.contact.github}</span>
                <span className="font-mono text-sm">github.com/solarezz</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
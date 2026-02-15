import React from 'react';
import { SKILLS } from '../constants';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n';

const TechStack: React.FC = () => {
  const { t } = useLanguage();
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  return (
    <section id="stack" className="py-24 px-4 bg-surface/30 relative z-10 border-y border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
           <div>
            <h2 className="text-sm font-mono text-accent mb-4 tracking-wider uppercase">{t.techStack.title}</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white">
              {t.techStack.subtitle}
            </h3>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, catIndex) => (
            <div key={cat} className="space-y-4">
              <h4 className="text-lg font-semibold text-white/80 border-b border-white/10 pb-2">{t.techStack.categories[cat.toLowerCase() as keyof typeof t.techStack.categories]}</h4>
              <div className="space-y-3">
                {SKILLS.filter(s => s.category === cat).map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 + catIndex * 0.1 }}
                    className="flex items-center justify-between group p-3 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/5"
                  >
                    <div className="flex items-center gap-3">
                      <skill.icon className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
                      <span className="text-gray-300 font-mono text-sm">{skill.name}</span>
                    </div>

                    <div className="w-12 h-1 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gray-600 group-hover:bg-primary transition-colors"
                        style={{ width: `${skill.proficiency}%` }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;

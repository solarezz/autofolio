import React from 'react';
import { PROJECTS } from '../constants';
import WorkflowCard from './WorkflowCard';
import { useLanguage } from '../i18n';

const Projects: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-24 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-sm font-mono text-primary mb-4 tracking-wider uppercase">{t.projects.title}</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white max-w-2xl">
            {t.projects.subtitle}
          </h3>
        </div>

        <div className="space-y-12">
          {PROJECTS.map((project, index) => (
            <WorkflowCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

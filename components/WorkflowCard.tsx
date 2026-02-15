import React from 'react';
import { motion } from 'framer-motion';
import { Project, WorkflowStep } from '../types';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useLanguage } from '../i18n';

interface WorkflowCardProps {
  project: Project;
  index: number;
}

const StepNode: React.FC<{ step: WorkflowStep; isLast: boolean }> = ({ step, isLast }) => {
  const isTrigger = step.type === 'trigger';
  const isCondition = step.type === 'condition';

  return (
    <div className="flex items-center group relative">
      {/* Node Container */}
      <div className="relative flex flex-col items-center gap-2 z-10 w-20 md:w-28 shrink-0">
        {/* Icon Circle */}
        <div
          className={`
            w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center
            border transition-all duration-300
            ${isTrigger ? 'bg-primary/10 border-primary/50 text-primary shadow-[0_0_15px_rgba(59,130,246,0.3)]' :
              isCondition ? 'bg-orange-500/10 border-orange-500/50 text-orange-500 rounded-lg rotate-45' :
              'bg-surfaceHighlight border-border text-muted group-hover:border-accent group-hover:text-accent'}
          `}
        >
          <div className={isCondition ? "-rotate-45" : ""}>
            <step.icon className="w-4 h-4 md:w-5 md:h-5" />
          </div>
        </div>

        {/* Text */}
        <div className="text-center w-full">
          <p className="text-[10px] md:text-xs font-mono font-semibold text-gray-300 mb-0.5 truncate px-1">{step.label}</p>
          <p className="text-[9px] md:text-[10px] text-gray-500 leading-tight hidden md:block truncate px-1">{step.description}</p>
        </div>
      </div>

      {/* Connection Line (not for last item) */}
      {!isLast && (
        <div className="flex flex-1 items-center justify-center px-2 md:px-3 relative z-0 min-w-[30px] md:min-w-[40px]">
           <svg className="w-full h-6 overflow-visible">
             <line
                x1="0" y1="50%" x2="100%" y2="50%"
                stroke="#444"
                strokeWidth="2"
             />
             <motion.line
                x1="0" y1="50%" x2="100%" y2="50%"
                stroke={step.type === 'trigger' ? '#3B82F6' : '#10B981'}
                strokeWidth="2"
                strokeDasharray="6 6"
                initial={{ strokeDashoffset: 24 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="opacity-60"
             />
           </svg>
           <div className="absolute right-0 text-gray-500">
             <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
           </div>
        </div>
      )}
    </div>
  );
};

const WorkflowCard: React.FC<WorkflowCardProps> = ({ project, index }) => {
  const { t } = useLanguage();
  const projectData = t.projects_data[project.id];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.1 }}
      className="w-full bg-surface/50 border border-border/50 rounded-2xl p-6 md:p-8 backdrop-blur-sm hover:border-primary/20 transition-all duration-500"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6 md:mb-8">
        <div className="flex-1">
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{projectData.title}</h3>
          <p className="text-muted text-xs md:text-sm max-w-xl">{projectData.description}</p>
        </div>
        <div className="flex flex-wrap gap-2 md:flex-shrink-0">
          {projectData.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400 border border-white/5 whitespace-nowrap">
              {tag}
            </span>
          ))}
          <div className="flex items-center gap-2 text-xs font-mono text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20 whitespace-nowrap">
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            {projectData.status}
          </div>
        </div>
      </div>

      {/* Visualization Area */}
      <div className="relative bg-[#0F1115] rounded-xl border border-white/5 p-4 md:p-8 overflow-x-auto overflow-y-hidden">
        {/* Subtle Grid inside the card */}
        <div className="absolute inset-0 opacity-20"
             style={{
               backgroundImage: 'linear-gradient(#222 1px, transparent 1px), linear-gradient(90deg, #222 1px, transparent 1px)',
               backgroundSize: '20px 20px'
             }}
        />

        {/* Scroll indicator gradient (mobile only) */}
        <div className="md:hidden absolute top-0 right-0 bottom-0 w-16 bg-gradient-to-l from-[#0F1115] to-transparent pointer-events-none z-20" />

        {/* Flow - Horizontal scroll on mobile */}
        <div className="relative z-10 flex flex-row gap-0 justify-start md:justify-between items-center min-w-max md:min-w-0">
          {project.workflow.map((step, i) => {
            const translatedStep = {
              ...step,
              label: projectData.workflow[i].label,
              description: projectData.workflow[i].description,
            };
            return (
              <StepNode
                key={step.id}
                step={translatedStep}
                isLast={i === project.workflow.length - 1}
              />
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default WorkflowCard;

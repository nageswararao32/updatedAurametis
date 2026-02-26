import React from 'react';
import { SectionTitle } from './SectionTitle';
import { motion } from 'framer-motion';

export const Process: React.FC = () => {
  
  const steps = [
    { num: '01', title: 'Discovery', desc: 'We analyze your requirements and business goals.' },
    { num: '02', title: 'Strategy', desc: 'We architect a solution using the best-fit AI technologies.' },
    { num: '03', title: 'Development', desc: 'Our engineers build your product with agile milestones.' },
    { num: '04', title: 'Launch', desc: 'Deployment, monitoring, and continuous improvement.' },
  ];

  return (
    <section id="process" className="py-24 md:py-24 bg-white dark:bg-ngt-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="How We Work" 
          subtitle="A transparent, iterative process ensuring high-quality delivery."
          className="mb-16"
        />
        
        <div className="relative mt-20">

          {/* Curved Wave Line (SVG) - Desktop Only */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full -translate-y-1/2 z-0 opacity-20 dark:opacity-40 pointer-events-none">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-32 stroke-ngt-blue dark:stroke-ngt-accent" fill="none" strokeWidth="2">
              <path d="M0,60 C300,120 300,0 600,60 C900,120 900,0 1200,60" />
            </svg>
          </div>

          {/* Desktop Layout */}
          <div className="hidden md:grid grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => {
              const isEven = index % 2 !== 0; 

              return (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.25, type: 'spring', stiffness: 100, damping: 20 }}
                  className={`text-center group cursor-pointer ${isEven ? 'translate-y-14' : '-translate-y-14'}`}
                  whileHover={{ scale: 1.05, y: isEven ? 20 : -20 }}
                >
                  <motion.div
                    className="relative inline-block"
                    whileHover={{ rotate: 10 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                  >
                    <div className="w-20 h-20 mx-auto bg-white dark:bg-slate-800 border-4 border-slate-100 dark:border-slate-700 group-hover:border-ngt-blue dark:group-hover:border-ngt-accent transition-colors rounded-full flex items-center justify-center text-2xl font-extrabold text-slate-400 group-hover:text-ngt-blue dark:group-hover:text-ngt-accent mb-8 shadow-lg relative z-10">
                      {step.num}
                    </div>
                    {/* Connector dot */}
                    <div
                      className={`absolute left-1/2 -translate-x-1/2 w-1 h-14 rounded-full bg-slate-300 dark:bg-slate-700 -z-10
                        ${isEven ? '-top-14' : 'top-20'}`}
                    />
                  </motion.div>
                  
                  <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3 tracking-tight">{step.title}</h3>
                  <p className="text-base max-w-[240px] mx-auto leading-relaxed text-slate-600 dark:text-slate-400 font-light">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile Zig-Zag Layout */}
          <div className="md:hidden relative px-6">
            {/* Vertical Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-slate-300 dark:bg-slate-700 top-0 rounded" />

            <div className="space-y-16">
              {steps.map((step, index) => {
                const isLeft = index % 2 === 0;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: index * 0.25, type: 'spring', stiffness: 100, damping: 20 }}
                    className={`flex items-center justify-between ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
                    whileHover={{ scale: 1.03 }}
                  >
                    {/* Content Box */}
                    <div className={`w-[45%] ${isLeft ? 'text-right' : 'text-left'}`}>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white tracking-tight">{step.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 font-light">{step.desc}</p>
                    </div>

                    {/* Circle Indicator */}
                    <motion.div
                      className="relative z-10 w-12 h-12 rounded-full bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 flex items-center justify-center text-lg font-extrabold text-ngt-blue dark:text-ngt-accent shadow-md"
                      whileHover={{ scale: 1.15, rotate: 15 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                    >
                      {step.num}
                    </motion.div>

                    {/* Empty space for balance */}
                    <div className="w-[45%]" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
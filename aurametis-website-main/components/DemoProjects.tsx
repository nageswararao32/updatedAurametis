import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Code2, ChevronRight, ArrowRight } from 'lucide-react';
import { Project } from '../types';
import { useData } from '../context/DataContext';

const ACCENTS = ['#6366F1', '#EC4899', '#14B8A6', '#F59E0B', '#22C55E', '#3B82F6'];

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'Web App': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
    case 'Mobile App': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300';
    case 'AI Chatbot': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
    case 'Blockchain': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300';
    case 'Data Science': return 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300';
    default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
  }
};

// ── Detail Modal ──────────────────────────────────────────────
const ProjectModal: React.FC<{ project: Project; idx: number; onClose: () => void }> = ({ project, idx, onClose }) => {
  const accent = ACCENTS[idx % ACCENTS.length];
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        />
        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 24 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 24 }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          className="relative w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden
            bg-white dark:bg-slate-900
            border border-slate-200 dark:border-slate-700"
        >
          {/* Accent top strip */}
          <div className="h-1.5 w-full" style={{ backgroundColor: accent }} />

          {/* Image */}
          <div className="relative h-52 overflow-hidden">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-4 left-5 right-12">
              <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-2 ${getCategoryColor(project.category)}`}
                style={{ fontFamily: 'Inter, sans-serif' }}>
                {project.category}
              </span>
              <h2 className="text-xl font-bold text-white leading-tight"
                style={{ fontFamily: 'Inter, sans-serif' }}>
                {project.title}
              </h2>
            </div>
            <button onClick={onClose}
              className="absolute top-3 right-3 p-1.5 bg-black/40 backdrop-blur-sm rounded-full z-10 hover:bg-black/60 transition-colors">
              <X size={16} className="text-white" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6">
            {/* Tech stack */}
            {project.techStack?.length > 0 && (
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                <Code2 size={14} className="text-slate-400 dark:text-slate-500 shrink-0" />
                <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide"
                  style={{ fontFamily: 'Inter, sans-serif' }}>
                  Stack:
                </span>
                {project.techStack.map(tech => (
                  <span key={tech}
                    className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                    style={{ fontFamily: 'Inter, sans-serif', backgroundColor: `${accent}15`, color: accent }}>
                    {tech}
                  </span>
                ))}
              </div>
            )}

            <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2"
              style={{ fontFamily: 'Inter, sans-serif' }}>
              Project Overview
            </h4>
            <p className="text-sm font-normal text-slate-600 dark:text-slate-300 leading-relaxed mb-6"
              style={{ fontFamily: 'Inter, sans-serif' }}>
              {project.description}
            </p>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-3">
              <button onClick={onClose}
                className="flex-1 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors
                  border-slate-200 dark:border-slate-700
                  text-slate-600 dark:text-slate-300
                  hover:bg-slate-50 dark:hover:bg-slate-800"
                style={{ fontFamily: 'Inter, sans-serif' }}>
                Close
              </button>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                  className="flex-1 px-4 py-2.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  style={{ fontFamily: 'Inter, sans-serif', backgroundColor: accent }}>
                  Live Demo <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

// ── Main Component ────────────────────────────────────────────
export const DemoProjects: React.FC = () => {
  const { projects } = useData();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState<Project | null>(null);
  const [selIdx, setSelIdx] = useState(0);

  const visibleProjects = projects.filter(p => p.isVisible);
  const active = visibleProjects[activeIndex];
  const accent = ACCENTS[activeIndex % ACCENTS.length];

  if (visibleProjects.length === 0) {
    return (
      <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-500 dark:text-slate-400" style={{ fontFamily: 'Inter, sans-serif' }}>
            No projects available.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-5 md:py-8 bg-slate-50 dark:bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 md:mb-20"
        >
          {/* Eyebrow / Small label */}
          <span
            className="text-xs md:text-sm font-semibold uppercase tracking-widest block mb-3 text-slate-400 dark:text-slate-500"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            OUR PORTFOLIO
          </span>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            {/* Main Heading */}
            <h2
              className="text-3xl sm:text-3xl md:text-4xl font-extrabold leading-tight text-orange-500 dark:text-white"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              What We’ve Built
            </h2>

            {/* Description */}
            <p
              className="text-sm md:text-base font-normal leading-relaxed max-w-md sm:text-right text-slate-400 dark:text-slate-400"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Explore our portfolio of professional AI, Blockchain, and Web applications built for enterprise-grade performance.
            </p>
          </div>

          {/* Divider / Subtle accent line */}
          <div className="mt-4 h-[1.5px] w-16 bg-orange-600 rounded-full" />
        </motion.div>

        {/* ── MOBILE layout: stacked accordion cards ── */}
        <div className="flex flex-col gap-3 lg:hidden">
          {visibleProjects.map((project, i) => {
            const isOpen = i === activeIndex;
            const acc = ACCENTS[i % ACCENTS.length];

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="overflow-hidden rounded-2xl border
                  bg-white dark:bg-slate-800
                  border-slate-200 dark:border-slate-700
                  shadow-sm"
              >
                {/* Tap header */}
                <button
                  onClick={() => setActiveIndex(i)}
                  className="w-full flex items-center gap-4 p-4 text-left"
                >
                  <span
                    className="text-2xl font-black w-9 shrink-0 leading-none"
                    style={{ fontFamily: 'Inter, sans-serif', color: isOpen ? acc : '#CBD5E1' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1 min-w-0">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide mb-1 ${getCategoryColor(project.category)}`}
                      style={{ fontFamily: 'Inter, sans-serif' }}>
                      {project.category}
                    </span>
                    <h3
                      className="text-sm font-bold truncate text-slate-900 dark:text-white"
                      style={{ fontFamily: 'Inter, sans-serif' }}>
                      {project.title}
                    </h3>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ChevronRight
                      className="w-4 h-4 shrink-0"
                      style={{ color: isOpen ? acc : '#94A3B8' }}
                    />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="relative h-44 overflow-hidden">
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40" />
                        <div className="absolute inset-0" style={{ backgroundColor: acc, opacity: 0.15 }} />
                        <div className="absolute bottom-0 left-0 right-0 h-1" style={{ backgroundColor: acc }} />
                      </div>
                      <div className="p-4">
                        <p
                          className="text-sm font-normal leading-relaxed mb-4
                            text-slate-600 dark:text-slate-300"
                          style={{ fontFamily: 'Inter, sans-serif' }}>
                          {project.description}
                        </p>
                        {project.techStack?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {project.techStack.map(t => (
                              <span key={t}
                                className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                                style={{ fontFamily: 'Inter, sans-serif', backgroundColor: `${acc}18`, color: acc }}>
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                        <button
                          onClick={() => { setSelected(project); setSelIdx(i); }}
                          className="inline-flex items-center gap-2 text-sm font-bold px-5 py-2.5 rounded-full text-white hover:opacity-90 transition-opacity"
                          style={{ fontFamily: 'Inter, sans-serif', backgroundColor: acc }}>
                          View Details <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* ── DESKTOP layout: DesignD Side Panel Selector ── */}
        <div className="hidden lg:flex gap-0">

          {/* ── Left selector list ── */}
          <div className="w-80 shrink-0">
            <div className="sticky top-24 space-y-1">
              {visibleProjects.map((project, i) => {
                const isActive = i === activeIndex;
                const tabAccent = ACCENTS[i % ACCENTS.length];

                return (
                  <motion.button
                    key={project.id}
                    onClick={() => setActiveIndex(i)}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="w-full text-left flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300"
                    style={{ backgroundColor: isActive ? `${tabAccent}12` : 'transparent' }}
                  >
                    {/* Number */}
                    <span
                      className="text-2xl font-black w-10 shrink-0 leading-none"
                      style={{ fontFamily: 'Inter, sans-serif', color: isActive ? tabAccent : '#CBD5E1' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    {/* Title + category */}
                    <div className="flex-1 min-w-0">
                      <span
                        className={`inline-block text-[10px] font-bold uppercase tracking-widest mb-0.5
                          ${isActive ? '' : 'text-slate-400 dark:text-slate-500'}`}
                        style={{ fontFamily: 'Inter, sans-serif', color: isActive ? tabAccent : undefined }}>
                        {project.category}
                      </span>
                      <span
                        className={`block text-sm font-semibold truncate leading-snug
                          ${isActive
                            ? 'text-slate-900 dark:text-white'
                            : 'text-slate-500 dark:text-slate-400'}`}
                        style={{ fontFamily: 'Inter, sans-serif' }}>
                        {project.title}
                      </span>
                    </div>

                    {/* Chevron */}
                    <motion.div
                      animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight className="w-4 h-4" style={{ color: tabAccent }} />
                    </motion.div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* ── Right content panel ── */}
          <div className="flex-1 pl-6">
            <AnimatePresence mode="wait">
              {active && (
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                  className="rounded-2xl overflow-hidden shadow-xl border
                    bg-white dark:bg-slate-800
                    border-slate-200 dark:border-slate-700"
                >
                  {/* Large image with overlay */}
                  <div className="relative h-72 md:h-80 overflow-hidden">
                    <motion.img
                      key={activeIndex}
                      src={active.image}
                      alt={active.title}
                      initial={{ scale: 1.06 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    {/* Accent tint */}
                    <div className="absolute inset-0" style={{ backgroundColor: accent, opacity: 0.1 }} />

                    {/* Bottom overlay content */}
                    <div className="absolute bottom-6 left-8 right-8">
                      <div className="flex items-end gap-4">
                        {/* Category badge */}
                        <div className="flex-1">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-2 ${getCategoryColor(active.category)}`}
                            style={{ fontFamily: 'Inter, sans-serif' }}>
                            {active.category}
                          </span>
                          <h3
                            className="text-2xl md:text-3xl font-black text-white leading-tight"
                            style={{ fontFamily: 'Inter, sans-serif' }}>
                            {active.title}
                          </h3>
                        </div>
                        {/* Big ghost number */}
                        <span
                          className="text-7xl font-black text-white/15 leading-none select-none shrink-0"
                          style={{ fontFamily: 'Inter, sans-serif' }}>
                          {String(activeIndex + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    {/* Tech stack */}
                    {active.techStack?.length > 0 && (
                      <div className="flex items-center gap-2 mb-5 flex-wrap">
                        <Code2 size={14} className="text-slate-400 dark:text-slate-500 shrink-0" />
                        <span
                          className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500"
                          style={{ fontFamily: 'Inter, sans-serif' }}>
                          Stack:
                        </span>
                        {active.techStack.map(tech => (
                          <span
                            key={tech}
                            className="text-xs font-bold px-3 py-1 rounded-full"
                            style={{ fontFamily: 'Inter, sans-serif', backgroundColor: `${accent}15`, color: accent }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Description */}
                    <p
                      className="text-base font-normal leading-relaxed mb-8
                        text-slate-600 dark:text-slate-300"
                      style={{ fontFamily: 'Inter, sans-serif' }}>
                      {active.description}
                    </p>

                    {/* CTA row */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => { setSelected(active); setSelIdx(activeIndex); }}
                        className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2
                          px-6 py-3 rounded-xl font-bold text-sm text-white
                          hover:opacity-90 transition-opacity"
                        style={{ fontFamily: 'Inter, sans-serif', backgroundColor: accent }}>
                        View Details <ExternalLink className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2
                          px-6 py-3 rounded-xl font-bold text-sm text-white
                          bg-ngt-blue dark:bg-ngt-accent hover:opacity-90 transition-opacity"
                        style={{ fontFamily: 'Inter, sans-serif' }}>
                        Let's Build Similar <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ── CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 md:mt-14"
        >
          <div className="relative overflow-hidden rounded-2xl p-8 md:p-12 shadow-xl
            bg-gradient-to-r from-ngt-blue to-blue-600 dark:from-ngt-accent dark:to-orange-600">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div>
                <h3
                  className="text-2xl md:text-3xl font-bold text-white mb-2"
                  style={{ fontFamily: 'Inter, sans-serif' }}>
                  Inspired by What You See?
                </h3>
                <p
                  className="text-sm md:text-base font-normal text-blue-100 dark:text-orange-100"
                  style={{ fontFamily: 'Inter, sans-serif' }}>
                  Let's build your next product together — from idea to launch.
                </p>
              </div>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="shrink-0 px-7 py-3.5 bg-white text-ngt-blue dark:text-ngt-accent
                  font-bold rounded-xl hover:scale-105 transition-transform shadow-lg text-sm whitespace-nowrap"
                style={{ fontFamily: 'Inter, sans-serif' }}>
                Start a Project →
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Modal ── */}
      {selected && (
        <ProjectModal
          project={selected}
          idx={selIdx}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
};
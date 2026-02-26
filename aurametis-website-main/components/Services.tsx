import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Service } from '../types';
import { useData } from '../context/DataContext';
import { getIcon } from '../constants';
import { log } from 'console';

const SERVICE_IMAGES = [
  './assets/Img1Sev1.jfif',
  './assets/Img1Sev2.avif',
  './assets/Img1Sev3.jfif',
  './assets/Img1Sev4.jfif',
  './assets/Img1Sev5.jfif',
  './assets/Img1Sev6.jfif',
];

const ACCENTS = ['#6366F1', '#EC4899', '#14B8A6', '#F59E0B', '#22C55E', '#3B82F6'];

// ── Modal ─────────────────────────────────────────────────────
const ServiceModal: React.FC<{ service: Service; index: number; onClose: () => void }> = ({ service, index, onClose }) => {
  const accent = ACCENTS[index % ACCENTS.length];
  const image = SERVICE_IMAGES[index % SERVICE_IMAGES.length];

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
          <div className="h-48 relative overflow-hidden">
            <img src={image} alt={service.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-4 left-5 flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                style={{ backgroundColor: accent }}
              >
                {typeof service.icon === 'string' ? getIcon(service.icon) : service.icon}
              </div>
              <span
                className="text-xs font-semibold uppercase tracking-widest text-white/90"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {service.category}
              </span>
            </div>
            <button
              onClick={onClose}
              className="absolute top-3 right-3 p-1.5 bg-black/40 backdrop-blur-sm rounded-full z-10"
            >
              <X size={16} className="text-white" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6">
            <h3
              className="text-xl font-bold mb-3 text-slate-900 dark:text-white"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {service.title}
            </h3>
            <p
              className="text-sm font-normal leading-relaxed mb-5 text-slate-600 dark:text-slate-300"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {service.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {service.tags.map(tag => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md text-xs font-medium
                    bg-slate-100 dark:bg-slate-800
                    text-slate-600 dark:text-slate-300"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  #{tag}
                </span>
              ))}
            </div>
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => {
                  onClose();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full px-6 py-3 text-white font-bold rounded-xl
                  flex items-center justify-center gap-2 text-sm hover:opacity-90 transition-opacity"
                style={{ fontFamily: 'Inter, sans-serif', backgroundColor: accent }}
              >
                Let's Build Together <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

// ── Main Export ───────────────────────────────────────────────
export const Services: React.FC = () => {
  const { services } = useData();
  const [selected, setSelected] = useState<Service | null>(null);
  const [selIdx, setSelIdx] = useState(0);

  const visible = services.filter(s => s.isVisible);


  // On mobile the first service is open by default so content is visible immediately
  const [activeId, setActiveId] = useState<string | null>(visible[0]?.id ?? null);

  const handleOpen = (s: Service, i: number) => {
    setSelected(s);
    setSelIdx(i);
  };

  return (
    <section id="services" className="py-8 md:py-10 bg-white dark:bg-ngt-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16 md:mb-24 max-w-3xl mx-auto text-center"
        >
          <span
            className="block mb-2 text-sm font-semibold uppercase tracking-widest
      text-indigo-600 dark:text-indigo-400 font-sans"
          >
            Our Expertise
          </span>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight
      text-slate-900 dark:text-white font-sans"
          >
            What We Build
          </h2>

          <div className="mt-3 mx-auto w-16 h-1 rounded-full bg-indigo-600 dark:bg-indigo-400
  transition-all duration-500 ease-in-out
  hover:w-40
" />

          <p
            className="mt-6 text-base md:text-lg text-slate-700 dark:text-slate-400 leading-relaxed font-sans"
          >
            Comprehensive digital solutions tailored to accelerate your business growth.
          </p>
        </motion.div>

        <div className="flex flex-col gap-4 lg:hidden">
          {visible.map((service, index) => {
            const accent = ACCENTS[index % ACCENTS.length];
            const image = SERVICE_IMAGES[index % SERVICE_IMAGES.length];
            const isOpen = activeId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800
                  bg-white dark:bg-slate-900 shadow-sm"
              >
                {/* Tap header */}
                <button
                  className="w-full flex items-center gap-4 p-5 text-left"
                  onClick={() => setActiveId(isOpen ? null : service.id)}
                >
                  {/* Accent number */}
                  <span
                    className="text-3xl font-black leading-none shrink-0 w-10"
                    style={{ fontFamily: 'Inter, sans-serif', color: isOpen ? accent : '#CBD5E1' }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1 min-w-0">
                    <span
                      className="block text-[10px] font-bold uppercase tracking-widest mb-0.5
                        text-slate-400 dark:text-slate-500"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {service.category}
                    </span>
                    <h3
                      className="text-base font-bold truncate text-slate-900 dark:text-white"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {service.title}
                    </h3>
                  </div>
                  {/* Icon */}
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: accent }}
                  >
                    {typeof service.icon === 'string' ? getIcon(service.icon) : service.icon}
                  </div>
                </button>

                {/* Expandable content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      {/* Image */}
                      <div className="relative h-44 overflow-hidden">
                        <img src={image} alt={service.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40" />
                        <div
                          className="absolute inset-0"
                          style={{ backgroundColor: accent, opacity: 0.15 }}
                        />
                        {/* Accent bottom line */}
                        <div
                          className="absolute bottom-0 left-0 right-0 h-1"
                          style={{ backgroundColor: accent }}
                        />
                      </div>

                      {/* Text */}
                      <div className="p-5">
                        <p
                          className="text-sm font-normal leading-relaxed mb-4
                            text-slate-600 dark:text-slate-400"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          {service.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-5">
                          {service.tags.map(tag => (
                            <span
                              key={tag}
                              className="text-xs font-medium px-2.5 py-1 rounded-full"
                              style={{
                                fontFamily: 'Inter, sans-serif',
                                backgroundColor: `${accent}18`,
                                color: accent,
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <button
                          onClick={() => handleOpen(service, index)}
                          className="inline-flex items-center gap-2 text-sm font-bold px-5 py-2.5 rounded-full text-white"
                          style={{ fontFamily: 'Inter, sans-serif', backgroundColor: accent }}
                        >
                          Learn More <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* ── DESKTOP layout: Filmstrip ─────────────────────────
            Hidden on mobile, shown on lg+.
            Each panel expands on hover — flex-grow animation.
        ── */}
        <div className="hidden lg:flex h-[520px] gap-2 rounded-2xl overflow-hidden">
          {visible.map((service, index) => {
            const isActive = activeId === service.id;
            const accent = ACCENTS[index % ACCENTS.length];
            const image = SERVICE_IMAGES[index % SERVICE_IMAGES.length];

            return (
              <motion.div
                key={service.id}
                animate={{ flexGrow: isActive ? 5 : 1 }}
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                onMouseEnter={() => setActiveId(service.id)}
                onMouseLeave={() => setActiveId(visible[0]?.id ?? null)}
                className="relative overflow-hidden cursor-pointer flex-1 min-w-[52px] rounded-2xl"
              >
                {/* Background image */}
                <motion.div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${image})` }}
                  animate={{ scale: isActive ? 1.05 : 1 }}
                  transition={{ duration: 0.8 }}
                />

                {/* Dark overlay */}
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    backgroundColor: isActive ? 'rgba(0,0,0,0.48)' : 'rgba(0,0,0,0.78)',
                  }}
                  transition={{ duration: 0.5 }}
                />

                {/* Accent color tint */}
                <motion.div
                  className="absolute inset-0"
                  style={{ backgroundColor: accent }}
                  animate={{ opacity: isActive ? 0.14 : 0 }}
                  transition={{ duration: 0.5 }}
                />

                {/* Collapsed: vertical rotated title */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  animate={{ opacity: isActive ? 0 : 1 }}
                  transition={{ duration: 0.25 }}
                >
                  <div
                    className="flex flex-col items-center gap-2"
                    style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                  >
                    <span
                      className="text-xl font-black text-white/25 select-none"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="text-2xl font-semibold text-white/60 whitespace-nowrap"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {service.title}
                    </span>
                  </div>
                </motion.div>

                {/* Expanded: full content */}
                <motion.div
                  className="absolute inset-0 p-7 flex flex-col justify-between pointer-events-none"
                  animate={{ opacity: isActive ? 1 : 0 }}
                  transition={{ duration: 0.35, delay: isActive ? 0.18 : 0 }}
                >
                  {/* Top */}
                  <div>
                    <span
                      className="text-7xl font-black text-white/15 leading-none select-none block mb-5"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div
                      className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white"
                    >
                      {typeof service.icon === 'string' ? getIcon(service.icon) : service.icon}
                    </div>
                  </div>

                  {/* Bottom */}
                  <div>
                    <span
                      className="text-[11px] font-bold uppercase tracking-[0.22em] block mb-2"
                      style={{ fontFamily: 'Inter, sans-serif', color: accent }}
                    >
                      {service.category}
                    </span>
                    <h3
                      className="text-2xl font-bold text-white mb-3 leading-tight"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {service.title}
                    </h3>
                    <p
                      className="text-sm font-normal text-white/65 leading-relaxed mb-5 line-clamp-3"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {service.tags.slice(0, 3).map(tag => (
                        <span
                          key={tag}
                          className="text-xs font-medium px-2.5 py-1 rounded-full"
                          style={{
                            fontFamily: 'Inter, sans-serif',
                            backgroundColor: `${accent}30`,
                            color: accent,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {/* pointer-events-auto so button is clickable */}
                    <button
                      onClick={() => handleOpen(service, index)}
                      className="pointer-events-auto inline-flex items-center gap-2 text-sm font-bold
                        px-5 py-2.5 rounded-full text-white hover:opacity-90 transition-opacity"
                      style={{ fontFamily: 'Inter, sans-serif', backgroundColor: accent }}
                    >
                      Learn More <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>

                {/* Bottom accent line */}
                <motion.div
                  className="absolute bottom-0 left-0 h-1"
                  style={{ backgroundColor: accent }}
                  animate={{ width: isActive ? '100%' : '0%' }}
                  transition={{ duration: 0.55 }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* ── CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 md:mt-12"
        >
          <div
            className="relative overflow-hidden rounded-2xl p-8 md:p-12 shadow-xl
              bg-gradient-to-r from-ngt-blue to-blue-600 dark:from-ngt-accent dark:to-orange-600"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div>
                <h3
                  className="text-2xl md:text-3xl font-bold text-white mb-2"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Let's Build Something That Scales
                </h3>
                <p
                  className="text-sm md:text-base font-normal text-blue-100 dark:text-orange-100"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Turn your idea into a reliable, growth-ready product.
                </p>
              </div>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="shrink-0 px-7 py-3.5 bg-white text-ngt-blue dark:text-ngt-accent
                  font-bold rounded-xl hover:scale-105 transition-transform shadow-lg
                  text-sm whitespace-nowrap"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Start Your Project →
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Modal ── */}
      {selected && (
        <ServiceModal
          service={selected}
          index={selIdx}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
};
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  ChevronDown, ChevronUp, MessageCircle,
  Plus, Minus, Zap, ArrowRight, Sparkles, X
} from 'lucide-react';
import { useData } from '../context/DataContext';

// ─── Shared scroll-to-contact handler ────────────────────────────────────────
const scrollToContact = () =>
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

// ─── Shared font base ─────────────────────────────────────────────────────────
const INTER = '"Inter", sans-serif';


/* ═══════════════════════════════════════════════════════════════════════════════
   DESIGN 1 — NEON TERMINAL
   Cyberpunk dark terminal aesthetic. Glowing green borders, typewriter feel.
   Best for: dark mode heavy sites, developer audiences.
═══════════════════════════════════════════════════════════════════════════════ */
export const FAQ_NeonTerminal: React.FC = () => {
  const { faqs } = useData();
  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const visibleFaqs = faqs.filter(f => f.isVisible);

  return (
    <section
      ref={ref}
      className="py-24 bg-[#030a03] dark:bg-[#030a03] bg-slate-950 overflow-hidden relative"
      style={{ fontFamily: INTER }}
    >
      {/* Scanline texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,70,0.15) 2px, rgba(0,255,70,0.15) 4px)',
        }}
      />
      {/* Glow blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-green-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 border border-green-500/40 rounded-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', color: '#4ade80', textTransform: 'uppercase' }}>
              sys.faq — v2.4.1
            </span>
          </div>
          <h2
            className="text-white mb-3"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 700, letterSpacing: '-0.02em' }}
          >
            Frequently Asked{' '}
            <span style={{ color: '#4ade80' }}>Questions</span>
          </h2>
          <p style={{ fontSize: '15px', color: '#64748b', fontWeight: 400 }}>
            Everything you need to know about how we work and deliver value.
          </p>
        </motion.div>

        {/* FAQ Items */}
        {visibleFaqs.length > 0 ? (
          <div className="space-y-3">
            {visibleFaqs.map((item, i) => {
              const isOpen = openIndex === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.07, duration: 0.5 }}
                  className="relative group"
                >
                  {/* Animated left border */}
                  <motion.div
                    animate={{ scaleY: isOpen ? 1 : 0.3, opacity: isOpen ? 1 : 0.4 }}
                    className="absolute left-0 top-0 bottom-0 w-[2px] bg-green-400 origin-top"
                    style={{ boxShadow: isOpen ? '0 0 12px #4ade80' : 'none' }}
                  />

                  <div
                    className="border border-green-500/20 group-hover:border-green-500/50 transition-colors duration-300"
                    style={{ background: 'rgba(4,20,4,0.8)', backdropFilter: 'blur(8px)' }}
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : item.id)}
                      className="w-full flex justify-between items-center px-6 py-4 text-left focus:outline-none"
                    >
                      <span
                        style={{
                          fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
                          fontWeight: 600,
                          fontFamily: INTER,
                          color: isOpen ? '#4ade80' : '#e2e8f0',
                          transition: 'color 0.3s',
                        }}
                      >
                        <span style={{ color: '#4ade80', marginRight: '10px', fontWeight: 300, fontFamily: 'monospace' }}>
                          [{String(i + 1).padStart(2, '0')}]
                        </span>
                        {item.question}
                      </span>
                      <motion.div animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }}>
                        <Plus className="w-5 h-5 shrink-0" style={{ color: '#4ade80' }} />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: 'easeInOut' }}
                        >
                          <div
                            className="px-6 pb-5 pt-2 border-t border-green-500/20"
                            style={{ fontSize: 'clamp(0.875rem, 1.2vw, 0.9375rem)', color: '#94a3b8', lineHeight: 1.75, fontFamily: INTER, fontWeight: 400 }}
                          >
                            <span style={{ color: '#4ade80', fontFamily: 'monospace', marginRight: 8 }}>{'>'}</span>
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <p style={{ textAlign: 'center', color: '#475569', fontSize: '1rem' }}>No FAQs available.</p>
        )}

        {/* CTA */}
        <div className="mt-16 text-center">
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(74,222,128,0.4)' }}
            whileTap={{ scale: 0.97 }}
            onClick={scrollToContact}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-green-500/60 text-green-400 transition-all"
            style={{ fontFamily: INTER, fontSize: '14px', fontWeight: 600, letterSpacing: '0.05em', background: 'rgba(74,222,128,0.06)' }}
          >
            <Zap className="w-4 h-4" />
            Initialize Contact
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};


/* ═══════════════════════════════════════════════════════════════════════════════
   DESIGN 2 — FLOATING CARDS (3D TILT)
   Cards that tilt on hover, stagger in, deep shadows, glassmorphism.
   Best for: modern SaaS, light + dark balanced.
═══════════════════════════════════════════════════════════════════════════════ */
export const FAQ_FloatingCards: React.FC = () => {
  const { faqs } = useData();
  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const visibleFaqs = faqs.filter(f => f.isVisible);

  return (
    <section
      ref={ref}
      className="py-10 bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950 overflow-hidden"
      style={{ fontFamily: INTER }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="text-center mb-16"
        >
          <h2
            className="text-slate-900 dark:text-white mb-4"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', fontWeight: 800, letterSpacing: '-0.03em' }}
          >
            Got Questions?
          </h2>
          <p style={{ fontSize: 'clamp(0.9375rem, 1.5vw, 1.0625rem)', color: '#64748b', fontWeight: 400, maxWidth: 480, margin: '0 auto' }}>
            Everything you need to know about how we work and deliver value.
          </p>
        </motion.div>

        {/* Grid of cards */}
        {visibleFaqs.length > 0 ? (
          <div className="space-y-4">
            {visibleFaqs.map((item, i) => {
              const isOpen = openIndex === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30, scale: 0.97 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -3, transition: { duration: 0.25 } }}
                >
                  <div
                    className="rounded-2xl overflow-hidden"
                    style={{
                      background: isOpen
                        ? 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(239,246,255,0.95) 100%)'
                        : 'rgba(255,255,255,0.7)',
                      backdropFilter: 'blur(16px)',
                      border: isOpen ? '1px solid rgba(99,102,241,0.4)' : '1px solid rgba(203,213,225,0.6)',
                      boxShadow: isOpen
                        ? '0 20px 60px rgba(99,102,241,0.15), 0 4px 16px rgba(0,0,0,0.08)'
                        : '0 4px 20px rgba(0,0,0,0.06)',
                    }}
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : item.id)}
                      className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{
                            background: isOpen
                              ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                              : 'rgba(99,102,241,0.1)',
                          }}
                        >
                          <span style={{ fontSize: '12px', fontWeight: 700, color: isOpen ? '#fff' : '#6366f1', fontFamily: INTER }}>
                            {String(i + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <span
                          style={{
                            fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
                            fontWeight: 600,
                            fontFamily: INTER,
                            color: isOpen ? '#4338ca' : '#0f172a',
                          }}
                        >
                          {item.question}
                        </span>
                      </div>
                      <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                        <ChevronDown
                          className="w-5 h-5 shrink-0 ml-4"
                          style={{ color: isOpen ? '#6366f1' : '#94a3b8' }}
                        />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: 'easeInOut' }}
                        >
                          <div
                            className="px-6 pb-6 pt-0"
                            style={{
                              fontSize: 'clamp(0.875rem, 1.2vw, 0.9375rem)',
                              color: '#475569',
                              lineHeight: 1.8,
                              fontFamily: INTER,
                              fontWeight: 400,
                              borderTop: '1px solid rgba(99,102,241,0.15)',
                              paddingTop: '16px',
                              marginTop: 0,
                            }}
                          >
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '1rem' }}>No FAQs available.</p>
        )}

        {/* CTA */}
        <div className="mt-16 text-center">
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 20px 40px rgba(99,102,241,0.35)' }}
            whileTap={{ scale: 0.97 }}
            onClick={scrollToContact}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-white"
            style={{
              fontFamily: INTER, fontSize: '15px', fontWeight: 600,
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              boxShadow: '0 8px 24px rgba(99,102,241,0.3)',
            }}
          >
            <MessageCircle className="w-5 h-5" />
            Let's Connect
          </motion.button>
        </div>
      </div>
    </section>
  );
};


/* ═══════════════════════════════════════════════════════════════════════════════
   DESIGN 3 — EDITORIAL MAGAZINE
   Big numbered questions, horizontal dividers, editorial typographic hierarchy.
   Best for: agency, branding, creative studios.
═══════════════════════════════════════════════════════════════════════════════ */
export const FAQ_Editorial: React.FC = () => {
  const { faqs } = useData();
  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const visibleFaqs = faqs.filter(f => f.isVisible);

  return (
    <section
      ref={ref}
      className="py-24 bg-white dark:bg-ngt-dark overflow-hidden"
      style={{ fontFamily: INTER }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.22em', color: '#2563eb', textTransform: 'uppercase', marginBottom: '12px', fontFamily: INTER }}>
              — FAQ
            </p>
            <h2
              className="text-slate-900 dark:text-white"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.02 }}
            >
              Questions<br />We Hear Often.
            </h2>
          </div>
          <p style={{ fontSize: '15px', color: '#64748b', maxWidth: 300, lineHeight: 1.7, fontWeight: 400, fontFamily: INTER }}>
            Everything you need to know about how we work and deliver value.
          </p>
        </motion.div>

        {/* Items */}
        {visibleFaqs.length > 0 ? (
          <div>
            {visibleFaqs.map((item, i) => {
              const isOpen = openIndex === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: i * 0.06, duration: 0.5 }}
                  className="border-t border-slate-200 dark:border-slate-800"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : item.id)}
                    className="w-full flex items-start gap-8 py-8 text-left focus:outline-none group"
                  >
                    {/* Big number */}
                    <span
                      className="shrink-0"
                      style={{
                        fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                        fontWeight: 300,
                        color: isOpen ? '#2563eb' : '#e2e8f0',
                        lineHeight: 1,
                        fontFamily: INTER,
                        transition: 'color 0.3s',
                        minWidth: '4rem',
                      }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    <div className="flex-1 flex justify-between items-center gap-6">
                      <span
                        className="group-hover:text-blue-600 dark:group-hover:text-orange-400 transition-colors duration-300"
                        style={{
                          fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                          fontWeight: 600,
                          fontFamily: INTER,
                          color: isOpen ? '#2563eb' : '#0f172a',
                        }}
                      >
                        {item.question}
                      </span>

                      <motion.div
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="shrink-0"
                      >
                        <Plus className="w-6 h-6" style={{ color: isOpen ? '#2563eb' : '#94a3b8' }} />
                      </motion.div>
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: 'easeInOut' }}
                      >
                        <div
                          className="pb-8 pl-[calc(4rem+2rem)]"
                          style={{ fontSize: 'clamp(0.9rem, 1.2vw, 1rem)', color: '#475569', lineHeight: 1.85, fontFamily: INTER, fontWeight: 400 }}
                        >
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
            <div className="border-t border-slate-200 dark:border-slate-800" />
          </div>
        ) : (
          <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '1rem' }}>No FAQs available.</p>
        )}

        {/* CTA */}
        <div className="mt-20 flex items-center gap-6">
          <motion.button
            whileHover={{ x: 6 }}
            whileTap={{ scale: 0.97 }}
            onClick={scrollToContact}
            className="inline-flex items-center gap-3 group"
            style={{ fontFamily: INTER, fontSize: '15px', fontWeight: 700, color: '#2563eb', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            Let's Connect
            <motion.span whileHover={{ x: 4 }}>
              <ArrowRight className="w-5 h-5" />
            </motion.span>
          </motion.button>
          <div className="flex-1 h-[1px] bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    </section>
  );
};


/* ═══════════════════════════════════════════════════════════════════════════════
   DESIGN 4 — GRADIENT SPOTLIGHT
   Each item has a colored left accent that changes per item.
   Spotlight hover glow effect. Bold pill indicators.
   Best for: tech startup, product pages.
═══════════════════════════════════════════════════════════════════════════════ */
const SPOT_COLORS = [
  { border: '#f59e0b', glow: 'rgba(245,158,11,0.12)', text: '#f59e0b', bg: 'rgba(245,158,11,0.08)' },
  { border: '#06b6d4', glow: 'rgba(6,182,212,0.12)', text: '#06b6d4', bg: 'rgba(6,182,212,0.08)' },
  { border: '#8b5cf6', glow: 'rgba(139,92,246,0.12)', text: '#8b5cf6', bg: 'rgba(139,92,246,0.08)' },
  { border: '#10b981', glow: 'rgba(16,185,129,0.12)', text: '#10b981', bg: 'rgba(16,185,129,0.08)' },
  { border: '#f43f5e', glow: 'rgba(244,63,94,0.12)', text: '#f43f5e', bg: 'rgba(244,63,94,0.08)' },
  { border: '#3b82f6', glow: 'rgba(59,130,246,0.12)', text: '#3b82f6', bg: 'rgba(59,130,246,0.08)' },
];

export const FAQ_GradientSpotlight: React.FC = () => {
  const { faqs } = useData();
  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const visibleFaqs = faqs.filter(f => f.isVisible);

  return (
    <section
      ref={ref}
      className="py-24 bg-slate-950 overflow-hidden relative"
      style={{ fontFamily: INTER }}
    >
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(99,102,241,0.08) 0%, transparent 70%)' }}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 rounded-full border border-slate-700 bg-slate-900">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.18em', color: '#94a3b8', textTransform: 'uppercase', fontFamily: INTER }}>
              FAQ
            </span>
          </div>
          <h2
            className="text-white mb-4"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', fontWeight: 800, letterSpacing: '-0.03em' }}
          >
            Frequently Asked Questions
          </h2>
          <p style={{ fontSize: '15px', color: '#64748b', fontFamily: INTER, fontWeight: 400 }}>
            Everything you need to know about how we work.
          </p>
        </motion.div>

        {/* Items */}
        {visibleFaqs.length > 0 ? (
          <div className="space-y-3">
            {visibleFaqs.map((item, i) => {
              const isOpen = openIndex === item.id;
              const isHovered = hoveredIndex === item.id;
              const color = SPOT_COLORS[i % SPOT_COLORS.length];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.07, duration: 0.5 }}
                  onMouseEnter={() => setHoveredIndex(item.id)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{
                    borderLeft: `3px solid ${isOpen || isHovered ? color.border : 'rgba(51,65,85,0.6)'}`,
                    background: isOpen ? color.bg : isHovered ? 'rgba(30,41,59,0.6)' : 'rgba(15,23,42,0.8)',
                    boxShadow: isOpen ? `0 0 40px ${color.glow}` : isHovered ? `0 0 20px ${color.glow}` : 'none',
                    transition: 'all 0.35s ease',
                    borderTop: '1px solid rgba(51,65,85,0.3)',
                    borderRight: '1px solid rgba(51,65,85,0.3)',
                    borderBottom: '1px solid rgba(51,65,85,0.3)',
                    borderRadius: '0 12px 12px 0',
                  }}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : item.id)}
                    className="w-full flex justify-between items-center px-6 py-5 text-left focus:outline-none"
                  >
                    <span
                      style={{
                        fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
                        fontWeight: 600,
                        fontFamily: INTER,
                        color: isOpen ? color.text : '#e2e8f0',
                        transition: 'color 0.3s',
                      }}
                    >
                      {item.question}
                    </span>
                    <motion.div animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }}>
                      <Plus className="w-5 h-5 ml-4 shrink-0" style={{ color: isOpen ? color.text : '#475569' }} />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                      >
                        <div
                          className="px-6 pb-5"
                          style={{
                            fontSize: 'clamp(0.875rem, 1.2vw, 0.9375rem)',
                            color: '#94a3b8', lineHeight: 1.8,
                            fontFamily: INTER, fontWeight: 400,
                            borderTop: `1px solid ${color.border}22`,
                            paddingTop: '16px',
                          }}
                        >
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <p style={{ textAlign: 'center', color: '#475569', fontSize: '1rem' }}>No FAQs available.</p>
        )}

        {/* CTA */}
        <div className="mt-16 text-center">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={scrollToContact}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-white"
            style={{
              fontFamily: INTER, fontSize: '14px', fontWeight: 700,
              background: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
              boxShadow: '0 8px 28px rgba(245,158,11,0.35)',
            }}
          >
            <MessageCircle className="w-5 h-5" />
            Let's Connect
          </motion.button>
        </div>
      </div>
    </section>
  );
};


/* ═══════════════════════════════════════════════════════════════════════════════
   DESIGN 5 — SPLIT PANEL
   Left panel: sticky question list / index. Right panel: answer display.
   Minimal, premium. Like Apple docs meets Stripe.
   Best for: enterprise, documentation-style sites.
═══════════════════════════════════════════════════════════════════════════════ */
export const FAQ_SplitPanel: React.FC = () => {
  const { faqs } = useData();
  const [activeIndex, setActiveIndex] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const visibleFaqs = faqs.filter(f => f.isVisible);

  const activeItem = visibleFaqs.find(f => f.id === activeIndex);

  return (
    <section
      ref={ref}
      className="py-24 bg-white dark:bg-ngt-dark overflow-hidden"
      style={{ fontFamily: INTER }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.22em', color: '#2563eb', textTransform: 'uppercase', marginBottom: '10px', fontFamily: INTER }}>
            FAQ
          </p>
          <h2
            className="text-slate-900 dark:text-white"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', fontWeight: 800, letterSpacing: '-0.03em' }}
          >
            Frequently Asked Questions
          </h2>
        </motion.div>

        {visibleFaqs.length > 0 ? (
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 items-start">

            {/* Left — question index */}
            <div className="space-y-1">
              {visibleFaqs.map((item, i) => {
                const isActive = activeIndex === item.id;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => setActiveIndex(isActive ? null : item.id)}
                    className="w-full flex items-center gap-4 px-4 py-4 text-left rounded-xl transition-all duration-300 focus:outline-none group"
                    style={{
                      background: isActive ? 'linear-gradient(135deg, rgba(37,99,235,0.08), rgba(37,99,235,0.04))' : 'transparent',
                      border: isActive ? '1px solid rgba(37,99,235,0.2)' : '1px solid transparent',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '12px', fontWeight: 700, fontFamily: INTER,
                        color: isActive ? '#2563eb' : '#94a3b8',
                        minWidth: 28, textAlign: 'right',
                      }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      style={{
                        fontSize: 'clamp(0.875rem, 1.2vw, 0.9375rem)',
                        fontWeight: isActive ? 600 : 400,
                        fontFamily: INTER,
                        color: isActive ? '#1d4ed8' : '#475569',
                        lineHeight: 1.4,
                      }}
                    >
                      {item.question}
                    </span>
                    {isActive && (
                      <ArrowRight className="w-4 h-4 ml-auto shrink-0 text-blue-500" />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Right — answer display */}
            <div className="lg:sticky lg:top-24">
              <AnimatePresence mode="wait">
                {activeItem ? (
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-2xl p-8"
                    style={{
                      background: 'linear-gradient(135deg, rgba(37,99,235,0.04) 0%, rgba(99,102,241,0.06) 100%)',
                      border: '1px solid rgba(37,99,235,0.12)',
                    }}
                  >
                    <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.18em', color: '#2563eb', textTransform: 'uppercase', marginBottom: '12px', fontFamily: INTER }}>
                      Answer
                    </p>
                    <h3
                      className="text-slate-900 dark:text-white mb-5"
                      style={{ fontSize: 'clamp(1.1rem, 2vw, 1.3rem)', fontWeight: 700, fontFamily: INTER, lineHeight: 1.3 }}
                    >
                      {activeItem.question}
                    </h3>
                    <p style={{ fontSize: 'clamp(0.9rem, 1.2vw, 1rem)', color: '#475569', lineHeight: 1.85, fontFamily: INTER, fontWeight: 400 }}>
                      {activeItem.answer}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="rounded-2xl p-8 flex flex-col items-center justify-center text-center min-h-[200px]"
                    style={{ border: '2px dashed rgba(203,213,225,0.5)' }}
                  >
                    <MessageCircle className="w-8 h-8 text-slate-300 mb-3" />
                    <p style={{ fontSize: '14px', color: '#94a3b8', fontFamily: INTER }}>
                      Select a question to see the answer
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* CTA below answer panel */}
              <div className="mt-6">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={scrollToContact}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-white"
                  style={{
                    fontFamily: INTER, fontSize: '14px', fontWeight: 600,
                    background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                    boxShadow: '0 8px 24px rgba(37,99,235,0.25)',
                  }}
                >
                  <MessageCircle className="w-4 h-4" />
                  Let's Connect
                </motion.button>
              </div>
            </div>
          </div>
        ) : (
          <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '1rem' }}>No FAQs available.</p>
        )}
      </div>
    </section>
  );
};


/* ═══════════════════════════════════════════════════════════════════════════════
   DESIGN 6 — MARQUEE / TICKER + ACCORDION
   Bold top ticker of FAQ topics. Below: clean white accordion.
   Kinetic, energetic, modern agency feel.
   Best for: creative agencies, bold brands.
═══════════════════════════════════════════════════════════════════════════════ */
export const FAQ_MarqueeTicker: React.FC = () => {
  const { faqs } = useData();
  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const visibleFaqs = faqs.filter(f => f.isVisible);

  return (
    <section
      ref={ref}
      className="bg-white dark:bg-ngt-dark overflow-hidden"
      style={{ fontFamily: INTER }}
    >
      <div className="py-5 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2
            className="text-slate-900 dark:text-white mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.05 }}
          >
            Still Have<br />
            <span style={{ color: '#2563eb' }}>Questions?</span>
          </h2>
          <p style={{ fontSize: 'clamp(0.9375rem, 1.5vw, 1.0625rem)', color: '#64748b', fontWeight: 400, fontFamily: INTER }}>
            Everything you need to know about how we work and deliver value.
          </p>
        </motion.div>

        {/* Accordion */}
        {visibleFaqs.length > 0 ? (
          <div className="space-y-0">
            {visibleFaqs.map((item, i) => {
              const isOpen = openIndex === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.06, duration: 0.5 }}
                  className="border-b border-slate-200 dark:border-slate-800"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : item.id)}
                    className="w-full flex justify-between items-center py-6 text-left focus:outline-none group"
                  >
                    <div className="flex items-center gap-5">
                      <motion.div
                        animate={{
                          background: isOpen ? '#2563eb' : 'transparent',
                          borderColor: isOpen ? '#2563eb' : '#cbd5e1',
                        }}
                        transition={{ duration: 0.3 }}
                        className="w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0"
                      >
                        <AnimatePresence mode="wait">
                          {isOpen ? (
                            <motion.div key="minus" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                              <Minus className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                            </motion.div>
                          ) : (
                            <motion.div key="plus" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                              <Plus className="w-3.5 h-3.5 text-slate-400" strokeWidth={3} />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                      <span
                        className={`
    transition-colors duration-300
    ${isOpen
                            ? 'text-ngt-blue dark:text-ngt-accent font-bold'
                            : 'text-slate-900 dark:text-white font-semibold'
                          }
    group-hover:text-ngt-blue dark:group-hover:text-ngt-accent
  `}
                        style={{
                          fontSize: 'clamp(0.9375rem, 1.8vw, 1.125rem)',
                          fontFamily: INTER,
                        }}
                      >
                        {item.question}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.38, ease: 'easeInOut' }}
                      >
                        <div
                          className="pl-[3.25rem] pb-6"
                          style={{
                            fontSize: 'clamp(0.875rem, 1.2vw, 0.9375rem)',
                            color: '#475569',
                            lineHeight: 1.85,
                            fontFamily: INTER,
                            fontWeight: 400,
                          }}
                        >
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '1rem' }}>No FAQs available.</p>
        )}

        {/* CTA */}
        <div className="mt-20 text-center">
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 20px 48px rgba(37,99,235,0.35)' }}
            whileTap={{ scale: 0.97 }}
            onClick={scrollToContact}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-white"
            style={{
              fontFamily: INTER, fontSize: '15px', fontWeight: 700,
              background: '#2563eb',
              boxShadow: '0 8px 24px rgba(37,99,235,0.3)',
            }}
          >
            <MessageCircle className="w-5 h-5" />
            Let's Connect
          </motion.button>
        </div>
      </div>
    </section>
  );
};


/* ═══════════════════════════════════════════════════════════════════════════════
   DEFAULT EXPORT — export all 6 for easy import
   Usage in your app:
     import { FAQ_NeonTerminal } from './FAQ';
     import { FAQ_FloatingCards } from './FAQ';
     import { FAQ_Editorial } from './FAQ';
     import { FAQ_GradientSpotlight } from './FAQ';
     import { FAQ_SplitPanel } from './FAQ';
     import { FAQ_MarqueeTicker } from './FAQ';
═══════════════════════════════════════════════════════════════════════════════ */
export default FAQ_MarqueeTicker;
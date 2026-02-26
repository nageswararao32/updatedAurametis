import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Zap,
  Bot,
} from 'lucide-react';
import { useData } from '../context/DataContext';

const IMG_AI_BANNER =
  './assets/HeroImg.jpg';


const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as any },
  },
};

// ─────────────────────────────────────────────────────────────────────────────
//  SHARED HELPERS
// ─────────────────────────────────────────────────────────────────────────────

/** Stat strip — 3 columns, used below CTA */
const StatRow: React.FC<{ borderClass?: string }> = ({
  borderClass = 'border-slate-200 dark:border-slate-800',
}) => (
  <div className={`mt-10 pt-8 border-t ${borderClass} grid grid-cols-3 gap-4`}>
    {[
      ['150+', 'Projects'],
      ['98%', 'Satisfaction'],
      ['5★', 'Rating'],
    ].map(([v, l]) => (
      <div key={l}>
        <div className="text-xl font-black text-slate-900 dark:text-white leading-none">
          {v}
        </div>
        <div className="text-[10px] tracking-widest uppercase text-slate-400 dark:text-slate-500 mt-1">
          {l}
        </div>
      </div>
    ))}
  </div>
);

/** CTA pair */
interface CTAProps {
  buildLabel: string;
  servicesLabel: string;
  /** 'solid'        → blue/orange button + bordered ghost  (light bg)   */
  /** 'solid-video'  → blue/orange button + solid-white ghost (video bg) */
  variant?: 'solid' | 'solid-video';
}
const CTAButtons: React.FC<CTAProps> = ({
  buildLabel,
  servicesLabel,
  variant = 'solid',
}) => (
  <div className="flex flex-col sm:flex-row gap-3">
    {/* Primary */}
    <button
      onClick={() =>
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
      }
      className="group px-7 py-3.5 rounded-xl bg-blue-600 dark:bg-orange-500
                 text-white font-bold text-sm
                 hover:bg-blue-700 dark:hover:bg-orange-600
                 hover:-translate-y-1
                 hover:shadow-xl hover:shadow-blue-500/30 dark:hover:shadow-orange-500/30
                 transition-all duration-300 flex items-center justify-center gap-2"
    >
      {buildLabel}
      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </button>

    {/* Secondary */}
    <button
      onClick={() =>
        document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
      }
      className={`px-7 py-3.5 rounded-xl font-bold text-sm
                  hover:-translate-y-1 transition-all duration-300
                  ${
                    variant === 'solid-video'
                      ? // On video bg: solid white in light, glass in dark
                        'bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 hover:border-blue-400 hover:text-blue-600 dark:bg-white/10 dark:border-white/20 dark:text-white dark:hover:bg-white/20'
                      : // Normal: ghost bordered
                        'border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-blue-500 dark:hover:border-orange-400 hover:text-blue-600 dark:hover:text-orange-400 bg-transparent'
                  }`}
    >
      {servicesLabel}
    </button>
  </div>
);

/** Deploy-speed floating badge */
const DeployBadge: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 1.3 }}
    className="flex items-center gap-3 bg-white dark:bg-slate-800 rounded-xl p-3.5
               shadow-xl border border-slate-100 dark:border-slate-700"
  >
    <div className="w-9 h-9 rounded-lg bg-green-100 dark:bg-green-900/30
                    flex items-center justify-center shrink-0">
      <Zap className="w-4 h-4 text-green-500" />
    </div>
    <div>
      <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-none mb-0.5">
        Deploy Speed
      </div>
      <div className="text-sm font-bold text-slate-900 dark:text-white leading-none">
        10x Faster
      </div>
    </div>
  </motion.div>
);

export const HeroD1A_V3: React.FC = () => {
  const { indexData } = useData();

  /*
    Font strategy:
    - fontFamily: '"Inter", sans-serif'  ← matches your @theme --font-sans
    - Sizes use clamp() for smooth fluid scaling across all device widths
    - fontWeight follows your global base: headings 700–900, body 300–400
  */

  const codeLines = [
    {
      d: 0.5,
      el: (
        <>
          <span className="text-slate-400 select-none">01 </span>
          <span className="text-purple-500 dark:text-purple-400">import</span>
          <span className="text-slate-800 dark:text-white">{' { '}</span>
          <span className="text-blue-600 dark:text-blue-300">AuraMetis</span>
          <span className="text-slate-800 dark:text-white">{' } '}</span>
          <span className="text-purple-500 dark:text-purple-400">from</span>
          <span className="text-orange-500 dark:text-orange-300"> 'aurametis'</span>
          <span className="text-slate-800 dark:text-white">;</span>
        </>
      ),
    },
    {
      d: 0.7,
      el: <span className="text-slate-400 select-none">02 </span>,
    },
    {
      d: 0.9,
      el: (
        <>
          <span className="text-slate-400 select-none">03 </span>
          <span className="text-purple-500 dark:text-purple-400">const</span>
          <span className="text-blue-600 dark:text-blue-300"> client</span>
          <span className="text-slate-800 dark:text-white"> = </span>
          <span className="text-yellow-600 dark:text-yellow-300">new</span>
          <span className="text-blue-600 dark:text-blue-300"> AuraMetis</span>
          <span className="text-slate-800 dark:text-white">{'({'}</span>
        </>
      ),
    },
    {
      d: 1.1,
      el: (
        <>
          <span className="text-slate-400 select-none">04 </span>
          <span className="text-slate-800 dark:text-white">{'  '}ai: </span>
          <span className="text-orange-500 dark:text-orange-300">'enabled'</span>
          <span className="text-slate-800 dark:text-white">,</span>
        </>
      ),
    },
    {
      d: 1.3,
      el: (
        <>
          <span className="text-slate-400 select-none">05 </span>
          <span className="text-slate-800 dark:text-white">{'  '}scale: </span>
          <span className="text-green-600 dark:text-green-400">Infinity</span>
          <span className="text-slate-800 dark:text-white">,</span>
        </>
      ),
    },
    {
      d: 1.5,
      el: (
        <>
          <span className="text-slate-400 select-none">06 </span>
          <span className="text-slate-800 dark:text-white">{'  '}security: </span>
          <span className="text-orange-500 dark:text-orange-300">'enterprise'</span>
        </>
      ),
    },
    {
      d: 1.7,
      el: (
        <>
          <span className="text-slate-400 select-none">07 </span>
          <span className="text-slate-800 dark:text-white">{'});'}</span>
        </>
      ),
    },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white dark:bg-[#040810]"
      style={{ fontFamily: '"Inter", sans-serif' }}
    >

      {/* ── Background image ─────────────────────────────────────────────── */}
      <div className="absolute inset-0">
        <img
          src={IMG_AI_BANNER}
          alt="AI Technology"
          className="w-full h-full object-cover object-center"
          loading="eager"
          decoding="async"
        />

        {/* Light mode overlays */}
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            background:
              'linear-gradient(to right, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.90) 35%, rgba(255,255,255,0.50) 60%, rgba(255,255,255,0.05) 100%)',
          }}
        />
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            background:
              'linear-gradient(to bottom, rgba(255,255,255,0.25) 0%, transparent 30%, transparent 70%, rgba(255,255,255,0.30) 100%)',
          }}
        />

        {/* Dark mode overlays */}
        <div
          className="absolute inset-0 hidden dark:block"
          style={{
            background:
              'linear-gradient(to right, rgba(4,8,16,0.98) 0%, rgba(4,8,16,0.88) 35%, rgba(4,8,16,0.50) 60%, rgba(4,8,16,0.05) 100%)',
          }}
        />
        <div
          className="absolute inset-0 hidden dark:block"
          style={{
            background:
              'linear-gradient(to bottom, rgba(4,8,16,0.35) 0%, transparent 30%, transparent 70%, rgba(4,8,16,0.55) 100%)',
          }}
        />
      </div>

      {/* ── Glow accents ─────────────────────────────────────────────────── */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full blur-[120px] pointer-events-none bg-blue-300/8 dark:bg-blue-400/18" />
      <div className="absolute right-1/4 top-1/3 w-[260px] h-[260px] rounded-full blur-[80px] pointer-events-none bg-orange-300/5 dark:bg-orange-500/12" />

      {/* ── Layout grid ──────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        {/* ── LEFT — text block ─────────────────────────────────────────── */}
        <motion.div variants={stagger} initial="hidden" animate="show">

          {/* Eyebrow pill */}
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full bg-white dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 shadow-sm"
          >
            <Bot className="w-3.5 h-3.5 text-blue-600 dark:text-orange-400 shrink-0" />
            <span
              className="text-slate-700 dark:text-slate-300 uppercase"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.18em',
              }}
            >
              {indexData.heroTagline}
            </span>
          </motion.div>

          {/*
            H1 Headline
            Mobile  (≥320px):  ~33.6px  (2.1rem)
            Tablet  (≥768px):  ~41.6px  (2.6rem)
            Desktop (≥1024px): ~52px    (3.25rem)
            Fluid via clamp:   min 2.1rem → max 3.25rem
          */}
          <motion.h1
            variants={fadeUp}
            className="text-slate-900 dark:text-white tracking-tight leading-[1.08] mb-5"
            style={{
              fontFamily: '"Inter", sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(2.1rem, 3.5vw + 1rem, 3.25rem)',
            }}
          >
            Build{' '}
            <span
              className="text-blue-600 dark:text-orange-400"
              style={{ fontStyle: 'italic' }}
            >
              Smarter.
            </span>
            <br />
            Scale{' '}
            <span
              className="text-blue-600 dark:text-orange-400"
              style={{ fontStyle: 'italic' }}
            >
              Faster.
            </span>
          </motion.h1>

          {/*
            Subtitle / body text
            Mobile:  15px
            Desktop: 16px
            Fluid:   clamp(0.9375rem, 0.5vw + 0.75rem, 1rem)
          */}
          <motion.p
            variants={fadeUp}
            className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg mb-8"
            style={{
              fontFamily: '"Inter", sans-serif',
              fontWeight: 300,
              fontSize: 'clamp(0.9375rem, 0.5vw + 0.75rem, 1rem)',
            }}
          >
            {indexData.heroSubtitle}
          </motion.p>

          <motion.div variants={fadeUp}>
            <CTAButtons
              buildLabel={indexData.btnBuild}
              servicesLabel={indexData.btnServices}
            />
          </motion.div>

          <motion.div variants={fadeUp}>
            <StatRow />
          </motion.div>
        </motion.div>

        {/* ── RIGHT — terminal card ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 44 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block relative"
        >
          {/* Card outer glow */}
          <div className="absolute -inset-3 bg-blue-500/6 dark:bg-blue-500/12 rounded-3xl blur-xl pointer-events-none" />

          {/* Terminal card */}
          <div className="relative bg-white/92 dark:bg-slate-900/92 backdrop-blur-xl rounded-2xl border border-slate-200 dark:border-slate-700/60 shadow-2xl overflow-hidden">

            {/* Title bar */}
            <div className="flex items-center gap-2 px-5 py-3 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span
                className="ml-3 text-slate-400"
                style={{
                  fontFamily: 'ui-monospace, "Cascadia Code", "Fira Code", monospace',
                  fontSize: '11px',
                  fontWeight: 400,
                }}
              >
                aurametis.config.ts
              </span>
            </div>

            {/* Code body */}
            <div
              className="p-6"
              style={{
                fontFamily: 'ui-monospace, "Cascadia Code", "Fira Code", monospace',
                fontSize: '13px',
                lineHeight: 1.8,
              }}
            >
              {codeLines.map(({ d, el }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: d }}
                >
                  {el}
                </motion.div>
              ))}

              {/* Blinking cursor line */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.9 }}
                className="flex items-center"
              >
                <span className="text-slate-400 select-none">08 </span>
                <span className="inline-block w-[7px] h-[18px] bg-orange-500 dark:bg-orange-400 ml-1 animate-pulse rounded-[1px]" />
              </motion.div>
            </div>
          </div>

          {/* Floating deploy badge */}
          <div className="absolute -bottom-5 -left-5">
            <DeployBadge />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export const Hero: React.FC = HeroD1A_V3;
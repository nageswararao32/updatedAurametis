import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  BarChart2, TrendingUp, Database, BrainCircuit,
  Target, AlertCircle, ArrowRight, Shield, Zap,
} from "lucide-react";

/* ─────────────────────────────────────────
   DESIGN 3 — v3
   • Stats section: dark bg, individual
     animated counter-style blocks, no dividers
   • Rich hover: glow rings, icon spins,
     background morphs, underline reveals
   • Staggered entrance animations
   • New hero image (server / data centre)
───────────────────────────────────────── */

/* ── Scroll-triggered fade-up ── */
const Pop = ({ children, delay = 0, dir = "up" }: any) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const map: any = { up: [0, 32], down: [0, -32], left: [32, 0], right: [-32, 0] };
  const [x, y] = map[dir] || [0, 32];
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, x, y }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
};

/* ── Stagger wrapper ── */
const Stagger = ({ children, delay = 0 }: any) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div ref={ref}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.1, delayChildren: delay } },
      }}>
      {children}
    </motion.div>
  );
};

const StaggerItem = ({ children }: any) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 24 },
      show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
    }}>
    {children}
  </motion.div>
);

/* ── Section label ── */
const SectionLabel = ({ children }: { children: string }) => (
  <div className="flex items-center gap-3 mb-3">
    <span className="block w-6 h-0.5 bg-orange-500" />
    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
      {children}
    </span>
  </div>
);

const WHY = [
  { icon: BrainCircuit, label: "Domain Expertise",   desc: "Cross-industry analytics knowledge fused with precise domain context for accurate, reliable results." },
  { icon: TrendingUp,   label: "Actionable Results", desc: "Every report drives a decision. We translate raw numbers into clear, executable strategy." },
  { icon: Database,     label: "Infinite Scale",     desc: "From startup datasets to petabyte enterprise warehouses — we scale with you, every step." },
  { icon: Shield,       label: "Trusted Stack",      desc: "AI, ML, and cloud-native platforms — battle-tested and production-ready at any volume." },
];

const PROCESS = [
  { n: "01", title: "Collect & Integrate",  body: "Unified ingestion from APIs, databases, event streams, and flat files." },
  { n: "02", title: "Clean & Process",      body: "Normalise, deduplicate, validate — pristine inputs for accurate outputs." },
  { n: "03", title: "Analyse & Model",      body: "Statistical models and live ML dashboards surface the real signal." },
  { n: "04", title: "Report & Act",         body: "Executive KPI dashboards and strategic recommendations, on-time." },
];

const OFFERINGS = [
  { icon: BarChart2,   title: "Real-time Dashboards",        body: "Live drill-down analytics — always know exactly where you stand." },
  { icon: TrendingUp,  title: "Predictive Forecasting",      body: "ML-driven trend analysis so you stay ahead of your market." },
  { icon: AlertCircle, title: "KPI Monitoring & Alerts",     body: "Automated triggers the moment a critical metric deviates." },
  { icon: Target,      title: "Custom Analytics Pipelines",  body: "Tailored models and pipelines built for your unique objectives." },
];

const STATS = [
  { stat: "25%", label: "Operational Cost Reduction",  icon: TrendingUp,  accent: "#2563eb" },
  { stat: "3×",  label: "Improved Marketing ROI",      icon: Zap,         accent: "#f97316" },
  { stat: "40%", label: "Faster Product Decisions",    icon: BarChart2,   accent: "#2563eb" },
];

/* ── Animated stat block ── */
const StatBlock = ({ stat, label, icon: Icon, accent, delay }: any) => {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6 }}
      className="relative rounded-2xl p-7 bg-slate-800/60 border border-slate-700/60 overflow-hidden cursor-default transition-shadow hover:shadow-2xl"
      style={{ boxShadow: hovered ? `0 0 40px ${accent}28` : undefined }}>

      {/* animated glow blob on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key="blob"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.35 }}
            className="absolute -top-6 -right-6 w-28 h-28 rounded-full blur-2xl pointer-events-none"
            style={{ background: `${accent}30` }}
          />
        )}
      </AnimatePresence>

      {/* icon top-right */}
      <motion.div
        animate={{ rotate: hovered ? 12 : 0, scale: hovered ? 1.15 : 1 }}
        transition={{ duration: 0.3 }}
        className="absolute top-5 right-5 w-8 h-8 rounded-lg flex items-center justify-center"
        style={{ background: `${accent}20` }}>
        <Icon size={16} style={{ color: accent }} />
      </motion.div>

      {/* stat number */}
      <motion.span
        animate={{ scale: hovered ? 1.06 : 1 }}
        transition={{ duration: 0.3 }}
        className="block text-5xl font-extrabold leading-none tracking-tight text-white mb-2">
        {stat}
      </motion.span>

      {/* animated underline */}
      <motion.div
        animate={{ width: hovered ? "100%" : "2rem" }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="h-0.5 mb-3 rounded-full"
        style={{ background: accent }} />

      <span className="text-sm text-slate-400">{label}</span>
    </motion.div>
  );
};

/* ── Why item ── */
const WhyItem = ({ icon: Icon, label, desc, delay }: any) => {
  const [hov, setHov] = useState(false);
  return (
    <StaggerItem>
      <motion.div
        onHoverStart={() => setHov(true)}
        onHoverEnd={() => setHov(false)}
        whileHover={{ x: 6 }}
        className="relative flex items-start gap-4 px-5 py-5 rounded-xl transition-all cursor-default overflow-hidden"
        style={{ background: hov ? "rgba(37,99,235,0.06)" : "transparent" }}>
        {/* sliding bg bar */}
        <motion.div
          animate={{ scaleX: hov ? 1 : 0 }}
          initial={{ scaleX: 0 }}
          style={{ transformOrigin: "left" }}
          transition={{ duration: 0.35 }}
          className="absolute left-0 top-0 bottom-0 w-0.5 bg-blue-600 rounded-r" />

        {/* icon with spin on hover */}
        <motion.div
          animate={{ rotate: hov ? 8 : 0, scale: hov ? 1.12 : 1 }}
          transition={{ duration: 0.3 }}
          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors"
          style={{ background: hov ? "rgba(37,99,235,0.18)" : "rgba(37,99,235,0.08)" }}>
          <Icon size={17} className="text-blue-600 dark:text-blue-400" />
        </motion.div>

        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{label}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
        </div>
      </motion.div>
    </StaggerItem>
  );
};

/* ── Offering item ── */
const OfferingItem = ({ icon: Icon, title, body, dir }: any) => {
  const [hov, setHov] = useState(false);
  return (
    <StaggerItem>
      <motion.div
        onHoverStart={() => setHov(true)}
        onHoverEnd={() => setHov(false)}
        whileHover={{ x: dir === "left" ? 6 : -6 }}
        className="flex gap-4 items-start px-4 py-5 rounded-xl transition-all cursor-default"
        style={{ background: hov ? "rgba(37,99,235,0.05)" : "transparent" }}>
        <motion.div
          animate={{ rotate: hov ? -8 : 0, scale: hov ? 1.14 : 1, background: hov ? "rgba(37,99,235,0.18)" : "rgba(37,99,235,0.08)" }}
          transition={{ duration: 0.3 }}
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
          <Icon size={18} className="text-blue-600 dark:text-blue-400" />
        </motion.div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
            <motion.div
              animate={{ x: hov ? 4 : 0, opacity: hov ? 1 : 0 }}
              transition={{ duration: 0.25 }}>
              <ArrowRight size={13} className="text-blue-600 dark:text-blue-400" />
            </motion.div>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{body}</p>
        </div>
      </motion.div>
    </StaggerItem>
  );
};

/* ── Process step ── */
const ProcessStep = ({ n, title, body, delay }: any) => {
  const [hov, setHov] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.68, delay, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      whileHover={{ y: -6 }}
      className="relative rounded-xl p-5 overflow-hidden transition-shadow cursor-default"
      style={{
        background: hov
          ? "rgba(37,99,235,0.06)"
          : "transparent",
        boxShadow: hov ? "0 8px 32px rgba(37,99,235,0.10)" : "none",
      }}>
      {/* number */}
      <span className="text-4xl font-black text-slate-200 dark:text-slate-800 select-none block mb-2 leading-none">
        {n}
      </span>
      {/* animated accent line */}
      <motion.div
        animate={{ width: hov ? "3rem" : "1.25rem" }}
        transition={{ duration: 0.35 }}
        className="h-0.5 bg-blue-600 mb-3 rounded-full" />
      <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{body}</p>
    </motion.div>
  );
};

/* ═══════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════ */
const DataAnalytics: React.FC = () => {
  const navigate = useNavigate();
  const goContact = () => navigate("/contact");

  return (
    <div className="bg-white dark:bg-[#040810] overflow-hidden font-['Inter',sans-serif]">

      {/* ════════════════════════════════════════
          HERO
      ════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* BG image */}
        <div className="absolute inset-0 z-0">
          <img
            src="./assets/Data1.jpg"
            alt="data analytics"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/96 to-white/30 dark:from-[#040810] dark:via-[#040810]/95 dark:to-[#040810]/40" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white dark:from-[#040810] to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 w-full py-20">
          <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-center">

            {/* LEFT copy */}
            <div className="max-w-lg">
              <motion.div
                initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15, duration: 0.55 }}
                className="flex items-center gap-3 mb-5">
                <span className="block w-6 h-0.5 bg-orange-500" />
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
                  Data Analytics & Insights
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="text-[2rem] sm:text-[2.6rem] lg:text-[3rem] font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white mb-5">
                Data Intelligence<br />
                <span className="text-blue-600 dark:text-blue-400">for Smarter</span>{" "}
                Decisions
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-sm sm:text-[0.95rem] text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
                Transform raw data into actionable insights. Predict trends, optimise
                operations, and make every decision backed by reliable analytics.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.52 }}
                className="flex flex-wrap gap-3">
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: "#1d4ed8", boxShadow: "0 8px 24px rgba(37,99,235,0.35)" }}
                  whileTap={{ scale: 0.97 }}
                  onClick={goContact}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-blue-600 text-white font-semibold text-sm tracking-wide transition-all shadow-md shadow-blue-600/25">
                  Get Started <ArrowRight size={14} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, borderColor: "#2563eb", color: "#2563eb", backgroundColor: "rgba(37,99,235,0.05)" }}
                  whileTap={{ scale: 0.97 }}
                  onClick={goContact}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-semibold text-sm tracking-wide transition-all">
                  Explore Analytics
                </motion.button>
              </motion.div>
            </div>

            {/* RIGHT stat pills */}
            <motion.div
              initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.75 }}
              className="hidden lg:flex flex-col gap-4">
              {STATS.map((s, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 6, boxShadow: `0 6px 24px ${s.accent}22` }}
                  className={`border-l-4 pl-5 py-3 pr-10 bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-r-xl transition-all cursor-default`}
                  style={{ borderColor: s.accent }}>
                  <span className="block text-3xl font-extrabold text-slate-900 dark:text-white leading-none tracking-tight">
                    {s.stat}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {s.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          WHY US
      ════════════════════════════════════════ */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid lg:grid-cols-[260px_1fr] gap-12 lg:gap-20 items-start">
            <Pop>
              <SectionLabel>Why Choose Us</SectionLabel>
              <h2 className="text-2xl sm:text-[1.75rem] font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight">
                Why We're the Right<br />Analytics Partner
              </h2>
            </Pop>
            <Stagger delay={0.1}>
              <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {WHY.map((w, i) => (
                  <WhyItem key={i} {...w} delay={i * 0.08} />
                ))}
              </div>
            </Stagger>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          PROCESS
      ════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900/40"
          style={{ clipPath: "polygon(0 6%, 100% 0%, 100% 94%, 0% 100%)" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 py-10">
          <Pop>
            <SectionLabel>Our Process</SectionLabel>
            <h2 className="text-2xl sm:text-[1.75rem] font-extrabold text-slate-900 dark:text-white mb-12 tracking-tight">
              How We Turn Data Into Decisions
            </h2>
          </Pop>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map((p, i) => (
              <ProcessStep key={i} {...p} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          OFFERINGS
      ════════════════════════════════════════ */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16">
          <Pop>
            <SectionLabel>What We Deliver</SectionLabel>
            <h2 className="text-2xl sm:text-[1.75rem] font-extrabold text-slate-900 dark:text-white mb-12 tracking-tight">
              Our Core Offerings
            </h2>
          </Pop>
          <Stagger delay={0.05}>
            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-2">
              {OFFERINGS.map((o, i) => (
                <OfferingItem key={i} {...o} dir={i % 2 === 0 ? "left" : "right"} />
              ))}
            </div>
          </Stagger>
        </div>
      </section>

      {/* ════════════════════════════════════════
          STATS — dark section, no dividers
      ════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 bg-[#08101e] relative overflow-hidden">
        {/* subtle grid texture */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.8) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.8) 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }} />
        {/* radial glow centre */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(37,99,235,0.12) 0%, transparent 70%)" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-16">
          <Pop>
            <SectionLabel>Proven Impact</SectionLabel>
            <h2 className="text-2xl sm:text-[1.75rem] font-extrabold text-white mb-3 tracking-tight">
              Data That Drives Business Growth
            </h2>
            <p className="text-slate-400 text-sm mb-14 max-w-md">
              Real outcomes from real client implementations — here's what we've helped achieve.
            </p>
          </Pop>
          <div className="grid sm:grid-cols-3 gap-6">
            {STATS.map((s, i) => (
              <StatBlock key={i} {...s} delay={i * 0.12} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          COMING SOON
      ════════════════════════════════════════ */}
      <section className="py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Pop>
            <SectionLabel>Coming Soon</SectionLabel>
            <motion.span
              whileHover={{ scale: 1.03, backgroundColor: "rgba(249,115,22,0.15)" }}
              className="inline-block px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-[11px] font-bold tracking-[0.18em] uppercase mb-4 cursor-default transition-all">
              Service Launch Upcoming
            </motion.span>
            <h2 className="text-2xl sm:text-[1.75rem] font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight">
              We're Launching<br />Something Powerful
            </h2>
          </Pop>
          <Pop delay={0.15}>
            <p className="text-sm sm:text-[0.95rem] text-slate-500 dark:text-slate-400 leading-relaxed mb-7">
              Our full Data Analytics service is being prepared for launch. We're already
              working with early partners — reach out now and get ahead of the curve.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#1d4ed8", boxShadow: "0 8px 28px rgba(37,99,235,0.32)" }}
              whileTap={{ scale: 0.97 }}
              onClick={goContact}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-blue-600 text-white font-semibold text-sm tracking-wide transition-all shadow-md shadow-blue-600/20">
              Contact Us <ArrowRight size={14} />
            </motion.button>
          </Pop>
        </div>
      </section>
    </div>
  );
};

export default DataAnalytics;
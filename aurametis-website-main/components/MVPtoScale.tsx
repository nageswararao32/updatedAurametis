import React, { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";



const phases = [
  {
    num: "01", short: "Validate", tag: "Foundation",
    title: "Idea Validation & Strategy",
    desc: "We research, analyse, and define your path before a single line of code is written.",
    items: ["Market research & competitor analysis", "Defining KPIs, metrics, and success criteria", "Technology stack recommendation"],
    color: "blue",
  },
  {
    num: "02", short: "Build", tag: "Execution",
    title: "MVP Development",
    desc: "Rapid, cross-platform build with AI baked in from day one — not bolted on later.",
    items: ["Rapid prototyping & user testing", "Cross-platform web & mobile implementation", "AI integration for smarter features"],
    color: "orange",
  },
  {
    num: "03", short: "Grow", tag: "Expansion",
    title: "Growth & Scaling",
    desc: "Data-driven iteration backed by cloud-native infrastructure that scales without limits.",
    items: ["Data-driven optimizations & analytics dashboards", "Advanced cloud architecture with CI/CD pipelines", "Performance tuning & security audits"],
    color: "blue",
  },
  {
    num: "04", short: "Launch", tag: "Production",
    title: "Enterprise-Ready Launch",
    desc: "Zero-downtime deployment built for enterprise SLAs and global distribution.",
    items: ["Production deployment with high availability", "Continuous monitoring & proactive support", "Expansion to new markets and feature sets"],
    color: "orange",
  },
  {
    num: "05", short: "Evolve", tag: "Intelligence",
    title: "AI-First Evolution",
    desc: "Intelligent automation and personalisation engines that compound in value over time.",
    items: ["Predictive AI models for user engagement", "Automation of repetitive workflows", "Smart personalisation & recommendation engines"],
    color: "blue",
  },
];

const whyItems = [
  {
    num: "01",
    icon: "⚡",
    title: "Corporate Seriousness, Startup Boldness",
    body: "We combine corporate-grade processes with startup agility — speed without compromising reliability. Enterprise-level expertise guarantees robust, secure software.",
    stat: "2×", statLabel: "Faster Delivery",
  },
  {
    num: "02",
    icon: "◉",
    title: "AI-Driven Innovation",
    body: "Intelligent automation and predictive analytics embedded into your product's core — smarter, faster, more personalised experiences from day one.",
    stat: "AI", statLabel: "First Architecture",
  },
  {
    num: "03",
    icon: "◈",
    title: "End-to-End Product Engineering",
    body: "Idea → Prototype → MVP → Full-Scale. Clear milestones, measurable outcomes, zero ambiguity at every phase of the journey.",
    stat: "5", statLabel: "Phase Journey",
  },
  {
    num: "04",
    icon: "◎",
    title: "Glassmorphism & Modern Design",
    body: "Premium, futuristic UI with glassmorphism effects, interactive timelines, and intuitive dashboards — all tailored to your brand.",
    stat: "100%", statLabel: "Brand Aligned",
  },
  {
    num: "05",
    icon: "⬢",
    title: "Global-Ready Architecture",
    body: "Cloud-native, multi-region deployments with auto-scaling and high availability — your product works anywhere with zero downtime.",
    stat: "99.9%", statLabel: "Uptime SLA",
  },
  {
    num: "06",
    icon: "★",
    title: "Award-Winning Methodology",
    body: "Proven SaaS best practices combined with cutting-edge tools ensure your product is market-ready, investor-ready, and built to last.",
    stat: "20+", statLabel: "Products Live",
  },
];

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>
      {children}
    </motion.div>
  );
}

const MVPtoScale: React.FC = () => {
  const [activePhase, setActivePhase] = useState(0);
  const [hoveredWhy, setHoveredWhy] = useState<number | null>(null);
const navigate = useNavigate();
  return (
    <div className="pt-10 pb-20 bg-white dark:bg-ngt-dark min-h-screen overflow-x-hidden">

      <section className="relative px-5 sm:px-10 lg:px-20 py-20 border-b border-slate-200 dark:border-slate-800">
        <div className="relative max-w-7xl mx-auto">

          {/* Eyebrow */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
            className="flex items-center gap-3 mb-12">
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-blue-600 dark:text-orange-400">AuraMetis</span>
            <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
            <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400 dark:text-slate-600">Product Engineering Studio</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12 lg:gap-20 items-end">

            {/* Headline */}
            <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}>
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.05] text-slate-900 dark:text-white">
                From{" "}
                <span className="text-blue-600 dark:text-orange-400">MVP</span>
                {" "}to<br />
                Market&#8209;Leading<br />
                <span className="text-3xl sm:text-4xl text-slate-400 dark:text-slate-500 font-black">
                  Product — We Scale<br className="hidden sm:block" /> Your Vision
                </span>
              </h1>
            </motion.div>

            {/* Right panel */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }} className="flex flex-col gap-5">
              <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                Engineering scalable web, mobile, and AI-driven solutions that grow with your business.
              </p>
              {/* CTA buttons — rounded-sm = sharp */}
              <div className="flex flex-wrap gap-3">
                <button  onClick={() => navigate("/contact")} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm text-sm font-bold tracking-wide bg-blue-600 hover:bg-blue-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white transition-all duration-200 shadow-lg shadow-blue-600/25 dark:shadow-orange-500/25 hover:shadow-xl hover:-translate-y-0.5">
                  Get Started Today <span className="text-xs">→</span>
                </button>
                <button onClick={() => {
          const section = document.getElementById("newRoadMap");
          section?.scrollIntoView({ behavior: "smooth" });
        }}
 className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm text-sm font-bold tracking-wide border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-blue-600 dark:hover:border-orange-400 hover:text-blue-600 dark:hover:text-orange-400 transition-all duration-200">
                  See Our Roadmap
                </button>
              </div>
            </motion.div>
          </div>

          {/* Stats + supporting text */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36 }}
            className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center">
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl">
              We partner with startups, enterprises, and ambitious founders to take their minimum viable product to a full-scale, revenue-generating platform. From idea validation to global deployment, we engineer products that perform, scale, and innovate.
            </p>
            <div className="flex gap-8">
              {[["20+", "Products"], ["∞", "Scale"], ["0", "Downtime"]].map(([n, l]) => (
                <div key={l} className="text-center">
                  <p className="text-2xl font-black tracking-tight text-blue-600 dark:text-orange-400">{n}</p>
                  <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-slate-400 dark:text-slate-600 mt-0.5">{l}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────
          TICKER
      ────────────────────────────────────────────────────────────────── */}
      <div className="border-b border-slate-200 dark:border-slate-800 py-3 bg-slate-50 dark:bg-slate-900/50 overflow-hidden">
        <motion.div className="flex gap-10 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }} transition={{ duration: 22, ease: "linear", repeat: Infinity }}>
          {Array(8).fill(["Idea Validation", "MVP Development", "AI Integration", "Cloud Architecture", "Global Deployment", "Enterprise SaaS", "AI-First Evolution"]).flat().map((t, i) => (
            <span key={i} className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 dark:text-slate-600 flex items-center gap-3 flex-shrink-0">
              <span className="text-blue-500 dark:text-orange-500">◆</span> {t}
            </span>
          ))}
        </motion.div>
      </div>

      <section className="px-5 sm:px-10 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto">

          <FadeUp className="mb-14">
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-blue-600 dark:text-orange-400 block mb-2">Why Choose AuraMetis</span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              Built Different.{" "}
              <span className="text-blue-600 dark:text-orange-400">Engineered to Lead.</span>
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 lg:gap-12">

            {/* Feature rows */}
            <div className="flex flex-col gap-0 divide-y divide-slate-100 dark:divide-slate-800">
              {whyItems.map((item, i) => (
                <FadeUp key={i} delay={i * 0.06}>
                  <div
                    className="group relative flex items-start gap-5 py-6 px-5 cursor-default transition-all duration-300 hover:bg-blue-50/60 dark:hover:bg-orange-900/10 rounded-lg"
                    onMouseEnter={() => setHoveredWhy(i)}
                    onMouseLeave={() => setHoveredWhy(null)}
                  >
                    {/* Left accent bar */}
                    <motion.div
                      className="absolute left-0 top-4 bottom-4 w-0.5 rounded-full bg-blue-600 dark:bg-orange-400"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: hoveredWhy === i ? 1 : 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ originY: 0 }}
                    />

                    {/* Icon circle */}
                    <div className={`flex-shrink-0 w-10 h-10 rounded-sm flex items-center justify-center text-base font-black transition-all duration-300 ${hoveredWhy === i ? "bg-blue-600 dark:bg-orange-500 text-white" : "bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-orange-400"}`}>
                      {item.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{item.title}</h3>
                        <div className="flex-shrink-0 text-right hidden sm:block">
                          <p className="text-lg font-black tracking-tight text-blue-600 dark:text-orange-400 leading-none">{item.stat}</p>
                          <p className="text-[10px] font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-600">{item.statLabel}</p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>

            {/* Right sticky panel */}
            <FadeUp delay={0.2} className="hidden lg:block">
              <div className="sticky top-28 rounded-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                {/* Header */}
                <div className="bg-blue-600 dark:bg-orange-500 px-6 py-5">
                  <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-100 dark:text-orange-100 mb-1">At a Glance</p>
                  <p className="text-lg font-black text-white leading-snug">Why 20+ companies chose AuraMetis</p>
                </div>
                {/* Stats grid */}
                <div className="grid grid-cols-2 divide-x divide-y divide-slate-100 dark:divide-slate-700 bg-white dark:bg-slate-800/50">
                  {[["20+", "Products", "Launched"], ["99.9%", "Uptime", "SLA"], ["2×", "Faster", "Delivery"], ["AI", "First", "Architecture"]].map(([n, l1, l2], i) => (
                    <div key={i} className="p-5 text-center">
                      <p className="text-xl font-black tracking-tight text-blue-600 dark:text-orange-400">{n}</p>
                      <p className="text-[10px] font-bold tracking-wide uppercase text-slate-500 dark:text-slate-400 mt-0.5 leading-tight">{l1}<br />{l2}</p>
                    </div>
                  ))}
                </div>
                {/* CTA */}
                <div className="p-5 bg-slate-50 dark:bg-slate-800/30">
                  <button className="w-full py-2.5 rounded-sm text-sm font-bold tracking-wide bg-blue-600 hover:bg-blue-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white transition-all duration-200 shadow-md shadow-blue-600/20 dark:shadow-orange-500/20">
                    Talk to Our Team →
                  </button>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <section id="newRoadMap" className="px-5 sm:px-10 lg:px-20 py-24 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto">

          <FadeUp className="mb-14">
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-blue-600 dark:text-orange-400 block mb-2">Our Unique Process</span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              The <span className="text-blue-600 dark:text-orange-400">Roadmap</span> to Scale
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-0 lg:gap-8">

            {/* ── LEFT: Vertical phase stepper ── */}
            <FadeUp delay={0.1} className="flex lg:flex-col gap-2 lg:gap-0 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 mb-8 lg:mb-0">
              {phases.map((p, i) => (
                <div key={i} className="flex lg:flex-row items-center lg:items-start gap-0 lg:gap-4 flex-shrink-0 lg:flex-shrink">

                  {/* Node + connector */}
                  <div className="flex flex-col lg:flex-col items-center">
                    <button
                      onClick={() => setActivePhase(i)}
                      className={`relative z-10 flex-shrink-0 w-11 h-11 rounded-sm flex items-center justify-center text-xs font-black transition-all duration-300 ${
                        i === activePhase
                          ? "bg-blue-600 dark:bg-orange-500 text-white shadow-lg shadow-blue-600/40 dark:shadow-orange-500/40 scale-105"
                          : i < activePhase
                          ? "bg-blue-100 dark:bg-orange-900/30 text-blue-600 dark:text-orange-400 border border-blue-200 dark:border-orange-700"
                          : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-600 hover:border-blue-400 dark:hover:border-orange-500 hover:text-blue-600 dark:hover:text-orange-400"
                      }`}
                    >
                      {i < activePhase ? "✓" : p.num}
                    </button>
                    {/* Connector — only between nodes */}
                    {i < phases.length - 1 && (
                      <div className="hidden lg:block w-0.5 h-8 mt-0 relative overflow-hidden">
                        <div className="absolute inset-0 bg-slate-200 dark:bg-slate-700" />
                        {i < activePhase && (
                          <motion.div className="absolute inset-0 bg-blue-500 dark:bg-orange-500"
                            initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
                            transition={{ duration: 0.4 }} style={{ originY: 0 }} />
                        )}
                      </div>
                    )}
                  </div>

                  {/* Phase label — desktop */}
                  <div className="hidden lg:flex flex-col justify-center pt-2 pl-1 cursor-pointer" onClick={() => setActivePhase(i)}>
                    <p className={`text-xs font-bold transition-colors duration-200 ${i === activePhase ? "text-blue-600 dark:text-orange-400" : "text-slate-400 dark:text-slate-600"}`}>{p.short}</p>
                    <p className={`text-[10px] font-semibold tracking-wider uppercase transition-colors duration-200 ${i === activePhase ? "text-slate-700 dark:text-slate-300" : "text-slate-300 dark:text-slate-700"}`}>{p.tag}</p>
                  </div>
                </div>
              ))}
            </FadeUp>

            {/* ── RIGHT: Content panel ── */}
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhase}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-sm overflow-hidden"
                >
                  {/* Card header */}
                  <div className="flex items-start justify-between gap-4 px-7 py-6 border-b border-slate-100 dark:border-slate-700">
                    <div>
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-600 dark:text-orange-400 block mb-1">{phases[activePhase].tag}</span>
                      <h3 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">{phases[activePhase].title}</h3>
                    </div>
                    <span className="flex-shrink-0 text-4xl font-black text-slate-100 dark:text-slate-700 leading-none mt-1 select-none">{phases[activePhase].num}</span>
                  </div>

                  {/* Description */}
                  <div className="px-7 py-5 border-b border-slate-100 dark:border-slate-700">
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{phases[activePhase].desc}</p>
                  </div>

                  {/* Items */}
                  <div className="px-7 py-6">
                    <ul className="space-y-3">
                      {phases[activePhase].items.map((item, j) => (
                        <motion.li key={j}
                          initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: j * 0.09, duration: 0.3 }}
                          className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                          <span className="flex-shrink-0 mt-0.5 w-4 h-4 rounded-sm bg-blue-100 dark:bg-orange-900/40 text-blue-600 dark:text-orange-400 text-[9px] font-black flex items-center justify-center">→</span>
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Progress bar + nav */}
                  <div className="px-7 pb-6 flex items-center justify-between gap-4">
                    <div className="flex-1 h-1 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <motion.div className="h-full bg-blue-600 dark:bg-orange-500 rounded-full"
                        animate={{ width: `${((activePhase + 1) / phases.length) * 100}%` }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-600 tracking-wider flex-shrink-0">
                      {activePhase + 1} / {phases.length}
                    </span>
                    <div className="flex gap-2 flex-shrink-0">
                      <button onClick={() => setActivePhase(Math.max(0, activePhase - 1))} disabled={activePhase === 0}
                        className="w-8 h-8 rounded-sm border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-blue-500 dark:hover:border-orange-500 hover:text-blue-600 dark:hover:text-orange-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm font-bold flex items-center justify-center">
                        ←
                      </button>
                      <button onClick={() => setActivePhase(Math.min(phases.length - 1, activePhase + 1))} disabled={activePhase === phases.length - 1}
                        className="w-8 h-8 rounded-sm border border-transparent bg-blue-600 dark:bg-orange-500 text-white hover:bg-blue-700 dark:hover:bg-orange-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm font-bold flex items-center justify-center shadow-md shadow-blue-600/25 dark:shadow-orange-500/25">
                        →
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Mobile phase pills */}
              <div className="flex gap-2 flex-wrap mt-4 lg:hidden">
                {phases.map((p, i) => (
                  <button key={i} onClick={() => setActivePhase(i)}
                    className={`px-3 py-1.5 rounded-sm text-xs font-bold tracking-wide transition-all duration-200 ${i === activePhase ? "bg-blue-600 dark:bg-orange-500 text-white" : "border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-blue-400 dark:hover:border-orange-400"}`}>
                    {p.short}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────
          CLIENT BENEFITS — 5-column feature grid
      ────────────────────────────────────────────────────────────────── */}
      <section className="px-5 sm:px-10 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto">
          <FadeUp className="mb-14">
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-blue-600 dark:text-orange-400 block mb-2">Client Benefits</span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              What You <span className="text-blue-600 dark:text-orange-400">Gain</span>
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 rounded-sm border border-slate-200 dark:border-slate-700 overflow-hidden divide-x-0 sm:divide-x divide-y sm:divide-y-0 divide-slate-100 dark:divide-slate-800">
            {[
              ["⚡", "Faster Time-to-Market", "Launch your MVP in weeks, not months.", "Weeks"],
              ["↓", "Reduced Costs & Risks", "Agile, data-driven development minimises errors.", "Lean"],
              ["◉", "AI-Enhanced Product", "Leverage AI without learning curves.", "Built-in AI"],
              ["∞", "Scalable & Secure", "Handles millions of users and global traffic.", "Global"],
              ["★", "Investor-Ready", "A polished roadmap that impresses stakeholders.", "Funded"],
            ].map(([icon, title, body, badge], i) => (
              <FadeUp key={i} delay={i * 0.05}>
                <div className="flex flex-col p-6 h-full group hover:bg-blue-50 dark:hover:bg-orange-900/10 transition-colors duration-200">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-xl text-blue-600 dark:text-orange-400 font-black">{icon}</span>
                    <span className="text-[9px] font-bold tracking-widest uppercase text-slate-300 dark:text-slate-700 group-hover:text-blue-400 dark:group-hover:text-orange-600 transition-colors">{badge}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2 leading-snug">{title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{body}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────
          TRUST STRIP
      ────────────────────────────────────────────────────────────────── */}
      <section className="px-5 sm:px-10 lg:px-20 py-10 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          {[
            "Trusted by startups & enterprises across India and globally.",
            "20+ products launched with measurable, documented growth.",
            "Award-winning SaaS development methodology.",
          ].map((t, i) => (
            <div key={i} className="flex items-start gap-3 max-w-xs">
              <span className="text-blue-500 dark:text-orange-500 flex-shrink-0 font-black text-sm">✦</span>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────
          CTA
      ────────────────────────────────────────────────────────────────── */}
      <section className="px-5 sm:px-10 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto">
          <FadeUp>
            <div className="rounded-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto]">

                {/* Left content */}
                <div className="relative p-10 sm:p-14 overflow-hidden">
                  {/* BG accent */}
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-600 via-blue-400 to-blue-600 dark:from-orange-500 dark:via-orange-400 dark:to-orange-500" />
                  <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-blue-600/5 dark:bg-orange-500/5" />
                  <div className="pl-6">
                    <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-blue-600 dark:text-orange-400 block mb-3">Ready to Build?</span>
                    <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white leading-tight mb-4">
                      Let's Transform Your Idea<br />
                      Into a{" "}
                      <span className="text-blue-600 dark:text-orange-400">Market-Leading Product.</span>
                    </h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-lg">
                      Our team is ready to guide you from concept to launch — building scalable, AI-powered products that lead your market.
                    </p>
                  </div>
                </div>

                {/* Right CTA buttons */}
                <div className="flex flex-col justify-center gap-3 p-10 sm:p-12 bg-slate-50 dark:bg-slate-800/40 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-700 min-w-[240px]">
                  <button  onClick={() => navigate("/contact")} className="w-full px-6 py-3 rounded-sm text-sm font-bold tracking-wide bg-blue-600 hover:bg-blue-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white transition-all duration-200 shadow-lg shadow-blue-600/25 dark:shadow-orange-500/25 hover:-translate-y-0.5">
                    Book a Free Consultation →
                  </button>
                  <button  onClick={() => navigate("/contact")} className="w-full px-6 py-3 rounded-sm text-sm font-bold tracking-wide border border-blue-600 dark:border-orange-500 text-blue-600 dark:text-orange-400 hover:bg-blue-600 dark:hover:bg-orange-500 hover:text-white transition-all duration-200">
                    Request MVP Roadmap
                  </button>
                  <button  onClick={() => navigate("/contact")} className="w-full px-6 py-3 rounded-sm text-sm font-bold tracking-wide border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-blue-500 dark:hover:border-orange-500 hover:text-blue-600 dark:hover:text-orange-400 transition-all duration-200">
                    See Live Case Studies
                  </button>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

    </div>
  );
};

export default MVPtoScale;
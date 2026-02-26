import React, { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Project } from '../types';
import { useData } from '../context/DataContext';

const WebDevp: React.FC = () => {
  const { projects } = useData();
  const webProjects = projects.filter((p: Project) => p.category === 'Web App' && p.isVisible);
  const [activeStep, setActiveStep] = useState(0);
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => { setHeroLoaded(true); }, []);

  const R = ({ children, delay = 0, dir = "up", className = "" }: {
    children: React.ReactNode; delay?: number; dir?: "up" | "left" | "right"; className?: string;
  }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });
    const init = dir === "left" ? { opacity: 0, x: -28 } : dir === "right" ? { opacity: 0, x: 28 } : { opacity: 0, y: 22 };
    return (
      <motion.div ref={ref} className={className}
        initial={init}
        animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </motion.div>
    );
  };

  const words = ["Custom.", "Scalable.", "Performant.", "Yours."];

  const featureBlocks = [
    {
      label: "What we build",
      title: "Custom web applications, engineered to scale",
      body: "We don't use templates or page builders. Every application AuraMetis builds is architected from the ground up, specifically designed around your users, your business model, and your growth trajectory.",
      points: ["Bespoke architecture, not adapted templates", "Full-stack ownership from frontend to database", "Scalable codebase engineered for production from day one"],
      img: "./assets/Web1.jfif",
      imgLeft: false,
    },
    {
      label: "Performance",
      title: "Speed that converts visitors into customers",
      body: "A 1-second delay in page load reduces conversions by 7%. We engineer for 95+ Lighthouse scores and sub-2s page loads as hard requirements. Performance is an architectural concern baked into every decision.",
      points: ["95+ Lighthouse scores across all Core Web Vitals", "Sub-2s first contentful paint on every page", "CDN-first delivery with intelligent caching layers"],
      img: "./assets/Web2.jfif",
      imgLeft: true,
    },
    {
      label: "Integrations",
      title: "Your web app, connected to everything",
      body: "Your business runs on dozens of tools. We build the integration layer that ties everything together cleanly — versioned APIs, documented endpoints, and connection points that don't break when third parties update.",
      points: ["REST & GraphQL APIs built to published standards", "Stripe, HubSpot, Salesforce, and custom ERPs", "Webhook infrastructure for real-time event handling"],
      img: "./assets/Web3.jfif",
      imgLeft: false,
    },
  ];

  const process = [
    {
      n: "01",
      name: "Discovery",
      time: "Weeks 1–2",
      emoji: "🔍",
      tagline: "Understand before we build",
      body: "We run stakeholder workshops, interview your target users, audit your existing tech stack, and benchmark competitors. The output is a shared 'source of truth' document — business goals, user needs, technical constraints — that every sprint references.",
      deliverables: ["Requirements document", "User journey maps", "Technical feasibility report", "Project roadmap & milestones"],
    },
    {
      n: "02",
      name: "Design & Prototype",
      time: "Weeks 2–4",
      emoji: "🎨",
      tagline: "See it before we code it",
      body: "We build a full design system (tokens, components, patterns), create high-fidelity mockups for every key screen, and assemble a clickable prototype. Real users test it. You approve it. Only then does production engineering begin.",
      deliverables: ["Design system & component library", "High-fidelity mockups", "Clickable user-tested prototype", "Stakeholder sign-off session"],
    },
    {
      n: "03",
      name: "Engineering Sprints",
      time: "Weeks 4–12",
      emoji: "⚙️",
      tagline: "Ship working software every 2 weeks",
      body: "Two-week agile sprints with live staging deployments after each one. You test real, working features — not presentations. Daily async updates keep you informed; weekly video reviews keep you in control. CI/CD pipelines run automatically on every commit.",
      deliverables: ["Live staging environment from sprint 1", "Weekly demo videos & update reports", "CI/CD pipeline with automated tests", "Code review documentation"],
    },
    {
      n: "04",
      name: "QA & Security",
      time: "Weeks 11–13",
      emoji: "🛡️",
      tagline: "Battle-tested before it goes live",
      body: "End-to-end automated test suites. Manual cross-browser and device QA. Lighthouse performance audits on every page. A formal security penetration test by certified professionals. WCAG 2.1 AA accessibility review. We don't call it done until all of this passes.",
      deliverables: ["Automated E2E test suite", "Cross-browser QA report", "Security penetration test certificate", "WCAG 2.1 AA accessibility audit"],
    },
    {
      n: "05",
      name: "Launch & Handover",
      time: "Weeks 13–14 + 30d",
      emoji: "🚀",
      tagline: "Go live with total confidence",
      body: "Blue-green zero-downtime deployment. Live monitoring and alerting from the first second. SEO technical setup, analytics instrumentation, and full handover documentation including architecture diagrams, runbooks, and onboarding guides for your team.",
      deliverables: ["Zero-downtime production deployment", "Monitoring & alerting dashboards", "Full technical documentation & runbooks", "30-day post-launch engineering support"],
    },
  ];

  const whyStats = [
    { v: "40+", l: "Products shipped" },
    { v: "98%", l: "Client retention" },
    { v: "14d", l: "To first prototype" },
    { v: "5+", l: "Yrs per engineer" },
  ];

  const whyPoints = [
    { title: "Senior engineers, always", body: "Every developer has 5+ years of production experience. We don't bait-and-switch to juniors post-kickoff." },
    { title: "You own everything", body: "Full IP and source code transfer on final payment. Zero vendor lock-in, zero ongoing licence fees." },
    { title: "Fixed-price contracts", body: "We scope carefully so we can price confidently. Change orders are transparent and client-approved." },
    { title: "Daily transparency", body: "Written updates daily, video reviews weekly. A live tracker so you always know where things stand." },
  ];

  return (
    <div className="pt-24 pb-20 animate-in fade-in duration-500 bg-white dark:bg-ngt-dark min-h-screen">

      {/* ════════════════════════════════════════
          HERO — CINEMATIC SPLIT
          Left: staggered word reveal + copy + CTAs
          Right: layered visual stack with glow + floating metrics
      ════════════════════════════════════════ */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">

        {/* Subtle BG glow blob — adapts via opacity in light/dark */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-ngt-blue/8 dark:bg-ngt-blue/12 blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-ngt-blue/5 dark:bg-ngt-blue/8 blur-3xl" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 lg:px-10 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* ── LEFT: Text content ── */}
            <div>
              {/* Service label */}
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={heroLoaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center gap-2 mb-8"
              >
                <div className="w-2 h-2 rounded-full bg-ngt-blue animate-pulse" />
                <span className="text-ngt-blue text-xs font-bold tracking-widest uppercase">
                  AuraMetis · Web Development
                </span>
              </motion.div>

              {/* Animated word stack */}
              <div className="mb-2">
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={heroLoaded ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-slate-400 dark:text-slate-500 text-sm font-semibold uppercase tracking-widest mb-3"
                >
                  We build web apps that are
                </motion.p>
                <div className="flex flex-col gap-1 mb-4">
                  {words.map((word, i) => (
                    <motion.div
                      key={word}
                      initial={{ opacity: 0, x: -40 }}
                      animate={heroLoaded ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.55, delay: 0.3 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-center gap-3"
                    >
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={heroLoaded ? { scaleX: 1 } : {}}
                        transition={{ duration: 0.4, delay: 0.45 + i * 0.12 }}
                        style={{ originX: 0 }}
                        className={`h-0.5 rounded-full ${i === words.length - 1 ? "w-8 bg-ngt-blue" : "w-4 bg-slate-200 dark:bg-slate-700"}`}
                      />
                      <span className={`font-black leading-tight ${
                        i === words.length - 1
                          ? "text-ngt-blue text-3xl lg:text-4xl xl:text-5xl"
                          : "text-slate-800 dark:text-white text-3xl lg:text-4xl xl:text-5xl"
                      }`}>
                        {word}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={heroLoaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.75 }}
                className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-8 max-w-md"
              >
                AuraMetis engineers high-performance web products for businesses that refuse to settle. Senior engineers, fixed-price contracts, obsessive attention to your results.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={heroLoaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.9 }}
                className="flex gap-3 flex-wrap"
              >
                <motion.a
                  href="/contact"
                  whileHover={{ scale: 1.04, opacity: 0.9 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-ngt-blue text-white text-sm font-semibold px-6 py-3 rounded-xl inline-block"
                >
                  Start a Project
                </motion.a>
                <motion.a
                  href="/projects"
                  whileHover={{ scale: 1.02 }}
                  className="border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 text-sm font-medium px-6 py-3 rounded-xl inline-block hover:border-ngt-blue hover:text-ngt-blue dark:hover:border-ngt-blue dark:hover:text-ngt-blue transition-colors"
                >
                  View Portfolio
                </motion.a>
              </motion.div>

              {/* Trust row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={heroLoaded ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 1.1 }}
                className="flex items-center gap-6 mt-10 pt-8 border-t border-slate-100 dark:border-slate-800"
              >
                {whyStats.map((s, i) => (
                  <div key={i} className="text-center">
                    <div className="text-lg font-black text-ngt-blue">{s.v}</div>
                    <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 whitespace-nowrap">{s.l}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* ── RIGHT: Layered visual stack ── */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={heroLoaded ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative hidden lg:block"
            >
              {/* Glow ring behind the image */}
              <div className="absolute inset-0 rounded-3xl bg-ngt-blue/10 dark:bg-ngt-blue/15 blur-2xl scale-105" />

              {/* Main image */}
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
                <img
                  src="./assets/Web4.jfif"
                  alt="Web development"
                  className="w-full h-full object-cover"
                />
                {/* Dark gradient at bottom so floating cards read clearly */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              </div>

              {/* ── Floating metric: top-left ── */}
              <motion.div
                initial={{ opacity: 0, y: -16, x: -10 }}
                animate={heroLoaded ? { opacity: 1, y: 0, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.85 }}
                className="absolute -top-4 -left-6 bg-white dark:bg-slate-800 rounded-2xl px-4 py-3 shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-green-500/10 flex items-center justify-center shrink-0">
                  <span className="text-green-500 text-base">↑</span>
                </div>
                <div>
                  <div className="text-xs font-black text-slate-900 dark:text-white">4.2× Conversions</div>
                  <div className="text-xs text-slate-400 dark:text-slate-500">avg. after rebuild</div>
                </div>
              </motion.div>

              {/* ── Floating metric: bottom-right ── */}
              <motion.div
                initial={{ opacity: 0, y: 16, x: 10 }}
                animate={heroLoaded ? { opacity: 1, y: 0, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="absolute -bottom-4 -right-6 bg-white dark:bg-slate-800 rounded-2xl px-4 py-3 shadow-xl border border-slate-100 dark:border-slate-700"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-2 h-2 rounded-full bg-ngt-blue animate-pulse" />
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Project Health</span>
                </div>
                <div className="flex items-center gap-2">
                  {["Design", "Dev", "QA", "Live"].map((stage, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                      <div className={`w-6 h-1.5 rounded-full ${i < 3 ? "bg-ngt-blue" : "bg-slate-200 dark:bg-slate-600"}`} />
                      <span className="text-xs text-slate-400 dark:text-slate-500">{stage}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* ── Floating Lighthouse score badge: mid-right ── */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={heroLoaded ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.1 }}
                className="absolute top-1/2 -right-7 -translate-y-1/2 bg-white dark:bg-slate-800 rounded-2xl px-4 py-3 shadow-xl border border-slate-100 dark:border-slate-700 text-center"
              >
                <div className="text-2xl font-black text-ngt-blue">98</div>
                <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Lighthouse</div>
                <div className="flex gap-0.5 justify-center mt-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-1 h-1 rounded-full bg-ngt-blue" />
                  ))}
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          CAPABILITIES — Alternating split blocks
      ════════════════════════════════════════ */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          {featureBlocks.map((fb, i) => (
            <div key={i} className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center py-12 border-t border-slate-100 dark:border-slate-800`}>
              <R dir={fb.imgLeft ? "right" : "left"} className={fb.imgLeft ? "order-2 lg:order-2" : "order-2 lg:order-1"}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-5 h-0.5 bg-ngt-blue rounded-full" />
                  <span className="text-ngt-blue text-xs font-bold tracking-widest uppercase">{fb.label}</span>
                </div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white mb-3 leading-snug">{fb.title}</h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-5">{fb.body}</p>
                <ul className="space-y-2.5">
                  {fb.points.map((pt, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-ngt-blue mt-1.5 shrink-0" />
                      <span className="text-slate-700 dark:text-slate-300 text-sm">{pt}</span>
                    </li>
                  ))}
                </ul>
              </R>
              <R dir={fb.imgLeft ? "left" : "right"} className={fb.imgLeft ? "order-1 lg:order-1" : "order-1 lg:order-2"}>
                <div className="rounded-2xl overflow-hidden aspect-[4/3] relative group">
                  <img src={fb.img} alt={fb.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-br from-ngt-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl" />
                </div>
              </R>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════
          WHY US
      ════════════════════════════════════════ */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <R className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-5 h-0.5 bg-ngt-blue rounded-full" />
              <span className="text-ngt-blue text-xs font-bold tracking-widest uppercase">Why AuraMetis</span>
            </div>
            <h2 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white">Built for outcomes, not outputs</h2>
          </R>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {whyPoints.map((w, i) => (
                <R key={i} delay={i * 0.08}>
                  <motion.div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 group border border-slate-100 dark:border-slate-700/40"
                    whileHover={{ y: -3, borderColor: "rgba(37,99,235,0.3)" }} transition={{ duration: 0.2 }}>
                    <div className="w-7 h-7 rounded-xl bg-ngt-blue/10 flex items-center justify-center mb-4">
                      <div className="w-2 h-2 rounded-full bg-ngt-blue" />
                    </div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2 group-hover:text-ngt-blue transition-colors">{w.title}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{w.body}</p>
                  </motion.div>
                </R>
              ))}
            </div>
            <div className="flex flex-col gap-4">
              <R delay={0.1} className="bg-ngt-blue rounded-2xl p-7 flex-1">
                <p className="text-white text-sm leading-relaxed italic mb-5">
                  "AuraMetis rebuilt our platform from scratch. Load time dropped 73%, conversions went up 4× in the first 30 days. Worth every penny."
                </p>
                <div className="text-white/70 text-xs font-bold">— VP of Engineering, Series B SaaS Company</div>
              </R>
              <R delay={0.2}>
                <div className="grid grid-cols-2 gap-4">
                  {whyStats.slice(2).map((s, i) => (
                    <div key={i} className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/40">
                      <div className="text-xl font-black text-ngt-blue mb-0.5">{s.v}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 leading-snug">{s.l}</div>
                    </div>
                  ))}
                </div>
              </R>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-ngt-dark">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <R className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-5 h-0.5 bg-ngt-blue rounded-full" />
              <span className="text-ngt-blue text-xs font-bold tracking-widest uppercase">Our Process</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <h2 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white">
                How we deliver, phase by phase
              </h2>
              <span className="text-slate-400 dark:text-slate-500 text-xs">
                Click a phase to explore →
              </span>
            </div>
          </R>

          {/* ── Phase runway selector ── */}
          <div className="relative mb-0">
            {/* Full-width connector track */}
            <div className="absolute top-5 left-0 right-0 h-px bg-slate-200 dark:bg-slate-700/60 z-0" />

            <div className="relative z-10 grid grid-cols-5 gap-2">
              {process.map((p, i) => {
                const isActive = activeStep === i;
                const isPast = i < activeStep;
                return (
                  <button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    className="flex flex-col items-center gap-2 text-center group focus:outline-none"
                  >
                    {/* Node circle */}
                    <motion.div
                      animate={{
                        backgroundColor: isActive ? "var(--ngt-blue)" : isPast ? "rgba(37,99,235,0.25)" : "transparent",
                        borderColor: isActive || isPast ? "var(--ngt-blue)" : "#cbd5e1",
                        scale: isActive ? 1.15 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="w-10 h-10 rounded-full border-2 flex items-center justify-center bg-white dark:bg-ngt-dark shadow-sm"
                    >
                      {isPast && !isActive ? (
                        <span className="text-ngt-blue text-sm font-black">✓</span>
                      ) : (
                        <span className={`text-sm ${isActive ? "text-white" : "text-slate-400 dark:text-slate-500"} font-black`}>
                          {p.emoji}
                        </span>
                      )}
                    </motion.div>

                    {/* Label */}
                    <div>
                      <motion.div
                        animate={{ color: isActive ? "var(--ngt-blue)" : undefined }}
                        className="text-xs font-bold text-slate-700 dark:text-slate-300 group-hover:text-ngt-blue transition-colors hidden sm:block"
                      >
                        {p.name}
                      </motion.div>
                      <div className="text-xs text-slate-400 dark:text-slate-500 hidden sm:block">{p.time}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Expanded phase detail panel ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-700/50 bg-slate-50 dark:bg-slate-800/50"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">

                {/* Left: metadata + deliverables */}
                <div className="lg:col-span-5 p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-700/50 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-2xl bg-ngt-blue flex items-center justify-center text-lg">
                        {process[activeStep].emoji}
                      </div>
                      <div>
                        <div className="text-ngt-blue text-xs font-bold tracking-widest uppercase">{process[activeStep].time}</div>
                        <div className="font-black text-base text-slate-900 dark:text-white">{process[activeStep].name}</div>
                      </div>
                    </div>

                    <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">
                      What you receive
                    </p>
                    <ul className="space-y-2.5">
                      {process[activeStep].deliverables.map((d, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: i * 0.07 }}
                          className="flex items-center gap-3"
                        >
                          <div className="w-5 h-5 rounded-lg bg-ngt-blue/10 flex items-center justify-center shrink-0">
                            <div className="w-1.5 h-1.5 rounded-full bg-ngt-blue" />
                          </div>
                          <span className="text-slate-700 dark:text-slate-300 text-sm">{d}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Phase navigation */}
                  <div className="flex gap-2 mt-8">
                    <button
                      onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                      disabled={activeStep === 0}
                      className="flex-1 text-xs font-semibold py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-500 dark:text-slate-400 hover:border-ngt-blue hover:text-ngt-blue disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      ← Previous
                    </button>
                    <button
                      onClick={() => setActiveStep(Math.min(process.length - 1, activeStep + 1))}
                      disabled={activeStep === process.length - 1}
                      className="flex-1 text-xs font-semibold py-2.5 rounded-xl bg-ngt-blue text-white hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
                    >
                      Next →
                    </button>
                  </div>
                </div>

                {/* Right: large number + tagline + body */}
                <div className="lg:col-span-7 p-8 lg:p-10 relative overflow-hidden flex flex-col justify-center">
                  {/* Massive background phase number */}
                  <div
                    className="absolute bottom-0 right-0 font-black text-slate-100 dark:text-slate-800/80 select-none pointer-events-none leading-none"
                    style={{ fontSize: "clamp(8rem, 16vw, 14rem)" }}
                  >
                    {process[activeStep].n}
                  </div>

                  <div className="relative z-10">
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                      className="text-ngt-blue font-bold text-sm italic mb-4"
                    >
                      "{process[activeStep].tagline}"
                    </motion.p>

                    <motion.h3
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.15 }}
                      className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white mb-4 leading-snug"
                    >
                      Phase {process[activeStep].n} — {process[activeStep].name}
                    </motion.h3>

                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                      className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-lg"
                    >
                      {process[activeStep].body}
                    </motion.p>

                    {/* Progress dots */}
                    <div className="flex gap-1.5 mt-8">
                      {process.map((_, i) => (
                        <button key={i} onClick={() => setActiveStep(i)}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            i === activeStep ? "w-6 bg-ngt-blue" : "w-1.5 bg-slate-200 dark:bg-slate-700 hover:bg-ngt-blue/40"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ════════════════════════════════════════
          PROJECTS
      ════════════════════════════════════════ */}
      {webProjects.length > 0 && (
        <section className="py-16 bg-slate-50 dark:bg-slate-900/40">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <R className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-5 h-0.5 bg-ngt-blue rounded-full" />
                <span className="text-ngt-blue text-xs font-bold tracking-widest uppercase">Portfolio</span>
              </div>
              <h2 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white">Work we're proud to show</h2>
            </R>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {webProjects.map((project: Project, i: number) => (
                <R key={project.id} delay={i * 0.08}>
                  <motion.div
                    className="bg-white dark:bg-slate-800/50 rounded-2xl overflow-hidden group border border-slate-100 dark:border-slate-700/40"
                    whileHover={{ y: -4, borderColor: "rgba(37,99,235,0.25)" }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <img src={project.image} alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute top-4 left-4">
                        <span className="bg-ngt-blue/90 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full">
                          {project.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2 group-hover:text-ngt-blue transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((t: string, j: number) => (
                          <span key={j} className="text-xs bg-slate-50 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded-lg font-medium border border-slate-200 dark:border-slate-600">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </R>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════
          CTA
      ════════════════════════════════════════ */}
      <section className="py-16 max-w-7xl mx-auto px-5 lg:px-10">
        <R>
          <div className="bg-slate-900 dark:bg-slate-800 rounded-3xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 bg-ngt-blue/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h2 className="text-2xl font-black text-white mb-3 leading-snug">
                Your next product starts with a conversation.
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Free 60-minute discovery call. Honest assessment. No commitment required until you're confident we're the right fit.
              </p>
            </div>
            <div className="relative z-10 flex flex-col gap-3">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.03 }}
                className="font-semibold text-sm px-6 py-3 rounded-xl text-center bg-ngt-blue text-white hover:opacity-90 transition-opacity"
              >
                Book a Free Discovery Call
              </motion.a>
              <motion.a
                href="/projects"
                whileHover={{ scale: 1.03 }}
                className="font-semibold text-sm px-6 py-3 rounded-xl text-center border border-slate-600 text-slate-300 hover:border-ngt-blue hover:text-ngt-blue transition-colors"
              >
                View Our Full Portfolio
              </motion.a>
            </div>
          </div>
        </R>
      </section>

    </div>
  );
};

export default WebDevp;
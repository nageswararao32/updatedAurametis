import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Smartphone,
  Zap,
  Shield,
  Cloud,
  BarChart3,
  Brain,
  Check,
  Play,
} from "lucide-react";
import { Project } from "../types";
import { useData } from "../context/DataContext";

/* ─── DATA ─────────────────────────────────────────────────── */

const capabilities = [
  {
    Icon: Smartphone,
    title: "Cross-Platform",
    desc: "React Native & Flutter. One codebase, native performance on iOS and Android without compromise.",
    tag: "iOS · Android",
  },
  {
    Icon: Brain,
    title: "AI Integration",
    desc: "NLP, computer vision, recommendation engines — AI embedded directly into the user experience.",
    tag: "ML · NLP · Vision",
  },
  {
    Icon: Zap,
    title: "Performance",
    desc: "60fps animations, sub-2s cold starts, and offline-first architecture that never lets users down.",
    tag: "60fps · Sub-2s",
  },
  {
    Icon: Shield,
    title: "Security",
    desc: "OWASP-compliant, biometric auth, end-to-end encryption baked into every sprint from day one.",
    tag: "OWASP · Biometric",
  },
  {
    Icon: Cloud,
    title: "Cloud Backend",
    desc: "AWS & GCP infrastructure designed to scale from 100 users to 10 million without rebuilding.",
    tag: "AWS · GCP",
  },
  {
    Icon: BarChart3,
    title: "Analytics",
    desc: "Custom dashboards, A/B testing, funnel tracking and retention loops engineered from day one.",
    tag: "A/B · Funnels",
  },
];

const processSteps = [
  {
    num: "01",
    phase: "Discovery",
    title: "We map the terrain before laying a single brick.",
    body: "Two weeks of deep-dive sessions — your business goals, target users, competitor audit, and a prioritised feature list. Every sprint decision traces back here.",
    deliverable: "Product Brief + Tech Stack Decision",
    duration: "1–2 weeks",
  },
  {
    num: "02",
    phase: "UX Research",
    title: "Real user insight before any visual design.",
    body: "Personas, journey maps, information architecture, and low-fi wireframes validated with actual users. We kill bad ideas cheaply — not after six weeks of development.",
    deliverable: "Validated Wireframes + User Flows",
    duration: "2–3 weeks",
  },
  {
    num: "03",
    phase: "UI Design",
    title: "Every state. Every edge case. In Figma.",
    body: "High-fidelity interactive prototypes for every screen, component, and micro-interaction. You see and approve the full product before we write a line of code.",
    deliverable: "Figma Prototype + Design System",
    duration: "1–2 weeks",
  },
  {
    num: "04",
    phase: "Development",
    title: "Agile sprints. No surprises.",
    body: "Two-week sprints with daily standups and weekly client demos. CI/CD pipelines from day one. Code review baked in. React Native or Flutter selected for your specific needs.",
    deliverable: "Working App Increments",
    duration: "6–10 weeks",
  },
  {
    num: "05",
    phase: "QA & Testing",
    title: "50+ device-OS combos. Zero compromises.",
    body: "Automated and manual testing across the full device matrix. Performance profiling, security audits, load testing, and WCAG accessibility compliance.",
    deliverable: "Test Report + Performance Audit",
    duration: "1–2 weeks",
  },
  {
    num: "06",
    phase: "Launch",
    title: "Ship it. Then make it better.",
    body: "App Store and Play Store submission, ASO optimisation, post-launch analytics setup, and a 90-day data-driven iteration roadmap so the product keeps improving.",
    deliverable: "Live App + Growth Roadmap",
    duration: "Ongoing",
  },
];

const stats = [
  { value: 50, suffix: "+", label: "Apps shipped" },
  { value: 4.9, suffix: "★", label: "Client rating" },
  { value: 98, suffix: "%", label: "On-time delivery" },
  { value: 3, suffix: "×", label: "Faster to market" },
];

/* ─── ANIMATED COUNTER ───────────────────────────────────────── */
const Counter: React.FC<{
  value: number;
  suffix: string;
  trigger: boolean;
}> = ({ value, suffix, trigger }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const duration = 1400;
    const steps = 60;
    const inc = value / steps;
    const interval = duration / steps;
    const timer = setInterval(() => {
      start += inc;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(parseFloat(start.toFixed(value % 1 !== 0 ? 1 : 0)));
      }
    }, interval);
    return () => clearInterval(timer);
  }, [trigger, value]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
};

/* ─── MAGNETIC BUTTON ────────────────────────────────────────── */
const MagneticBtn: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "outline";
  className?: string;
}> = ({ children, onClick, variant = "primary", className = "" }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.25);
    y.set((e.clientY - cy) * 0.25);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    "relative px-6 py-3 rounded-lg font-bold text-sm cursor-pointer select-none transition-colors duration-200 flex items-center gap-2";
  const primary =
    "bg-ngt-blue text-white hover:opacity-90";
  const outline =
    "border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-ngt-blue hover:text-ngt-blue dark:hover:border-ngt-blue dark:hover:text-ngt-blue";

  return (
    <motion.button
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`${base} ${variant === "primary" ? primary : outline} ${className}`}
    >
      {children}
    </motion.button>
  );
};

/* ─── REVEAL WRAPPER ─────────────────────────────────────────── */
const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right";
}> = ({ children, delay = 0, direction = "up" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const initial =
    direction === "up"
      ? { opacity: 0, y: 28 }
      : direction === "left"
      ? { opacity: 0, x: -28 }
      : { opacity: 0, x: 28 };
  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

/* ─── MAIN COMPONENT ─────────────────────────────────────────── */
const MobileDevp: React.FC = () => {
  const { projects } = useData();
  const navigate = useNavigate();
  const mobileProjects = projects.filter(
    (p: Project) => p.category === "Mobile App" && p.isVisible
  );

  const [activeStep, setActiveStep] = useState(0);
  const [hoveredCap, setHoveredCap] = useState<number | null>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  /* Stats counter trigger */
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-80px" });

  /* Hero parallax */
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroScroll, [0, 1], [0, 80]);
  const heroOp = useTransform(heroScroll, [0, 0.6], [1, 0]);

  /* Horizontal marquee speed */
  const marqueeItems = [
    "iOS Development",
    "Android Development",
    "React Native",
    "Flutter",
    "AI Integration",
    "App Store Launch",
    "Cross-Platform",
    "UX Research",
  ];

  return (
    <div className="pt-24 pb-20 animate-in fade-in duration-500 bg-white dark:bg-ngt-dark min-h-screen overflow-x-hidden">

      <section
        ref={heroRef}
        className="relative min-h-[94vh] flex flex-col justify-center overflow-hidden"
      >
      
        <motion.div
          style={{ y: heroY, opacity: heroOp }}
          className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8"
        >
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2.5 mb-10 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-ngt-dark"
          >
            <span className="w-2 h-2 rounded-full bg-ngt-blue animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.22em] text-slate-500 dark:text-slate-400 uppercase">
              AuraMetis · Mobile Development
            </span>
          </motion.div>

          {/* Giant headline — two-line */}
          <div className="overflow-hidden mb-2">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
               className="text-[clamp(1.8rem,5vw,3.5rem)] font-black tracking-[-0.035em] text-slate-900 dark:text-white leading-[1.05]"
            >
              Mobile apps your users
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-10">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 0.85,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
           className="text-[clamp(1.7rem,4.5vw,3.2rem)] font-black tracking-[-0.03em] text-ngt-blue leading-[1.08]"
            >
              can't stop opening.
            </motion.h1>
          </div>

          {/* Sub + CTAs in a row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="flex flex-col lg:flex-row gap-8 lg:items-end"
          >
            <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-lg">
              From first wireframe to App Store listing — we design, engineer,
              and ship mobile products that convert users into advocates and
              ideas into revenue.
            </p>
            <div className="flex flex-wrap gap-3 lg:ml-auto flex-shrink-0">
              <MagneticBtn
                variant="primary"
                onClick={() => navigate("/contact")}
              >
                Build My App <ArrowRight size={15} />
              </MagneticBtn>
              <MagneticBtn
                variant="outline"
                onClick={() => navigate("/projects")}
              >
                View Portfolio
              </MagneticBtn>
            </div>
          </motion.div>

          {/* Thin divider + stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.55 }}
            className="mt-16 pt-10 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-8"
          >
            {stats.map((s, i) => (
              <div key={i}>
                <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tabular-nums leading-none mb-1.5">
                  {s.value}
                  {s.suffix}
                </div>
                <div className="text-xs text-slate-400 dark:text-slate-500 font-medium tracking-wide">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-30 dark:opacity-20"
        >
          <div className="w-px h-8 bg-slate-400 dark:bg-slate-600" />
          <ChevronDown size={14} className="text-slate-400 dark:text-slate-600" />
        </motion.div>
      </section>
      <section className="py-28 border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">

          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
              <div>
                <p className="text-xs font-semibold tracking-[0.25em] text-ngt-blue uppercase mb-3">
                  Capabilities
                </p>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
                  Everything you need.
                  <br />
                  <span className="font-light text-slate-400 dark:text-slate-600 italic">
                    Nothing you don't.
                  </span>
                </h2>
              </div>
            </div>
          </Reveal>

          {/* 6-item grid — hover floods blue */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 divide-slate-100 dark:divide-slate-800 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden">
            {capabilities.map((cap, i) => {
              const row = Math.floor(i / 3);
              const isLastRow = row === 1;
              const inFirstCol = i % 3 !== 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: (i % 3) * 0.07 }}
                  onHoverStart={() => setHoveredCap(i)}
                  onHoverEnd={() => setHoveredCap(null)}
                  className={`relative p-8 cursor-default overflow-hidden
                    ${inFirstCol ? "sm:border-l border-slate-100 dark:border-slate-800" : ""}
                    ${!isLastRow ? "border-b border-slate-100 dark:border-slate-800" : ""}
                  `}
                >
                  {/* Blue flood */}
                  <motion.div
                    animate={{ opacity: hoveredCap === i ? 1 : 0 }}
                    transition={{ duration: 0.22 }}
                    className="absolute inset-0 bg-ngt-blue pointer-events-none"
                  />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <motion.div
                        animate={{
                          scale: hoveredCap === i ? 1.1 : 1,
                          rotate: hoveredCap === i ? 8 : 0,
                        }}
                        transition={{ duration: 0.2 }}
                        className={`p-2.5 rounded-lg transition-colors duration-200 ${
                          hoveredCap === i
                            ? "bg-white/20"
                            : "bg-slate-100 dark:bg-slate-800"
                        }`}
                      >
                        <cap.Icon
                          size={20}
                          className={
                            hoveredCap === i
                              ? "text-white"
                              : "text-ngt-blue"
                          }
                        />
                      </motion.div>
                      <motion.div
                        animate={{ opacity: hoveredCap === i ? 1 : 0, x: hoveredCap === i ? 0 : 6 }}
                        className="text-white"
                      >
                        <ArrowUpRight size={16} />
                      </motion.div>
                    </div>

                    <h3
                      className={`text-base font-black mb-2 transition-colors duration-200 ${
                        hoveredCap === i
                          ? "text-white"
                          : "text-slate-900 dark:text-white"
                      }`}
                    >
                      {cap.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed mb-4 transition-colors duration-200 ${
                        hoveredCap === i
                          ? "text-white/80"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {cap.desc}
                    </p>
                    <span
                      className={`text-xs font-bold tracking-widest uppercase transition-colors duration-200 ${
                        hoveredCap === i ? "text-white/60" : "text-ngt-blue"
                      }`}
                    >
                      {cap.tag}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ╔══════════════════════════════════════════════════╗
          ║  STATS — Animated counters                       ║
          ╚══════════════════════════════════════════════════╝ */}
      <section
        ref={statsRef}
        className="py-24 border-b border-slate-100 dark:border-slate-800"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`text-center py-10 ${
                  i < 3
                    ? "border-r border-slate-100 dark:border-slate-800"
                    : ""
                }`}
              >
                <div className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tabular-nums leading-none mb-2">
                  <Counter
                    value={s.value}
                    suffix={s.suffix}
                    trigger={statsInView}
                  />
                </div>
                <div className="text-sm text-slate-400 dark:text-slate-500 font-medium">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ╔══════════════════════════════════════════════════╗
          ║  WHY US — Two-column split                       ║
          ╚══════════════════════════════════════════════════╝ */}
      <section className="py-28 border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] gap-0">

            {/* Left */}
            <Reveal direction="left">
              <div className="lg:pr-16 pb-16 lg:pb-0">
                <p className="text-xs font-semibold tracking-[0.25em] text-ngt-blue uppercase mb-4">
                  Why AuraMetis
                </p>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-6">
                  We don't just build apps.
                  <br />
                  <span className="italic font-light text-slate-400 dark:text-slate-600">
                    We build businesses.
                  </span>
                </h2>
                <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed mb-10">
                  Every decision — architecture, animation, API design — is made
                  with one question: does this help the user accomplish their
                  goal faster and more confidently?
                </p>
                <MagneticBtn
                  variant="primary"
                  onClick={() => navigate("/contact")}
                >
                  Start a Conversation <ArrowRight size={15} />
                </MagneticBtn>
              </div>
            </Reveal>

            {/* Divider */}
            <div className="hidden lg:block bg-slate-100 dark:bg-slate-800" />

            {/* Right — proof points */}
            <Reveal direction="right">
              <div className="lg:pl-16 pt-16 lg:pt-0 space-y-8">
                {[
                  {
                    title: "Design that converts",
                    body: "UX shaped by conversion science. Every screen optimised for the action that matters to your business model.",
                  },
                  {
                    title: "Code that scales to 10M users",
                    body: "Architecture decisions made on day one determine if you rebuild at 100K. We build for 10 million from the start.",
                  },
                  {
                    title: "98% on-time delivery",
                    body: "Not a boast — it's our baseline. Sprint-based accountability with weekly demos keeps everything honest.",
                  },
                  {
                    title: "Embedded partnership",
                    body: "Your Slack. Your standups. Your goals treated like ours — because the only outcome we celebrate is yours.",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
                    className="flex items-start gap-4 group cursor-default"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="mt-0.5 w-5 h-5 rounded-full bg-ngt-blue/10 dark:bg-ngt-blue/20 flex items-center justify-center flex-shrink-0"
                    >
                      <Check
                        size={11}
                        className="text-ngt-blue"
                        strokeWidth={3}
                      />
                    </motion.div>
                    <div>
                      <h3 className="text-sm font-black text-slate-900 dark:text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ╔══════════════════════════════════════════════════╗
          ║  PROCESS — Vertical interactive stepper          ║
          ╚══════════════════════════════════════════════════╝ */}
      <section className="py-28 border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">

          <Reveal>
            <p className="text-xs font-semibold tracking-[0.25em] text-ngt-blue uppercase mb-3">
              How We Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-16">
              A process built for certainty.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-0">

            {/* Left: Step nav */}
            <div className="flex flex-row lg:flex-col gap-1 mb-8 lg:mb-0 lg:border-r border-b lg:border-b-0 border-slate-100 dark:border-slate-800 pb-6 lg:pb-0 lg:pr-10 overflow-x-auto lg:overflow-visible">
              {processSteps.map((s, i) => (
                <motion.button
                  key={i}
                  onClick={() => setActiveStep(i)}
                  whileHover={{ x: 4 }}
                  className={`flex-shrink-0 flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all duration-200 group ${
                    activeStep === i
                      ? "bg-ngt-blue"
                      : "hover:bg-slate-50 dark:hover:bg-slate-900"
                  }`}
                >
                  <span
                    className={`text-xs font-black font-mono flex-shrink-0 transition-colors ${
                      activeStep === i
                        ? "text-white/70"
                        : "text-slate-400 dark:text-slate-600"
                    }`}
                  >
                    {s.num}
                  </span>
                  <span
                    className={`text-sm font-bold transition-colors ${
                      activeStep === i
                        ? "text-white"
                        : "text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white"
                    }`}
                  >
                    {s.phase}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Right: Step content */}
            <div className="lg:pl-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Big step number */}
                  <div className="text-[5rem] sm:text-[6rem] font-black text-slate-100 dark:text-slate-800 leading-none mb-2 select-none">
                    {processSteps[activeStep].num}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight mb-4">
                    {processSteps[activeStep].title}
                  </h3>

                  <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed mb-8 max-w-xl">
                    {processSteps[activeStep].body}
                  </p>

                  {/* Deliverable + duration row */}
                  <div className="flex flex-col sm:flex-row gap-4 mb-10">
                    <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                      <Check size={14} className="text-ngt-blue flex-shrink-0" strokeWidth={3} />
                      <div>
                        <div className="text-xs text-slate-400 dark:text-slate-600 mb-0.5">Deliverable</div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          {processSteps[activeStep].deliverable}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                      <Zap size={14} className="text-ngt-blue flex-shrink-0" />
                      <div>
                        <div className="text-xs text-slate-400 dark:text-slate-600 mb-0.5">Timeline</div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          {processSteps[activeStep].duration}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Prev / Next */}
                  <div className="flex items-center gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                      disabled={activeStep === 0}
                      className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-600 dark:text-slate-400 disabled:opacity-25 transition-colors hover:border-ngt-blue hover:text-ngt-blue dark:hover:border-ngt-blue dark:hover:text-ngt-blue"
                    >
                      ← Prev
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        setActiveStep(
                          Math.min(processSteps.length - 1, activeStep + 1)
                        )
                      }
                      disabled={activeStep === processSteps.length - 1}
                      className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-600 dark:text-slate-400 disabled:opacity-25 transition-colors hover:border-ngt-blue hover:text-ngt-blue dark:hover:border-ngt-blue dark:hover:text-ngt-blue"
                    >
                      Next →
                    </motion.button>
                    <div className="ml-4 flex gap-1.5">
                      {processSteps.map((_, i) => (
                        <motion.button
                          key={i}
                          onClick={() => setActiveStep(i)}
                          animate={{
                            width: activeStep === i ? 20 : 6,
                            backgroundColor:
                              activeStep === i ? "#2563EB" : "#e2e8f0",
                          }}
                          className="h-1.5 rounded-full"
                          transition={{ duration: 0.3 }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ╔══════════════════════════════════════════════════╗
          ║  PROJECTS                                        ║
          ╚══════════════════════════════════════════════════╝ */}
      {mobileProjects.length > 0 && (
        <section className="py-28 border-b border-slate-100 dark:border-slate-800">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">

            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-16">
                <div>
                  <p className="text-xs font-semibold tracking-[0.25em] text-ngt-blue uppercase mb-3">
                    Portfolio
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
                    Shipped. Live. Loved.
                  </h2>
                </div>
                <MagneticBtn
                  variant="outline"
                  onClick={() => navigate("/projects")}
                >
                  All Projects <ArrowUpRight size={15} />
                </MagneticBtn>
              </div>
            </Reveal>

            <div className="space-y-5">
              {mobileProjects.map((p: Project, i: number) => (
                <Reveal key={p.id} delay={i * 0.06}>
                  <motion.div
                    onHoverStart={() => setHoveredProject(i)}
                    onHoverEnd={() => setHoveredProject(null)}
                    className="group grid grid-cols-1 md:grid-cols-[1fr_1.8fr] border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden cursor-default transition-all duration-300 hover:border-ngt-blue/30 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/60"
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden bg-slate-50 dark:bg-slate-900 aspect-video md:aspect-auto min-h-[200px]">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {/* Blue shimmer */}
                      <motion.div
                        animate={{ opacity: hoveredProject === i ? 0.12 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-ngt-blue"
                      />
                    </div>

                    {/* Text */}
                    <div className="p-8 sm:p-10 flex flex-col justify-between bg-white dark:bg-ngt-dark">
                      <div>
                        <motion.h3
                          animate={{ x: hoveredProject === i ? 4 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-3 leading-tight"
                        >
                          {p.title}
                        </motion.h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-5">
                          {p.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {p.techStack.map((t: string) => (
                            <span
                              key={t}
                              className="px-2.5 py-1 text-xs font-bold text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex items-center gap-2">
                        <motion.span
                          animate={{
                            color:
                              hoveredProject === i ? "#2563EB" : "#94a3b8",
                          }}
                          className="text-sm font-bold"
                        >
                          View Case Study
                        </motion.span>
                        <motion.span
                          animate={{
                            x: hoveredProject === i ? 4 : 0,
                            color:
                              hoveredProject === i ? "#2563EB" : "#94a3b8",
                          }}
                        >
                          <ArrowUpRight size={15} />
                        </motion.span>
                      </div>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ╔══════════════════════════════════════════════════╗
          ║  CTA — Full-width, clean, confident              ║
          ╚══════════════════════════════════════════════════╝ */}
      <section className="py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="border border-slate-100 dark:border-slate-800 rounded-3xl p-10 sm:p-16 relative overflow-hidden">
              {/* Subtle dot bg inside CTA box */}
              <div
                className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #cbd5e1 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-white dark:from-ngt-dark dark:via-ngt-dark dark:to-ngt-dark opacity-90 pointer-events-none" />

              <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-12">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-6 h-px bg-ngt-blue" />
                    <p className="text-xs font-semibold tracking-[0.25em] text-ngt-blue uppercase">
                      Get Started
                    </p>
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white leading-tight mb-5">
                    Your idea deserves
                    <br />
                    <span className="text-ngt-blue">world-class execution.</span>
                  </h2>
                  <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                    Free 30-minute strategy session. We map your app from concept
                    to launch roadmap — no commitment, no pitch decks, just an
                    honest conversation about your product.
                  </p>
                </div>

                <div className="flex flex-col gap-3 flex-shrink-0">
                  <MagneticBtn
                    variant="primary"
                    onClick={() => navigate("/contact")}
                    className="!px-8 !py-4 text-base"
                  >
                    Book Free Consultation <ArrowRight size={16} />
                  </MagneticBtn>
                  <MagneticBtn
                    variant="outline"
                    onClick={() => navigate("/projects")}
                    className="!px-8 !py-4 text-base"
                  >
                    View Our Work <ArrowUpRight size={16} />
                  </MagneticBtn>
                  <p className="text-center text-xs text-slate-400 dark:text-slate-600 pt-1">
                    Rated 4.9★ · 50+ apps shipped globally
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
};

export default MobileDevp;
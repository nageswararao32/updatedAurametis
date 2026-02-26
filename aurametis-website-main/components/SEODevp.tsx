import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  AnimatePresence,
  useMotionValue,
  animate,
} from "framer-motion";

// ─────────────────────────────────────────────────────────────
// SHARED DATA
// ─────────────────────────────────────────────────────────────
const seoFeatures = [
  { icon: "🔍", title: "Technical SEO Audits", sub: "Deep-Site Diagnosis", desc: "Full crawl analysis, Core Web Vitals optimization, structured data implementation, and indexation health checks that lift rankings fast." },
  { icon: "☁️", title: "Cloud Infrastructure", sub: "AWS · GCP · Azure", desc: "Scalable, fault-tolerant architectures designed from day one. Auto-scaling, CDN setup, and 99.99% uptime SLAs baked into every deployment." },
  { icon: "📈", title: "Keyword Strategy", sub: "Search Intent Mapping", desc: "Data-driven keyword research aligned to buyer intent stages. We find the gaps your competitors missed and build topical authority that compounds." },
  { icon: "⚡", title: "Performance Optimization", sub: "Sub-2s Load Times", desc: "LCP under 2.5s, CLS near zero, FID eliminated. We engineer for Google's page experience signals — because speed is a ranking factor." },
  { icon: "🛡️", title: "Cloud Security", sub: "Zero-Trust Architecture", desc: "IAM policies, VPC hardening, encryption at rest and in transit. SOC2-ready infrastructure with continuous compliance monitoring." },
  { icon: "📊", title: "Analytics & Reporting", sub: "Full-Funnel Visibility", desc: "Custom GA4 dashboards, Search Console integration, and monthly executive reports that connect organic traffic directly to revenue." },
];
const whyUs = [
  { stat: "340%", label: "Average organic traffic growth", detail: "Measured across all active SEO clients in 2024." },
  { stat: "99.9%", label: "Cloud uptime delivered", detail: "Real numbers from SLA agreements — not marketing claims." },
  { stat: "50+", label: "Enterprise deployments", detail: "Across 12 industries including fintech and healthcare." },
  { stat: "4.9★", label: "Client satisfaction rating", detail: "Verified on Clutch and GoodFirms." },
];
const processSteps = [
  { num: "01", icon: "🔬", title: "Discovery & Audit", tag: "Week 1", desc: "We crawl your site, audit your cloud setup, benchmark competitors, and map the exact gaps between you and page-one rankings." },
  { num: "02", icon: "🗺️", title: "Strategy Blueprint", tag: "Week 2–3", desc: "Custom SEO roadmap + cloud architecture delivered. Every recommendation is prioritized by impact-to-effort ratio." },
  { num: "03", icon: "🏗️", title: "Implementation Sprint", tag: "Week 4–8", desc: "On-page fixes, technical SEO, content deployment, and cloud infrastructure provisioning run in parallel sprints." },
  { num: "04", icon: "📡", title: "Monitor & Iterate", tag: "Ongoing", desc: "Weekly ranking checks, uptime alerts, and monthly strategy reviews. We adapt as Google updates and your business evolves." },
  { num: "05", icon: "🚀", title: "Scale & Compound", tag: "Month 3+", desc: "Once foundations hold, we scale content velocity, expand cloud regions, and compound your rankings into market authority." },
];
const demoProjects = [
  { id: "seo-1", category: "SEO", title: "MedCore Clinic Network", desc: "Increased organic appointments by 280% for a 14-location healthcare group through technical SEO, local schema, and content cluster strategy.", tags: ["Technical SEO", "Local SEO", "Schema", "GA4"], result: "+280% Organic", icon: "🏥" },
  { id: "cloud-1", category: "Cloud", title: "FinFlow Payment Platform", desc: "Migrated a legacy payment processor to AWS with zero downtime, cutting infrastructure costs by 60% and achieving PCI-DSS compliance.", tags: ["AWS", "Terraform", "PCI-DSS", "Auto-scaling"], result: "60% Cost Cut", icon: "💳" },
];

// ─────────────────────────────────────────────────────────────
// SHARED REVEAL
// ─────────────────────────────────────────────────────────────
const Reveal = ({ children, delay = 0, y = 24, className = "" }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-48px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }} className={className}>
      {children}
    </motion.div>
  );
};

// ─────────────────────────────────────────────────────────────
// COUNTER ANIMATION
// ─────────────────────────────────────────────────────────────
const AnimatedNumber = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const [display, setDisplay] = useState("0");
  useEffect(() => {
    if (inView) {
      const controls = animate(count, target, { duration: 2, ease: "easeOut", onUpdate: (v) => setDisplay(Math.round(v).toString()) });
      return controls.stop;
    }
  }, [inView]);
  return <span ref={ref}>{display}{suffix}</span>;
};


// ════════════════════════════════════════════════════════════════
// DESIGN 1 — "TERMINAL"
// Concept: Hacker/console aesthetic. Everything looks like a live terminal.
// Hero: typewriter text, blinking cursor, command-line styled eyebrow
// Features: CLI command blocks with syntax highlighting style
// Why us: Live-updating "server log" rows
// Process: $ command steps with animated execution bars
// ════════════════════════════════════════════════════════════════
export const Design1: React.FC = () => {
  const navigate = useNavigate();
  const [typed, setTyped] = useState("");
  const [cursor, setCursor] = useState(true);
  const [logLines, setLogLines] = useState<string[]>([]);
  const fullText = "rank higher. scale faster.";

  // Typewriter effect
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i <= fullText.length) { setTyped(fullText.slice(0, i)); i++; }
      else clearInterval(timer);
    }, 60);
    return () => clearInterval(timer);
  }, []);

  // Blinking cursor
  useEffect(() => {
    const t = setInterval(() => setCursor(p => !p), 500);
    return () => clearInterval(t);
  }, []);

  // Simulated log
  const allLogs = [
    "[INFO] Crawling 12,847 pages...",
    "[OK] Core Web Vitals: LCP 1.4s ✓",
    "[WARN] 34 broken internal links detected",
    "[OK] Cloud instance health: 99.97%",
    "[INFO] Deploying CDN edge nodes...",
    "[OK] SSL certificate renewed",
    "[INFO] Keyword rank tracking: 2,340 keywords",
    "[OK] Page speed score: 97/100",
  ];
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      if (i < allLogs.length) { setLogLines(prev => [...prev, allLogs[i]]); i++; }
    }, 800);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="pt-24 pb-20 animate-in fade-in duration-500 bg-white dark:bg-ngt-dark min-h-screen overflow-x-hidden font-mono">

      {/* ── HERO: Terminal window ── */}
      <section className="min-h-screen flex flex-col justify-center bg-white dark:bg-ngt-dark px-6 sm:px-10 lg:px-12 py-16">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left: big text */}
          <div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-8">
              <span className="text-ngt-blue font-black text-xs">$</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 tracking-widest uppercase">aurametis --service seo-cloud</span>
            </motion.div>

            <h1 className="text-[1.9rem] sm:text-[2.8rem] lg:text-[3.5rem] font-black text-slate-900 dark:text-white leading-[1.05] tracking-tight mb-2">
              <span className="text-ngt-blue">&gt; </span>
              {typed}
              <span className={`inline-block w-[3px] h-[1em] bg-ngt-blue align-middle ml-1 ${cursor ? "opacity-100" : "opacity-0"}`} />
            </h1>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
              className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-md mt-6 mb-8 font-sans">
              AuraMetis deploys SEO strategies and cloud infrastructure that compound over time — turning search intent into revenue, and traffic spikes into non-events.
            </motion.p>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="flex flex-wrap gap-3">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => navigate("/contact")}
                className="group relative overflow-hidden px-6 py-2.5 bg-ngt-blue text-white font-bold text-sm rounded-lg font-sans">
                <motion.span className="absolute inset-0 bg-slate-900 rounded-lg" initial={{ y: "100%" }} whileHover={{ y: 0 }} transition={{ duration: 0.26 }} />
                <span className="relative z-10">./run-audit.sh →</span>
              </motion.button>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => navigate("/projects")}
                className="px-6 py-2.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-sm rounded-lg font-sans hover:border-ngt-blue hover:text-ngt-blue dark:hover:border-ngt-blue dark:hover:text-ngt-blue transition-colors">
                cat /projects
              </motion.button>
            </motion.div>
          </div>

          {/* Right: terminal window */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}
            className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="ml-3 text-xs text-slate-500 dark:text-slate-400">aurametis-monitor — live</span>
            </div>
            {/* Log output */}
            <div className="p-4 sm:p-5 bg-slate-950 min-h-[260px] space-y-1.5 overflow-hidden">
              {logLines.map((line, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}
                  className={`text-xs leading-relaxed ${line?.startsWith("[OK]")
                      ? "text-green-400"
                      : line?.startsWith("[WARN]")
                        ? "text-yellow-400"
                        : "text-slate-400"
                    }`}
                >
                  {line}
                </motion.div>
              ))}
              <div className="flex items-center gap-1 mt-2">
                <span className="text-ngt-blue text-xs">$</span>
                <span className={`inline-block w-2 h-3 bg-ngt-blue ${cursor ? "opacity-100" : "opacity-0"}`} />
              </div>
            </div>
            {/* Metrics row */}
            <div className="grid grid-cols-3 border-t border-slate-700 bg-slate-900">
              {[{ v: "99.9%", l: "Uptime" }, { v: "1.4s", l: "LCP" }, { v: "97", l: "Speed Score" }].map((m, i) => (
                <div key={i} className={`py-3 px-4 text-center ${i < 2 ? "border-r border-slate-700" : ""}`}>
                  <div className="text-sm font-black text-ngt-blue">{m.v}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{m.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES: CLI command blocks ── */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <p className="text-xs text-ngt-blue font-black tracking-[0.3em] uppercase mb-2 font-sans">$ ls ./services</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-12 font-sans">Six services. Production-ready.</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {seoFeatures.map((f, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <motion.div whileHover={{ y: -4, borderColor: "var(--ngt-blue)" }}
                  className="border border-slate-200 dark:border-slate-700 rounded-xl p-5 bg-white dark:bg-ngt-dark transition-colors duration-300 cursor-default">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-ngt-blue text-xs font-black">$</span>
                    <span className="text-xs text-slate-400 dark:text-slate-500 tracking-wide">service.{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{f.icon}</span>
                    <div>
                      <div className="text-sm font-black text-slate-900 dark:text-white font-sans">{f.title}</div>
                      <div className="text-xs text-ngt-blue font-bold font-sans">{f.sub}</div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">{f.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US: Server log style ── */}
      <section className="py-20 bg-white dark:bg-ngt-dark">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <p className="text-xs text-ngt-blue font-black tracking-[0.3em] uppercase mb-2 font-sans">$ cat ./results.log</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-12 font-sans">Measured outcomes. Not opinions.</h2>
          </Reveal>
          <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-slate-500 dark:text-slate-400 font-sans">live-results.log — reading...</span>
            </div>
            {whyUs.map((w, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <motion.div whileHover={{ backgroundColor: "rgba(37,99,235,0.04)" }}
                  className={`px-5 py-5 border-b border-slate-100 dark:border-slate-800 last:border-0 transition-colors cursor-default`}>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                    <span className="text-xs text-green-500 font-mono flex-shrink-0">[SUCCESS]</span>
                    <span className="text-2xl sm:text-3xl font-black text-ngt-blue font-sans w-24 flex-shrink-0">{w.stat}</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white font-sans flex-1">{w.label}</span>
                    <span className="text-xs text-slate-400 dark:text-slate-500 font-sans hidden lg:block">{w.detail}</span>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS: Command steps ── */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <p className="text-xs text-ngt-blue font-black tracking-[0.3em] uppercase mb-2 font-sans">$ ./deploy-strategy.sh</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-12 font-sans">Executing your growth plan.</h2>
          </Reveal>
          <div className="space-y-3">
            {processSteps.map((s, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <motion.div whileHover={{ borderColor: "var(--ngt-blue)" }}
                  className="border border-slate-200 dark:border-slate-700 rounded-xl p-5 bg-white dark:bg-ngt-dark transition-colors cursor-default group">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-0.5">
                      <span className="text-ngt-blue text-sm font-black">[{s.num}]</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="text-lg">{s.icon}</span>
                        <span className="text-sm font-black text-slate-900 dark:text-white font-sans">{s.title}</span>
                        <span className="text-xs px-2 py-0.5 bg-ngt-blue/10 text-ngt-blue rounded font-bold font-sans">{s.tag}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans">{s.desc}</p>
                    </div>
                    {/* Execution bar */}
                    <div className="hidden sm:block w-20 pt-1 flex-shrink-0">
                      <div className="h-1 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <motion.div className="h-full bg-ngt-blue rounded-full" initial={{ width: 0 }} whileInView={{ width: `${(i + 1) * 20}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.15 }} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section className="py-20 bg-white dark:bg-ngt-dark">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-5 mb-10">
              <div>
                <p className="text-xs text-ngt-blue font-black tracking-[0.3em] uppercase mb-2 font-sans">$ ls ./case-studies/</p>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-sans">Deployed. Measured. Proved.</h2>
              </div>
              <motion.button whileHover={{ x: 4 }} onClick={() => navigate("/projects")} className="text-ngt-blue font-black text-sm border-b border-ngt-blue pb-0.5 font-sans">ls -la /projects →</motion.button>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {demoProjects.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <motion.div whileHover={{ y: -3, borderColor: "var(--ngt-blue)" }}
                  className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-white dark:bg-ngt-dark transition-colors cursor-default">
                  <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{p.icon}</span>
                      <span className="text-xs font-black text-slate-500 dark:text-slate-400 font-sans uppercase tracking-widest">{p.category}</span>
                    </div>
                    <span className="text-xs font-black text-ngt-blue font-sans">{p.result}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-sm font-black text-slate-900 dark:text-white mb-2 font-sans">{p.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3 font-sans">{p.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map(t => <span key={t} className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded font-sans">{t}</span>)}
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 text-center">
          <Reveal>
            <p className="text-ngt-blue text-xs font-black tracking-[0.3em] uppercase mb-4 font-sans">$ ./start-growth.sh --client=you</p>
            <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight mb-4 font-sans">Ready to initialise?</h2>
            <p className="text-slate-400 text-sm mb-8 max-w-md mx-auto leading-relaxed font-sans">30-minute free audit call. We'll scan your SEO and cloud setup, identify the gaps, and build you a roadmap.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => navigate("/contact")}
                className="group relative overflow-hidden px-7 py-2.5 bg-ngt-blue text-white font-bold text-sm rounded-lg font-sans">
                <motion.span className="absolute inset-0 bg-white/10 rounded-lg" initial={{ x: "-100%" }} whileHover={{ x: 0 }} transition={{ duration: 0.26 }} />
                <span className="relative z-10">./run-free-audit.sh</span>
              </motion.button>
              <motion.button whileHover={{ scale: 1.03 }} onClick={() => navigate("/projects")}
                className="px-7 py-2.5 border border-slate-600 text-slate-300 font-bold text-sm rounded-lg font-sans hover:border-ngt-blue hover:text-ngt-blue transition-colors">
                cat /case-studies
              </motion.button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

// ════════════════════════════════════════════════════════════════
// DESIGN 2 — "LUXURY EDITORIAL"
// Concept: High-end magazine / luxury agency. Extreme typographic scale.
// Hero: Full-bleed image overlay with giant oversized number "01"
// Features: Alternating left/right full-bleed split panels
// Why Us: Giant pull-quote style with thin rule decorations
// Process: Newspaper column-style numbered text
// ════════════════════════════════════════════════════════════════
export const Design2: React.FC = () => {
  const navigate = useNavigate();
  const [activeFeat, setActiveFeat] = useState<number | null>(null);

  return (
    <div className="pt-24 pb-20 animate-in fade-in duration-500 bg-white dark:bg-ngt-dark min-h-screen overflow-x-hidden">

      {/* ── HERO: Full-bleed with overlay ── */}
      <section className="relative min-h-screen flex items-end overflow-hidden bg-white dark:bg-ngt-dark">
        {/* Abstract background composition */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Large overlapping circles — abstract cloud/globe motif */}
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.5 }}
            className="absolute -right-32 top-0 w-[600px] h-[600px] rounded-full border border-ngt-blue/10" />
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.5, delay: 0.2 }}
            className="absolute -right-16 top-20 w-[440px] h-[440px] rounded-full border border-ngt-blue/15" />
          <motion.div initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.5, delay: 0.4 }}
            className="absolute right-16 top-48 w-[280px] h-[280px] rounded-full bg-ngt-blue/5" />
          {/* Big ghost number */}
          <div className="absolute -left-8 top-1/2 -translate-y-1/2 select-none pointer-events-none">
            <p className="text-[clamp(200px,35vw,400px)] font-black leading-none tracking-tighter" style={{ color: "transparent", WebkitTextStroke: "1px rgba(37,99,235,0.04)" }}>01</p>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 w-full pb-16 pt-24">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="text-xs font-black tracking-[0.4em] text-ngt-blue uppercase mb-10">
            AuraMetis · SEO & Cloud Solutions
          </motion.p>

          <h1 className="text-[2.8rem] sm:text-[4rem] md:text-[5rem] lg:text-[6.5rem] font-black text-slate-900 dark:text-white leading-[0.88] tracking-tighter mb-8 max-w-4xl">
            {["The last SEO", "& cloud agency", "you'll ever need."].map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span className={`block ${i === 1 ? "text-ngt-blue" : ""}`} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.1 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}>
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8">
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              We make your brand unmissable in search and your infrastructure unbreakable in production.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }} className="flex flex-wrap gap-3 flex-shrink-0">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => navigate("/contact")}
                className="group relative overflow-hidden px-6 py-2.5 bg-ngt-blue text-white font-bold text-sm rounded-lg">
                <motion.span className="absolute inset-0 bg-slate-900 rounded-lg" initial={{ y: "100%" }} whileHover={{ y: 0 }} transition={{ duration: 0.26 }} />
                <span className="relative z-10">Get Free Audit →</span>
              </motion.button>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => navigate("/projects")}
                className="px-6 py-2.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-sm rounded-lg hover:border-ngt-blue hover:text-ngt-blue dark:hover:border-ngt-blue dark:hover:text-ngt-blue transition-colors">
                View Work
              </motion.button>
            </motion.div>
          </div>

          {/* Horizontal rule metrics */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="mt-14 pt-6 border-t border-slate-200 dark:border-slate-700 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {whyUs.map((w, i) => (
              <div key={i} className="cursor-default">
                <div className="text-xl sm:text-2xl font-black text-ngt-blue">{w.stat}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium leading-snug">{w.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES: Full-width expanding rows ── */}
      <section className="bg-white dark:bg-ngt-dark">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-20">
          <Reveal>
            <div className="flex items-center gap-4 mb-3">
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
              <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase flex-shrink-0">Services</span>
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white text-center mb-12 tracking-tight">
              Precision-engineered for growth.
            </h2>
          </Reveal>
        </div>

        {seoFeatures.map((f, i) => (
          <Reveal key={i} delay={i * 0.04}>
            <motion.div
              onClick={() => setActiveFeat(activeFeat === i ? null : i)}
              className="border-t border-slate-100 dark:border-slate-800 cursor-pointer overflow-hidden"
              style={{ borderBottom: i === seoFeatures.length - 1 ? "1px solid" : "none" }}
            >
              <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
                <div className="py-6 flex items-center gap-5 sm:gap-8 group">
                  <div className="text-lg font-black text-slate-200 dark:text-slate-700 w-10 flex-shrink-0 font-mono group-hover:text-ngt-blue transition-colors">{String(i + 1).padStart(2, "0")}</div>
                  <span className="text-2xl flex-shrink-0">{f.icon}</span>
                  <div className="flex-1">
                    <div className="text-base sm:text-lg font-black text-slate-900 dark:text-white">{f.title}</div>
                    <div className="text-xs font-bold text-ngt-blue uppercase tracking-widest mt-0.5">{f.sub}</div>
                  </div>
                  <motion.div animate={{ rotate: activeFeat === i ? 45 : 0 }} transition={{ duration: 0.28 }}
                    className="text-xl text-slate-400 group-hover:text-ngt-blue transition-colors flex-shrink-0">+</motion.div>
                </div>
                <AnimatePresence initial={false}>
                  {activeFeat === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                      <div className="pl-[88px] pb-8">
                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-2xl">{f.desc}</p>
                        <motion.div initial={{ width: 0 }} animate={{ width: 40 }} transition={{ duration: 0.4 }} className="h-0.5 bg-ngt-blue mt-4 rounded-full" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </section>

      {/* ── WHY US: Giant pull-quote style ── */}
      <section className="py-24 bg-white dark:bg-ngt-dark">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
            <Reveal>
              <div className="lg:sticky lg:top-32">
                <div className="w-8 h-0.5 bg-ngt-blue mb-6" />
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-4 leading-tight">Why partner with AuraMetis?</h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">Metrics from live campaigns. No estimates, no projections — just what we've already delivered.</p>
              </div>
            </Reveal>
            <div className="space-y-10">
              {whyUs.map((w, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <motion.div whileHover={{ x: 8 }} className="cursor-default group">
                    <div className="text-[3rem] sm:text-[4rem] lg:text-[5rem] font-black text-ngt-blue leading-none tracking-tighter mb-2">{w.stat}</div>
                    <div className="w-12 h-0.5 bg-slate-200 dark:bg-slate-700 group-hover:bg-ngt-blue transition-colors mb-3" />
                    <div className="text-base sm:text-lg font-black text-slate-900 dark:text-white mb-1">{w.label}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{w.detail}</div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESS: Newspaper column grid ── */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex items-center gap-4 mb-3">
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
              <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase flex-shrink-0">Process</span>
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white text-center mb-14 tracking-tight">How we deliver results.</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {processSteps.map((s, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <motion.div whileHover={{ y: -4 }} className="cursor-default group">
                  <div className="text-4xl sm:text-5xl font-black text-ngt-blue/15 leading-none mb-4">{s.num}</div>
                  <div className="w-6 h-0.5 bg-ngt-blue mb-4 group-hover:w-12 transition-all duration-300" />
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{s.icon}</span>
                    <span className="text-xs font-bold text-ngt-blue uppercase tracking-widest">{s.tag}</span>
                  </div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white mb-2">{s.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section className="py-20 bg-white dark:bg-ngt-dark">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-5 mb-12">
              <div>
                <div className="w-6 h-0.5 bg-ngt-blue mb-3" />
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight">Selected work.</h2>
              </div>
              <motion.button whileHover={{ x: 4 }} onClick={() => navigate("/projects")} className="text-ngt-blue font-black text-sm border-b border-ngt-blue pb-0.5">View all →</motion.button>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-slate-200 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden">
            {demoProjects.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <motion.div whileHover={{ scale: 1.005 }} className="bg-white dark:bg-ngt-dark p-7 sm:p-10 cursor-default group">
                  <div className="flex items-start justify-between mb-6">
                    <span className="text-4xl group-hover:scale-110 transition-transform duration-500 block">{p.icon}</span>
                    <span className="text-xs font-black text-ngt-blue bg-ngt-blue/10 px-3 py-1 rounded-full">{p.result}</span>
                  </div>
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{p.category}</span>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white mt-1 mb-3">{p.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{p.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map(t => <span key={t} className="text-xs font-black text-slate-400 dark:text-slate-600 uppercase tracking-widest">{t}</span>)}
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-ngt-blue relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 sm:px-10 text-center">
          <Reveal>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight mb-4">Let's make your brand undeniable.</h2>
            <p className="text-white/75 text-sm mb-8 max-w-md mx-auto">Free 30-minute audit. We'll show exactly where your rankings and cloud are bleeding money.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <motion.button whileHover={{ scale: 1.03, backgroundColor: "#0F172A" }} whileTap={{ scale: 0.97 }} onClick={() => navigate("/contact")} className="px-7 py-2.5 bg-white text-ngt-blue font-bold text-sm rounded-lg transition-colors">Book Free Audit</motion.button>
              <motion.button whileHover={{ scale: 1.03 }} onClick={() => navigate("/projects")} className="px-7 py-2.5 bg-white/15 border-2 border-white text-white font-bold text-sm rounded-lg">See Our Work</motion.button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

// ════════════════════════════════════════════════════════════════
// DESIGN 3 — "DASHBOARD"
// Concept: Live data dashboard / SaaS product aesthetic
// Hero: Split layout with animated circular progress rings for stats
// Features: Interactive tabs with smooth panel transitions
// Why Us: Animated counting numbers with progress bars
// Process: Kanban-style horizontal card flow
// ════════════════════════════════════════════════════════════════
export const Design3: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);

  const rings = [
    { label: "Uptime", value: 99.9, color: "#2563EB" },
    { label: "Satisfaction", value: 98, color: "#2563EB" },
    { label: "On-Time", value: 98, color: "#2563EB" },
  ];

  return (
    <div className="pt-24 pb-20 animate-in fade-in duration-500 bg-white dark:bg-ngt-dark min-h-screen overflow-x-hidden">

      {/* ── HERO: Dashboard panels ── */}
      <section className="min-h-screen flex flex-col justify-center bg-white dark:bg-ngt-dark px-6 sm:px-10 lg:px-12 py-16 border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-black text-ngt-blue tracking-[0.3em] uppercase">AuraMetis · Live Dashboard</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
            <div>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-[2.2rem] sm:text-[3rem] lg:text-[3.8rem] font-black text-slate-900 dark:text-white leading-[0.93] tracking-tight mb-6">
                SEO & Cloud that{" "}
                <span className="text-ngt-blue">performs</span>{" "}
                <span className="text-slate-300 dark:text-slate-600 italic font-light">on every metric.</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7 }}
                className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-md mb-8">
                AuraMetis combines enterprise-grade SEO execution with cloud architecture that never lets you down — tracked live, reported monthly.
              </motion.p>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-wrap gap-3 mb-10">
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => navigate("/contact")}
                  className="group relative overflow-hidden px-6 py-2.5 bg-ngt-blue text-white font-bold text-sm rounded-lg">
                  <motion.span className="absolute inset-0 bg-slate-900 rounded-lg" initial={{ y: "100%" }} whileHover={{ y: 0 }} transition={{ duration: 0.26 }} />
                  <span className="relative z-10">View My Dashboard →</span>
                </motion.button>
                <motion.button whileHover={{ scale: 1.03 }} onClick={() => navigate("/projects")}
                  className="px-6 py-2.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-sm rounded-lg hover:border-ngt-blue hover:text-ngt-blue dark:hover:border-ngt-blue dark:hover:text-ngt-blue transition-colors">
                  Case Studies
                </motion.button>
              </motion.div>

              {/* Mini KPI strip */}
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {whyUs.map((w, i) => (
                  <div key={i} className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
                    <div className="text-lg font-black text-ngt-blue">{w.stat}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{w.label.split(" ").slice(0, 3).join(" ")}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: Animated gauge rings */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-col gap-5">
              {rings.map((ring, i) => (
                <div key={i} className="flex items-center gap-5 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-ngt-dark">
                  {/* SVG ring */}
                  <div className="relative w-14 h-14 flex-shrink-0">
                    <svg viewBox="0 0 56 56" className="w-full h-full -rotate-90">
                      <circle cx="28" cy="28" r="22" fill="none" stroke="currentColor" strokeWidth="5" className="text-slate-100 dark:text-slate-800" />
                      <motion.circle cx="28" cy="28" r="22" fill="none" stroke="var(--ngt-blue)" strokeWidth="5" strokeLinecap="round"
                        initial={{ strokeDasharray: "0 138.2" }}
                        whileInView={{ strokeDasharray: `${ring.value / 100 * 138.2} 138.2` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: i * 0.2 }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-black text-ngt-blue">{ring.value}%</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-black text-slate-900 dark:text-white">{ring.label}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Verified across all clients</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FEATURES: Tab switcher ── */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-[2px] bg-ngt-blue" />
              <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase">Services</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-8">
              Your complete growth stack.
            </h2>
          </Reveal>

          {/* Tab bar */}
          <div className="flex overflow-x-auto gap-1 mb-8 pb-2 scrollbar-hide">
            {seoFeatures.map((f, i) => (
              <motion.button key={i} onClick={() => setActiveTab(i)} whileHover={{ scale: 1.02 }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-all flex-shrink-0 ${activeTab === i ? "bg-ngt-blue text-white" : "bg-white dark:bg-ngt-dark text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-ngt-blue"}`}>
                <span>{f.icon}</span> {f.title}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }}
              className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-ngt-dark p-8 sm:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-8 items-center">
                <motion.div initial={{ scale: 0.7, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260 }}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-ngt-blue/10 dark:bg-ngt-blue/20 flex items-center justify-center border border-ngt-blue/20 flex-shrink-0">
                  <span className="text-3xl sm:text-4xl">{seoFeatures[activeTab].icon}</span>
                </motion.div>
                <div>
                  <span className="text-xs font-black text-ngt-blue tracking-[0.3em] uppercase block mb-2">{seoFeatures[activeTab].sub}</span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-3">{seoFeatures[activeTab].title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-lg">{seoFeatures[activeTab].desc}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── WHY US: Animated counters + progress bars ── */}
      <section className="py-20 bg-white dark:bg-ngt-dark">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex items-center gap-3 mb-12">
              <div className="w-6 h-[2px] bg-ngt-blue" />
              <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase">Performance Metrics</span>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { label: "Organic Traffic Growth", value: 340, suffix: "%", width: 85, detail: "Average across all SEO clients in 2024." },
              { label: "Cloud Uptime Delivered", value: 99, suffix: ".9%", width: 99, detail: "Real SLA numbers, not marketing projections." },
              { label: "Enterprise Deployments", value: 50, suffix: "+", width: 70, detail: "Across 12 industries in 3 years." },
              { label: "Client Satisfaction Score", value: 4, suffix: ".9★", width: 98, detail: "Verified on Clutch and GoodFirms." },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-ngt-dark hover:border-ngt-blue transition-colors cursor-default">
                  <div className="flex items-end justify-between mb-3">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{item.label}</span>
                    <span className="text-2xl font-black text-ngt-blue">
                      <AnimatedNumber target={item.value} suffix={item.suffix} />
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-2">
                    <motion.div className="h-full bg-ngt-blue rounded-full" initial={{ width: 0 }} whileInView={{ width: `${item.width}%` }} viewport={{ once: true }} transition={{ duration: 1.4, delay: i * 0.1 }} />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS: Kanban-style horizontal cards ── */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-[2px] bg-ngt-blue" />
              <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase">Workflow</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-12">
              From kickoff to market leadership.
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {processSteps.map((s, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <motion.div whileHover={{ y: -5, borderColor: "var(--ngt-blue)" }}
                  className="relative p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-ngt-dark transition-all duration-300 cursor-default group">
                  {/* Connector arrow — only on desktop */}
                  {i < processSteps.length - 1 && (
                    <div className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 hidden lg:flex items-center justify-center z-10">
                      <span className="text-slate-300 dark:text-slate-700 group-hover:text-ngt-blue transition-colors text-xs font-black">›</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg">{s.icon}</span>
                    <span className="text-xs font-bold text-ngt-blue bg-ngt-blue/10 px-2 py-0.5 rounded-full">{s.tag}</span>
                  </div>
                  <div className="text-2xl font-black text-ngt-blue/20 leading-none mb-2">{s.num}</div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white mb-2">{s.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section className="py-20 bg-white dark:bg-ngt-dark">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-5 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-6 h-[2px] bg-ngt-blue" />
                  <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase">Case Studies</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Client wins, on record.</h2>
              </div>
              <motion.button whileHover={{ x: 4 }} onClick={() => navigate("/projects")} className="text-ngt-blue font-black text-sm border-b border-ngt-blue pb-0.5">All Projects →</motion.button>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {demoProjects.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <motion.div whileHover={{ y: -4 }} className="group rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:border-ngt-blue transition-all duration-300 cursor-default">
                  <div className="h-36 sm:h-44 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center relative">
                    <span className="text-5xl group-hover:scale-110 transition-transform duration-500 relative z-10">{p.icon}</span>
                    <div className="absolute inset-0 flex items-end p-4">
                      <span className="text-xs font-black text-ngt-blue bg-white dark:bg-ngt-dark border border-ngt-blue/30 px-2.5 py-1 rounded-full">{p.result}</span>
                    </div>
                    <motion.div className="absolute inset-0 bg-ngt-blue/90 flex flex-col items-center justify-center" initial={{ opacity: 0 }} whileHover={{ opacity: 1 }} transition={{ duration: 0.28 }}>
                      <span className="text-white font-black text-lg">{p.result}</span>
                      <span className="text-white/70 text-xs mt-1">{p.category} Project</span>
                    </motion.div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-black text-slate-900 dark:text-white mb-1.5">{p.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-3">{p.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map(t => <span key={t} className="px-2 py-0.5 text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded">{t}</span>)}
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-24 bg-white dark:bg-ngt-dark overflow-hidden">
        <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.3 }} className="absolute top-0 left-0 right-0 h-[2px] bg-ngt-blue origin-left" />
        <div className="max-w-2xl mx-auto px-6 sm:px-10 text-center">
          <Reveal>
            <div className="flex items-center gap-3 justify-center mb-5">
              <div className="w-6 h-[2px] bg-ngt-blue" />
              <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase">Get Started</span>
              <div className="w-6 h-[2px] bg-ngt-blue" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-4">See your growth metrics — for free.</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-9 max-w-md mx-auto">30-minute audit call. We'll run a live report on your SEO and cloud health and show exactly where you're losing ground.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => navigate("/contact")} className="group relative overflow-hidden px-7 py-2.5 bg-ngt-blue text-white font-bold text-sm rounded-lg">
                <motion.span className="absolute inset-0 bg-slate-900 rounded-lg" initial={{ x: "-100%" }} whileHover={{ x: 0 }} transition={{ duration: 0.26 }} />
                <span className="relative z-10">Run My Free Audit →</span>
              </motion.button>
              <motion.button whileHover={{ scale: 1.03 }} onClick={() => navigate("/projects")} className="px-7 py-2.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-sm rounded-lg hover:border-ngt-blue hover:text-ngt-blue dark:hover:border-ngt-blue dark:hover:text-ngt-blue transition-colors">View Projects</motion.button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

// ════════════════════════════════════════════════════════════════
// DESIGN 4 — "STACKED STRIPS"
// Concept: Each section is a visually distinct full-width coloured band
// Hero: Bold left-aligned type + right side animated rank chart bars
// Features: Expandable full-width rows with icon-number reveal
// Why Us: Full-bleed dark band with oversized quote
// Process: Numbered pill timeline with description beside
// ════════════════════════════════════════════════════════════════
export const Design4: React.FC = () => {
  const navigate = useNavigate();
  const [openFeat, setOpenFeat] = useState<number | null>(null);

  // Animated bar chart data
  const bars = [
    { label: "Before AuraMetis", value: 18, color: "#e2e8f0" },
    { label: "Month 3", value: 45, color: "var(--ngt-blue)" },
    { label: "Month 6", value: 78, color: "var(--ngt-blue)" },
    { label: "Month 12", value: 100, color: "var(--ngt-blue)" },
  ];

  return (
    <div className="pt-24 pb-20 animate-in fade-in duration-500 bg-white dark:bg-ngt-dark min-h-screen overflow-x-hidden">

      {/* ── HERO: White strip with rank bars ── */}
      <section className="min-h-screen flex items-center bg-white dark:bg-ngt-dark px-6 sm:px-10 lg:px-12 py-16 border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-14 items-center">
          <div>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 border border-ngt-blue/20 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-ngt-blue" />
              <span className="text-xs font-black text-ngt-blue tracking-[0.2em] uppercase">AuraMetis · SEO & Cloud</span>
            </motion.div>

            {["We get your", "brand found,", "and keep it up."].map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.h1 initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.08 + i * 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className={`text-[2.2rem] sm:text-[3rem] lg:text-[3.8rem] font-black leading-[0.93] tracking-tight block ${i === 1 ? "text-ngt-blue" : "text-slate-900 dark:text-white"}`}>
                  {line}
                </motion.h1>
              </div>
            ))}

            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.7 }}
              className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm mt-6 mb-8">
              Technical SEO that compounds. Cloud infrastructure that scales. One team, full accountability.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }} className="flex flex-wrap gap-3">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => navigate("/contact")}
                className="group relative overflow-hidden px-6 py-2.5 bg-ngt-blue text-white font-bold text-sm rounded-lg">
                <motion.span className="absolute inset-0 bg-slate-900 rounded-lg" initial={{ y: "100%" }} whileHover={{ y: 0 }} transition={{ duration: 0.26 }} />
                <span className="relative z-10">Get Free Audit →</span>
              </motion.button>
              <motion.button whileHover={{ scale: 1.03 }} onClick={() => navigate("/projects")}
                className="px-6 py-2.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-sm rounded-lg hover:border-ngt-blue hover:text-ngt-blue dark:hover:border-ngt-blue dark:hover:text-ngt-blue transition-colors">
                See Results
              </motion.button>
            </motion.div>
          </div>

          {/* Right: Animated rank growth bars */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.8 }}
            className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-8 bg-slate-50 dark:bg-slate-900/50">
            <p className="text-xs font-black text-ngt-blue uppercase tracking-widest mb-6">Avg. Organic Traffic Growth</p>
            <div className="space-y-4">
              {bars.map((b, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{b.label}</span>
                    <span className="text-xs font-black text-ngt-blue">{b.value === 100 ? "340%" : `+${Math.round(b.value * 3.4)}%`}</span>
                  </div>
                  <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div className="h-full rounded-full" style={{ backgroundColor: b.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${b.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.5 + i * 0.15 }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-700 grid grid-cols-2 gap-3">
              {[{ v: "99.9%", l: "Uptime SLA" }, { v: "4.9★", l: "Client Rating" }].map((m, i) => (
                <div key={i} className="text-center">
                  <div className="text-xl font-black text-ngt-blue">{m.v}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{m.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES: Expandable full-width strips ── */}
      <section className="bg-white dark:bg-ngt-dark">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-14">
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-[2px] bg-ngt-blue" />
              <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase">Services</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-10">
              Everything your growth needs.
            </h2>
          </Reveal>
        </div>
        <div className="border-t border-slate-100 dark:border-slate-800">
          {seoFeatures.map((f, i) => {
            const isOpen = openFeat === i;
            return (
              <Reveal key={i} delay={i * 0.04}>
                <div className="border-b border-slate-100 dark:border-slate-800 overflow-hidden">
                  <motion.button onClick={() => setOpenFeat(isOpen ? null : i)}
                    className="w-full text-left group">
                    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-5 flex items-center gap-5 sm:gap-8">
                      <motion.span animate={{ scale: isOpen ? 1.1 : 1 }} className="text-2xl flex-shrink-0">{f.icon}</motion.span>
                      <span className={`text-base sm:text-lg font-black flex-1 transition-colors ${isOpen ? "text-ngt-blue" : "text-slate-900 dark:text-white"}`}>{f.title}</span>
                      <span className={`text-xs font-bold tracking-widest uppercase hidden sm:block transition-colors ${isOpen ? "text-ngt-blue" : "text-slate-400 dark:text-slate-600"}`}>{f.sub}</span>
                      <motion.div animate={{ rotate: isOpen ? 45 : 0 }} className={`text-xl flex-shrink-0 transition-colors ${isOpen ? "text-ngt-blue" : "text-slate-300 dark:text-slate-700"}`}>+</motion.div>
                    </div>
                  </motion.button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pb-7">
                          <div className="pl-9 sm:pl-14">
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">{f.desc}</p>
                            <motion.div initial={{ width: 0 }} animate={{ width: 36 }} transition={{ duration: 0.4, delay: 0.1 }} className="h-0.5 bg-ngt-blue mt-4 rounded-full" />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── WHY US: Full-bleed dark quote band ── */}
      <section className="bg-slate-950 py-24 relative overflow-hidden">
        <div className="absolute -top-8 -left-8 text-[12rem] sm:text-[18rem] font-black leading-none select-none pointer-events-none text-white/[0.02]">WHY</div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <Reveal>
              <p className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase mb-6">Why AuraMetis</p>
              <blockquote className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-snug mb-6">
                "We don't guess. We measure, iterate, and report — every single week."
              </blockquote>
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-8">Every number below is pulled from live client campaigns and cloud monitoring dashboards. No averages from cherry-picked months.</p>
              <motion.button whileHover={{ x: 5 }} onClick={() => navigate("/contact")} className="text-ngt-blue font-black text-sm border-b border-ngt-blue pb-0.5">Talk to an Expert →</motion.button>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="space-y-8">
                {whyUs.map((w, i) => (
                  <motion.div key={i} whileHover={{ x: 6 }} className="flex items-start gap-5 border-b border-slate-800 pb-8 last:border-0 last:pb-0 cursor-default group">
                    <span className="text-2xl sm:text-3xl font-black text-ngt-blue w-20 flex-shrink-0 group-hover:text-white transition-colors">{w.stat}</span>
                    <div>
                      <div className="text-sm font-bold text-white mb-1">{w.label}</div>
                      <div className="text-xs text-slate-500 leading-relaxed">{w.detail}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── PROCESS: Pill timeline ── */}
      <section className="py-20 bg-white dark:bg-ngt-dark">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-[2px] bg-ngt-blue" />
              <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase">How We Work</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-14">
              Five phases. One outcome.
            </h2>
          </Reveal>
          <div className="space-y-6">
            {processSteps.map((s, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <motion.div whileHover={{ x: 8 }} className="flex items-start gap-5 sm:gap-8 cursor-default group">
                  <div className="flex-shrink-0 w-14 sm:w-16">
                    <div className="h-10 sm:h-12 rounded-full bg-ngt-blue/10 dark:bg-ngt-blue/20 border-2 border-ngt-blue/20 group-hover:border-ngt-blue group-hover:bg-ngt-blue/20 transition-all flex items-center justify-center">
                      <span className="text-xs font-black text-ngt-blue font-mono">{s.num}</span>
                    </div>
                  </div>
                  <div className="flex-1 pt-1.5 border-b border-slate-100 dark:border-slate-800 pb-6">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-xl">{s.icon}</span>
                      <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">{s.title}</h3>
                      <span className="text-xs font-bold text-ngt-blue bg-ngt-blue/10 px-2.5 py-0.5 rounded-full">{s.tag}</span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-5 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-6 h-[2px] bg-ngt-blue" />
                  <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase">Case Studies</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Growth we've engineered.</h2>
              </div>
              <motion.button whileHover={{ x: 4 }} onClick={() => navigate("/projects")} className="text-ngt-blue font-black text-sm border-b border-ngt-blue pb-0.5">All Projects →</motion.button>
            </div>
          </Reveal>
          <div className="space-y-4">
            {demoProjects.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <motion.div whileHover={{ x: 5 }} className="group rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:border-ngt-blue transition-all duration-300 cursor-default">
                  <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr]">
                    <div className="h-32 sm:h-full sm:min-h-[130px] bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center relative overflow-hidden">
                      <span className="text-4xl group-hover:scale-110 transition-transform duration-500 relative z-10">{p.icon}</span>
                      <div className="absolute top-2 left-2 px-2 py-0.5 bg-ngt-blue text-white text-xs font-black rounded uppercase tracking-widest">{p.category}</div>
                      <motion.div className="absolute inset-0 bg-ngt-blue/85 flex items-center justify-center" initial={{ opacity: 0 }} whileHover={{ opacity: 1 }} transition={{ duration: 0.25 }}>
                        <span className="text-white font-black text-sm text-center px-2">{p.result}</span>
                      </motion.div>
                    </div>
                    <div className="p-5 sm:p-7">
                      <h3 className="text-base font-black text-slate-900 dark:text-white mb-1.5">{p.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-3">{p.desc}</p>
                      <div className="flex flex-wrap gap-1.5">{p.tags.map(t => <span key={t} className="px-2 py-0.5 text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded">{t}</span>)}</div>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-24 bg-white dark:bg-ngt-dark overflow-hidden">
        <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.3 }} className="absolute top-0 left-0 right-0 h-[2px] bg-ngt-blue origin-left" />
        <div className="absolute right-0 bottom-0 select-none pointer-events-none overflow-hidden">
          <p className="text-[clamp(48px,11vw,140px)] font-black leading-none tracking-tighter" style={{ color: "transparent", WebkitTextStroke: "1px rgba(37,99,235,0.05)" }}>GROW</p>
        </div>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          <div className="max-w-2xl">
            <Reveal>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-6 h-[2px] bg-ngt-blue" />
                <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase">Get Started</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white leading-tight tracking-tight mb-4">Stop leaving rankings on the table.</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-md mb-9">Free 30-minute session. We'll show you exactly what's holding your SEO back and what your cloud is costing you unnecessarily.</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => navigate("/contact")} className="group relative overflow-hidden px-7 py-2.5 bg-ngt-blue text-white font-bold text-sm rounded-lg">
                  <motion.span className="absolute inset-0 bg-slate-900 rounded-lg" initial={{ x: "-100%" }} whileHover={{ x: 0 }} transition={{ duration: 0.26 }} />
                  <span className="relative z-10">Book Free Audit →</span>
                </motion.button>
                <motion.button whileHover={{ scale: 1.03 }} onClick={() => navigate("/projects")} className="px-7 py-2.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-sm rounded-lg hover:border-ngt-blue hover:text-ngt-blue dark:hover:border-ngt-blue dark:hover:text-ngt-blue transition-colors">View Case Studies</motion.button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

// ════════════════════════════════════════════════════════════════
// DESIGN 5 — "BENTO GRID"
// Concept: Modern bento-box grid layout. No traditional sections.
// Hero: Full-width with a bento-style stats + visual grid beside heading
// Features: Mosaic/masonry grid — different card sizes for visual rhythm
// Why Us: Large-format feature blocks with diagonal accent
// Process: Connected numbered steps with animated fill line
// ════════════════════════════════════════════════════════════════
export const Design5: React.FC = () => {
  const navigate = useNavigate();
  const [activeProc, setActiveProc] = useState<number | null>(null);
  const [hovBento, setHovBento] = useState<number | null>(null);

  return (
    <div className="pt-24 pb-20 animate-in fade-in duration-500 bg-white dark:bg-ngt-dark min-h-screen overflow-x-hidden">

      {/* ── HERO: Bento-grid layout ── */}
      <section className="min-h-screen flex flex-col justify-center bg-white dark:bg-ngt-dark px-6 sm:px-10 lg:px-12 py-16">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 mb-8">
            <div className="w-6 h-[2px] bg-ngt-blue" />
            <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase">AuraMetis · SEO & Cloud</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
            {/* Left: heading + CTA */}
            <div>
              <h1 className="text-[2.2rem] sm:text-[3.2rem] lg:text-[4.2rem] font-black text-slate-900 dark:text-white leading-[0.93] tracking-tight mb-6">
                {["Rank first.", "Stay live.", "Grow forever."].map((line, i) => (
                  <span key={i} className="block overflow-hidden">
                    <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.08 + i * 0.13, ease: [0.16, 1, 0.3, 1] }}
                      className={`block ${i === 1 ? "text-ngt-blue" : i === 2 ? "text-slate-400 dark:text-slate-600 italic font-light" : ""}`}>
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
                className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm mb-8">
                AuraMetis combines SEO mastery and cloud engineering to build businesses that can't be ignored — online or at scale.
              </motion.p>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="flex flex-wrap gap-3">
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => navigate("/contact")}
                  className="group relative overflow-hidden px-6 py-2.5 bg-ngt-blue text-white font-bold text-sm rounded-lg">
                  <motion.span className="absolute inset-0 bg-slate-900 rounded-lg" initial={{ y: "100%" }} whileHover={{ y: 0 }} transition={{ duration: 0.26 }} />
                  <span className="relative z-10">Free Audit →</span>
                </motion.button>
                <motion.button whileHover={{ scale: 1.03 }} onClick={() => navigate("/projects")}
                  className="px-6 py-2.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-sm rounded-lg hover:border-ngt-blue hover:text-ngt-blue dark:hover:border-ngt-blue dark:hover:text-ngt-blue transition-colors">
                  View Work
                </motion.button>
              </motion.div>
            </div>

            {/* Right: bento stat grid */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.8 }}
              className="grid grid-cols-2 gap-3">
              {/* Big stat */}
              <motion.div whileHover={{ scale: 1.02 }} className="col-span-2 p-5 rounded-xl bg-ngt-blue text-white cursor-default">
                <div className="text-3xl font-black mb-1">340%</div>
                <div className="text-xs font-bold text-white/80">Average organic traffic growth in 6 months</div>
              </motion.div>
              {[
                { val: "99.9%", lab: "Cloud Uptime", bg: "bg-slate-100 dark:bg-slate-800" },
                { val: "50+", lab: "Deployments", bg: "bg-slate-100 dark:bg-slate-800" },
                { val: "4.9★", lab: "Rating", bg: "bg-slate-900 dark:bg-slate-950 text-white" },
                { val: "<2s", lab: "Avg Load Time", bg: "bg-slate-100 dark:bg-slate-800" },
              ].map((m, i) => (
                <motion.div key={i} whileHover={{ scale: 1.03 }} className={`p-4 rounded-xl cursor-default ${m.bg}`}>
                  <div className={`text-xl font-black text-ngt-blue`}>{m.val}</div>
                  <div className={`text-xs mt-0.5 font-medium ${i === 2 ? "text-slate-400" : "text-slate-500 dark:text-slate-400"}`}>{m.lab}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FEATURES: Bento/mosaic grid ── */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-[2px] bg-ngt-blue" />
              <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase">Services</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-10">A complete growth engine.</h2>
          </Reveal>
          {/* Bento grid — irregular sizes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
            {seoFeatures.map((f, i) => (
              <Reveal key={i} delay={i * 0.06} className={i === 0 || i === 5 ? "lg:col-span-2" : ""}>
                <motion.div
                  onHoverStart={() => setHovBento(i)}
                  onHoverEnd={() => setHovBento(null)}
                  whileHover={{ y: -4 }}
                  className="h-full p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-ngt-dark hover:border-ngt-blue transition-all duration-300 cursor-default group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <motion.span animate={{ scale: hovBento === i ? 1.15 : 1, rotate: hovBento === i ? 5 : 0 }} className="text-3xl block">{f.icon}</motion.span>
                    <span className="text-xs font-black text-ngt-blue bg-ngt-blue/10 px-2.5 py-1 rounded-full">{f.sub}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
                  <motion.div animate={{ width: hovBento === i ? 40 : 0 }} transition={{ duration: 0.28 }} className="h-0.5 bg-ngt-blue mt-4 rounded-full" />
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US: Large feature blocks ── */}
      <section className="py-20 bg-white dark:bg-ngt-dark">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-[2px] bg-ngt-blue" />
              <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase">Why AuraMetis</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-12">The numbers speak first.</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {whyUs.map((w, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <motion.div whileHover={{ borderColor: "var(--ngt-blue)", y: -3 }}
                  className="p-8 sm:p-10 rounded-2xl border border-slate-200 dark:border-slate-700 transition-all duration-300 cursor-default group">
                  <div className="text-[3rem] sm:text-[4rem] font-black text-ngt-blue leading-none tracking-tight mb-3">{w.stat}</div>
                  <div className="w-8 h-0.5 bg-slate-200 dark:bg-slate-700 group-hover:bg-ngt-blue transition-colors mb-3" />
                  <div className="text-base font-black text-slate-900 dark:text-white mb-2">{w.label}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{w.detail}</div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS: Connected numbered steps ── */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-[2px] bg-ngt-blue" />
              <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase">Process</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-14">
              How we get you there.
            </h2>
          </Reveal>
          <div className="border-t border-slate-200 dark:border-slate-800">
            {processSteps.map((s, i) => {
              const isOpen = activeProc === i;
              return (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="border-b border-slate-200 dark:border-slate-800 overflow-hidden">
                    <motion.button onClick={() => setActiveProc(isOpen ? null : i)} className="w-full flex items-center gap-4 py-5 text-left group">
                      <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center border-2 transition-all duration-300 ${isOpen ? "bg-ngt-blue border-ngt-blue" : "border-slate-300 dark:border-slate-600 group-hover:border-ngt-blue"}`}>
                        <span className={`text-xs font-black font-mono ${isOpen ? "text-white" : "text-slate-500 dark:text-slate-400"}`}>{s.num}</span>
                      </div>
                      <span className={`text-sm sm:text-base font-black flex-1 transition-colors ${isOpen ? "text-ngt-blue" : "text-slate-900 dark:text-white"}`}>{s.title}</span>
                      <span className="text-xs text-slate-400 hidden sm:block">{s.tag}</span>
                      <motion.span animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: 0.26 }} className={`text-sm transition-colors ${isOpen ? "text-ngt-blue" : "text-slate-300 dark:text-slate-700 group-hover:text-ngt-blue"}`}>→</motion.span>
                    </motion.button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                          <div className="pl-12 pb-7 flex items-start gap-4">
                            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 280 }} className="text-2xl">{s.icon}</motion.span>
                            <div>
                              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{s.desc}</p>
                              <motion.div initial={{ width: 0 }} animate={{ width: 36 }} transition={{ duration: 0.4 }} className="h-0.5 bg-ngt-blue mt-4 rounded-full" />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section className="py-20 bg-white dark:bg-ngt-dark">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-5 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-6 h-[2px] bg-ngt-blue" />
                  <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase">Portfolio</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Live projects, real results.</h2>
              </div>
              <motion.button whileHover={{ x: 4 }} onClick={() => navigate("/projects")} className="text-ngt-blue font-black text-sm border-b border-ngt-blue pb-0.5">All Projects →</motion.button>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {demoProjects.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <motion.div whileHover={{ y: -4 }} className="group rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:border-ngt-blue transition-all duration-300 cursor-default">
                  <div className="h-36 sm:h-44 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center relative">
                    <span className="text-5xl group-hover:scale-110 transition-transform duration-500 relative z-10">{p.icon}</span>
                    <div className="absolute inset-0 flex items-start justify-between p-3">
                      <span className="text-xs font-black text-ngt-blue bg-white dark:bg-ngt-dark border border-ngt-blue/20 px-2.5 py-1 rounded-full">{p.category}</span>
                      <span className="text-xs font-black text-white bg-ngt-blue px-2.5 py-1 rounded-full">{p.result}</span>
                    </div>
                    <motion.div className="absolute inset-0 bg-ngt-blue/90 flex items-center justify-center" initial={{ opacity: 0 }} whileHover={{ opacity: 1 }} transition={{ duration: 0.28 }}>
                      <span className="text-white font-black text-xl">{p.result}</span>
                    </motion.div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-base font-black text-slate-900 dark:text-white mb-1.5">{p.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-3">{p.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map(t => <span key={t} className="px-2 py-0.5 text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded">{t}</span>)}
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-24 bg-white dark:bg-ngt-dark overflow-hidden">
        <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.3 }} className="absolute top-0 left-0 right-0 h-[2px] bg-ngt-blue origin-left" />
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="max-w-2xl">
            <Reveal>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-6 h-[2px] bg-ngt-blue" />
                <span className="text-xs font-black tracking-[0.3em] text-ngt-blue uppercase">Get Started</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-4">
                Your next breakthrough is one audit away.
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-md mb-9">
                30-minute free session. We'll audit your search visibility and cloud health — and hand you a real roadmap, no strings.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => navigate("/contact")} className="group relative overflow-hidden px-7 py-2.5 bg-ngt-blue text-white font-bold text-sm rounded-lg">
                  <motion.span className="absolute inset-0 bg-slate-900 rounded-lg" initial={{ x: "-100%" }} whileHover={{ x: 0 }} transition={{ duration: 0.26 }} />
                  <span className="relative z-10">Book Free Session →</span>
                </motion.button>
                <motion.button whileHover={{ scale: 1.03 }} onClick={() => navigate("/projects")} className="px-7 py-2.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-sm rounded-lg hover:border-ngt-blue hover:text-ngt-blue dark:hover:border-ngt-blue dark:hover:text-ngt-blue transition-colors">View Case Studies</motion.button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// DEFAULT EXPORT — swap Design1 → Design2/3/4/5 to preview
// ─────────────────────────────────────────────────────────────
const SEODevp: React.FC = () => <Design5 />;
export default SEODevp;
import React, { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";


function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>
      {children}
    </motion.div>
  );
}

// Animated orbit diagram
function OrbitDiagram() {
  return (
    <div className="relative w-full h-80 sm:h-96 flex items-center justify-center">
      <svg viewBox="0 0 400 400" className="w-full max-w-md">
        <defs>
          <filter id="glow5">
            <feGaussianBlur stdDeviation="4" result="cb" />
            <feMerge><feMergeNode in="cb" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Orbit rings */}
        {[60, 110, 160].map((r, i) => (
          <circle key={r} cx="200" cy="200" r={r} fill="none"
            stroke={i === 0 ? "#2563eb" : i === 1 ? "#f97316" : "#2563eb"}
            strokeWidth="1" strokeDasharray="6 6" opacity="0.3" />
        ))}

        {/* Orbit nodes */}
        {[
          { r: 60, startAngle: 0, color: "#3b82f6", label: "CI/CD" },
          { r: 110, startAngle: 60, color: "#f97316", label: "Monitor" },
          { r: 160, startAngle: 120, color: "#3b82f6", label: "Scale" },
        ].map(({ r, startAngle, color, label }, i) => (
          <motion.g key={i}
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 8 + i * 4, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "200px 200px" }}>
            <motion.circle
              cx={200 + r}
              cy={200}
              r="10"
              fill={color}
              filter="url(#glow5)"
              opacity="0.9"
            />
            <text x={200 + r} y={200 + 3} textAnchor="middle" fill="white" fontSize="6" fontWeight="700">{label}</text>
          </motion.g>
        ))}

        {/* Center server core */}
        <motion.circle cx="200" cy="200" r="30" fill="none" stroke="#2563eb" strokeWidth="2"
          animate={{ r: [30, 35, 30] }} transition={{ duration: 3, repeat: Infinity }} filter="url(#glow5)" />
        <circle cx="200" cy="200" r="22" fill="#2563eb" opacity="0.9" />
        <text x="200" y="196" textAnchor="middle" fill="white" fontSize="7" fontWeight="800">INFRA</text>
        <text x="200" y="207" textAnchor="middle" fill="#93c5fd" fontSize="6">CORE</text>

        {/* Labels at outer positions */}
        {[
          { x: 200, y: 20, t: "Architecture" },
          { x: 380, y: 140, t: "Deployment" },
          { x: 340, y: 360, t: "Monitoring" },
          { x: 60, y: 360, t: "Scaling" },
          { x: 20, y: 140, t: "Security" },
        ].map((l, i) => (
          <motion.text key={i} x={l.x} y={l.y} textAnchor="middle"
            fill="#94a3b8" fontSize="9" fontWeight="600"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.3 + i * 0.15 }}>
            {l.t}
          </motion.text>
        ))}
      </svg>
    </div>
  );
}

const CloudInfra: React.FC = () => {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const [activeProcess, setActiveProcess] = useState(0);

  return (
    <div className="min-h-screen bg-white dark:bg-[#040810] overflow-x-hidden">

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-screen pt-20 overflow-hidden">
        <div className="absolute top-1/2 -translate-y-1/2 -right-32 w-[600px] h-[600px] pointer-events-none opacity-[0.04] dark:opacity-[0.08]">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="absolute inset-0 rounded-full border border-blue-600 dark:border-blue-400"
              style={{ transform: `scale(${0.4 + i * 0.2})` }} />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 lg:px-20 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-5rem)]">

          {/* LEFT: Text content */}
          <div>
            <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
              className="flex items-center gap-3 mb-10">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-orange-500 dark:text-orange-400">Cloud Infrastructure & DevOps</span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-[3.25rem] font-black tracking-tight leading-[1.05] text-slate-900 dark:text-white mb-6">
              Reliable<br />
              <span className="text-blue-600 dark:text-blue-400">Infrastructure,</span><br />
              Seamless<br />
              <span className="text-orange-500 dark:text-orange-400">Delivery</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }}
              className="text-base text-slate-500 dark:text-slate-400 leading-relaxed mb-8 max-w-lg">
              Build, deploy, and scale applications with confidence. Our DevOps expertise ensures faster release cycles, high availability, and operational efficiency.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 }}
              className="flex flex-wrap gap-3 mb-10">
              <button onClick={() => navigate("/contact")}
                className="px-7 py-3 rounded-sm text-sm font-bold tracking-wide bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 text-white transition-all duration-200 shadow-lg shadow-blue-600/25 hover:-translate-y-0.5">
                Get Started
              </button>
              <button onClick={() => navigate("/contact")}
                className="px-7 py-3 rounded-sm text-sm font-bold tracking-wide border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white dark:hover:bg-orange-500 dark:hover:text-white transition-all duration-200">
                Explore Solutions
              </button>
            </motion.div>

            {/* Stats row */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.58 }}
              className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-8">
              {[["99.9%", "Uptime"], ["10×", "Faster"], ["40%", "Savings"], ["< 1hr", "Recovery"]].map(([n, l]) => (
                <div key={l}>
                  <p className="text-xl font-black text-blue-600 dark:text-blue-400">{n}</p>
                  <p className="text-[9px] font-bold tracking-widest uppercase text-slate-400 dark:text-slate-600">{l}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Orbit diagram */}
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}>
            <OrbitDiagram />
          </motion.div>
        </div>
      </section>

      {/* ── WHY US — Newspaper column grid ── */}
      <section className="px-5 sm:px-10 lg:px-20 py-24 bg-slate-50 dark:bg-slate-900/30 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto">
          <FadeUp className="mb-14">
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-blue-600 dark:text-orange-400 block mb-2">Why Choose Us</span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              Why Choose Us for <span className="text-blue-600 dark:text-blue-400">DevOps & Cloud</span>
            </h2>
          </FadeUp>

          {/* Newspaper-style multi-column */}
          <div className="columns-1 sm:columns-2 lg:columns-4 gap-8 space-y-0">
            {[
              { n: "01", t: "End-to-End Cloud Expertise", b: "From architecture to deployment, we own your infrastructure fully. One team. No handoffs. Complete accountability.", color: "blue" },
              { n: "02", t: "Faster Time-to-Market", b: "CI/CD pipelines reduce deployment from weeks to hours. Continuous delivery means your product ships daily.", color: "orange" },
              { n: "03", t: "Reliability & Security", b: "Resilient, scalable, security-hardened infrastructure from day one. Multi-zone redundancy and automated failover.", color: "blue" },
              { n: "04", t: "Automation & Monitoring", b: "Automated workflows with real-time monitoring, dashboards, and proactive alerting — 24/7 without manual effort.", color: "orange" },
            ].map((item, i) => (
              <FadeUp key={i} delay={i * 0.08} className="break-inside-avoid mb-8">
                <div className="group cursor-default">
                  <div className={`w-8 h-0.5 mb-4 transition-all duration-300 group-hover:w-16 ${item.color === "blue" ? "bg-blue-600 dark:bg-blue-400" : "bg-orange-500 dark:bg-orange-400"}`} />
                  <span className={`text-[10px] font-bold tracking-[0.2em] uppercase block mb-2 ${item.color === "blue" ? "text-blue-600 dark:text-blue-400" : "text-orange-500 dark:text-orange-400"}`}>{item.n}</span>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white mb-3 leading-snug">{item.t}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.b}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS — Interactive horizontal tab selector ── */}
      <section className="px-5 sm:px-10 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto">
          <FadeUp className="mb-14">
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-orange-500 dark:text-orange-400 block mb-2">Our Process</span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              Our DevOps & <span className="text-blue-600 dark:text-blue-400">Cloud Process</span>
            </h2>
          </FadeUp>

          {/* Tab selectors */}
          <FadeUp delay={0.08} className="flex gap-0 mb-0 border border-slate-200 dark:border-slate-700 rounded-sm overflow-hidden w-full">
            {[
              { n: "01", t: "Plan" }, { n: "02", t: "Build" }, { n: "03", t: "Monitor" }, { n: "04", t: "Scale" }
            ].map((p, i) => (
              <button key={i} onClick={() => setActiveProcess(i)}
                className={`flex-1 py-4 px-3 text-center transition-all duration-200 border-r last:border-r-0 border-slate-200 dark:border-slate-700 ${activeProcess === i ? "bg-blue-600 dark:bg-blue-500 text-white" : "bg-white dark:bg-transparent text-slate-500 dark:text-slate-500 hover:bg-blue-50 dark:hover:bg-blue-950/20 hover:text-blue-600 dark:hover:text-blue-400"}`}>
                <span className="block text-[9px] font-bold tracking-widest uppercase mb-0.5 opacity-60">{p.n}</span>
                <span className="text-xs font-bold">{p.t}</span>
              </button>
            ))}
          </FadeUp>

          {/* Process content */}
          <motion.div key={activeProcess} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-t-0 border-slate-200 dark:border-slate-700 rounded-b-sm overflow-hidden">

            {/* Image */}
            <div className="relative min-h-[260px]">
              <img src={[
                "./assets/CloudDev1.jfif",
                "./assets/CloudDev2.jfif",
                "./assets/CloudDev3.jfif",
                "./assets/CloudDev3.jfif",
              ][activeProcess]} alt="" className="w-full h-full object-cover absolute inset-0" />
              <div className="absolute inset-0 bg-blue-900/50" />
              <div className="absolute bottom-6 left-6">
                <span className="text-6xl font-black text-white/20">{String(activeProcess + 1).padStart(2, "0")}</span>
              </div>
            </div>

            {/* Text */}
            <div className="p-10 bg-white dark:bg-[#040810]">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-600 dark:text-orange-400 block mb-3">
                Phase {String(activeProcess + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-black tracking-tight text-slate-900 dark:text-white mb-4">
                {["Architecture & Planning", "CI/CD Pipeline Setup", "Monitoring & Maintenance", "Optimize & Scale"][activeProcess]}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                {[
                  "Assess requirements and design scalable, secure cloud infrastructure tailored to your workload and growth trajectory.",
                  "Automate build, test, and deployment workflows for speed and accuracy. Every commit triggers a verified, safe deployment.",
                  "Real-time alerts, performance monitoring, and proactive issue resolution. Full visibility, 24/7, before users feel impact.",
                  "Continuous improvement and auto-scaling of resources as traffic grows. Your infrastructure evolves alongside your product.",
                ][activeProcess]}
              </p>
              <div className="flex items-center gap-4">
                <button onClick={() => navigate("/contact")}
                  className="px-5 py-2.5 rounded-sm text-xs font-bold tracking-wide bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 text-white transition-all duration-200 hover:-translate-y-0.5">
                  Learn More →
                </button>
                {activeProcess < 3 && (
                  <button onClick={() => setActiveProcess(activeProcess + 1)}
                    className="text-xs font-bold text-slate-400 dark:text-slate-600 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    Next Phase →
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── KEY OFFERINGS + VALUE — Dark section ── */}
      <section className="bg-slate-900 dark:bg-[#020608] py-24 px-5 sm:px-10 lg:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Offerings */}
          <FadeUp>
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-orange-400 block mb-3">Solutions</span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-10">
              DevOps Solutions <span className="text-blue-400">We Deliver</span>
            </h2>
            <div className="space-y-0 divide-y divide-white/05">
              {[
                ["Cloud Infrastructure Setup", "AWS · GCP · Azure"],
                ["CI/CD Pipelines", "GitHub Actions · Jenkins · GitLab"],
                ["Infrastructure as Code", "Terraform · Pulumi · Ansible"],
                ["Monitoring & Logging", "Prometheus · Grafana · ELK"],
                ["Disaster Recovery & HA", "Multi-zone · < 1hr RTO"],
              ].map(([title, tech], i) => (
                <motion.div key={i} whileHover={{ x: 8 }} transition={{ duration: 0.2 }}
                  className="group flex items-center justify-between py-5 cursor-default">
                  <div>
                    <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{tech}</p>
                  </div>
                  <span className="text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity font-bold">→</span>
                </motion.div>
              ))}
            </div>
          </FadeUp>

          {/* Value + Coming soon */}
          <FadeUp delay={0.12}>
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-blue-400 block mb-3">Impact</span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-8">
              Deliver Faster,<br /><span className="text-orange-400">Safer, Smarter</span>
            </h2>
            <div className="grid grid-cols-2 gap-3 mb-10">
              {[["10×", "Faster Deploys"], ["99.9%", "Uptime SLA"], ["< 1hr", "Recovery"], ["40%", "Cost Savings"]].map(([v, l]) => (
                <motion.div key={l} whileHover={{ scale: 1.04 }} transition={{ duration: 0.2 }}
                  className="border border-white/08 rounded-sm p-5 hover:border-blue-500/30 transition-colors">
                  <p className="text-2xl font-black text-blue-400 leading-none mb-1">{v}</p>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-slate-600">{l}</p>
                </motion.div>
              ))}
            </div>

            {/* Coming soon */}
            <div className="border border-orange-500/20 rounded-sm p-7 bg-orange-500/5">
              <motion.div animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 2.5, repeat: Infinity }}
                className="flex items-center gap-2 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                <span className="text-[10px] font-bold tracking-widest uppercase text-orange-400">Coming Soon</span>
              </motion.div>
              <h3 className="text-base font-black text-white mb-3">
                We're Preparing This Service
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Our Cloud Infrastructure & DevOps service is being finalised. Contact us today to discuss your needs and get early access.
              </p>
              <button onClick={() => navigate("/contact")}
                className="px-7 py-3 rounded-sm text-sm font-bold tracking-wide bg-orange-500 hover:bg-orange-400 text-white transition-all duration-200 shadow-lg shadow-orange-500/25 hover:-translate-y-0.5">
                Contact Us →
              </button>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
};

export default CloudInfra;
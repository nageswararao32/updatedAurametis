import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Shield, Zap, HeartHandshake, Award,
  Cpu, CheckCircle, ArrowRight,
  TrendingUp, Rocket, BadgeCheck, Layers,
} from "lucide-react";

/* ── Scroll-triggered reveal ── */
function Reveal({
  children,
  delay = 0,
  y = 30,
  x = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, x }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Feature rows data — each has a real image URL ── */
const featureRows = [
  {
    tag: "Trust & Credibility",
    title: "MSME Udyam Registered",
    body: "Officially recognised by the Government of India under the MSME Udyam initiative. This is not just a badge it means you are partnering with a transparent, legally structured, and government-certified technology enterprise committed to India's digital future.",
    stat: { value: "Govt.", sub: "Recognised" },
    icon: <BadgeCheck className="w-6 h-6" />,
    bullets: ["Government of India certified", "MSME Udyam Registration", "Transparent & accountable structure"],
    image: "./assets/Why1.jfif",
    imageAlt: "Official document signing",
  },
  {
    tag: "Partnership Model",
    title: "We stay. We grow with you.",
    body: "Most agencies invoice you and disappear. We embed ourselves into your goals and stay invested post-launch optimisation, scaling, ongoing improvements. We measure our success by your growth, not just delivery milestones.",
    stat: { value: "100%", sub: "Long-term focus" },
    icon: <HeartHandshake className="w-6 h-6" />,
    bullets: ["Post-launch support & optimisation", "Continuous improvement cycles", "Shared success metrics"],
    image: "./assets/Why2.jfif",
    imageAlt: "Team collaboration",
  },
  {
    tag: "Technology",
    title: "AI-first engineering, built in.",
    body: "AI is not an afterthought in our workflow it is a foundational design principle. Every product we build is architected to be intelligent, adaptive, and ready for the future of machine learning, automation, and data-driven decision making.",
    stat: { value: "AI", sub: "Built-in layer" },
    icon: <Cpu className="w-6 h-6" />,
    bullets: ["Machine learning integration", "Intelligent automation pipelines", "Future-proof architecture"],
    image: "./assets/Why3.jfif",
    imageAlt: "AI technology visualization",
  },
  {
    tag: "Execution Speed",
    title: "Weeks, not months.",
    body: "We have built a delivery process that is fast without being reckless. Tight sprints, clear milestones, and relentless execution you are in market faster than the competition, with production-quality, scalable code every single time.",
    stat: { value: "2×", sub: "Faster delivery" },
    icon: <Rocket className="w-6 h-6" />,
    bullets: ["Sprint-based delivery model", "Weekly progress visibility", "Production-ready at every milestone"],
    image: "./assets/Why4.jfif",
    imageAlt: "Fast development team",
  },
  {
    tag: "Security & Scale",
    title: "Enterprise-grade from day one.",
    body: "Security, performance, and scalability are designed in from the first sprint not retrofitted later. Whether you are serving 100 users or 10 million, the systems we build are engineered to handle the load without breaking.",
    stat: { value: "99.9%", sub: "Uptime target" },
    icon: <Shield className="w-6 h-6" />,
    bullets: ["Zero-compromise security design", "Horizontal scaling architecture", "Resilience & redundancy built-in"],
    image: "./assets/Why5.jfif",
    imageAlt: "Secure server infrastructure",
  },
];

const WhychooseUs: React.FC = () => {
  return (
    <div className="pt-10 md:pt-10 pb-20 animate-in fade-in duration-500 bg-ngt-light dark:bg-ngt-dark min-h-screen">

      {/* ── Section header ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 mb-16 sm:mb-20">
        <Reveal>
          <span className="inline-block text-[11px] font-bold tracking-[0.4em] uppercase
            text-ngt-blue dark:text-ngt-accent mb-3">
            Why AuraMetis
          </span>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-end">
            <h2
              className="text-slate-900 dark:text-white font-black tracking-tight leading-[1.07]"
              style={{ fontSize: "clamp(2rem, 3vw + 1rem, 3rem)" }}
            >
              Everything you need.
              <br />
              <span className="text-ngt-blue dark:text-ngt-accent">
                Nothing you don't.
              </span>
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed">
              We are not the biggest agency. We are the most committed one deeply
              invested in your long-term success, not just your next invoice.
            </p>
          </div>
        </Reveal>
      </div>

      {/* ── Alternating feature rows ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-20 sm:gap-24">
          {featureRows.map((row, i) => (
            <Reveal key={row.title} y={40} delay={0.05}>
              <div
                className={`flex flex-col gap-8 lg:gap-14 items-center
                  ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
              >

                {/* ── IMAGE CARD — the visual box ── */}
                <motion.div
                  whileHover={{
                    y: -10,
                    scale: 1.03,
                    rotateY: i % 2 === 0 ? 5 : -5,
                    rotateX: -3,
                  }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  style={{ perspective: 900, transformStyle: "preserve-3d" }}
                  className="flex-shrink-0 w-full lg:w-[340px] xl:w-[380px] cursor-default"
                >
                  <div className="relative rounded-2xl overflow-hidden
                    shadow-xl shadow-slate-200/60 dark:shadow-slate-900/60
                    border border-slate-100 dark:border-slate-800
                    hover:shadow-2xl hover:shadow-ngt-blue/10 dark:hover:shadow-ngt-accent/10
                    transition-shadow duration-300 group"
                  >
                    {/* Photo */}
                    <div className="relative h-52 sm:h-60 overflow-hidden">
                      <motion.img
                        src={row.image}
                        alt={row.imageAlt}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.06 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      />
                      {/* Image overlay — gradient bottom */}
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(to bottom, transparent 40%, rgba(15,23,42,0.65) 100%)",
                        }}
                      />
                      {/* Tag badge on image */}
                      <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full
                          bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm
                          text-[10px] font-bold tracking-[0.2em] uppercase
                          text-ngt-blue dark:text-ngt-accent
                          border border-ngt-blue/15 dark:border-ngt-accent/20">
                          <span>{row.icon}</span>
                          {row.tag}
                        </span>
                      </div>
                      {/* Stat on bottom of image */}
                      <div className="absolute bottom-3 right-3 text-right">
                        <p className="text-white font-black leading-none"
                          style={{ fontSize: "clamp(1.5rem, 2vw, 1.9rem)" }}>
                          {row.stat.value}
                        </p>
                        <p className="text-white/70 text-[10px] font-medium mt-0.5">
                          {row.stat.sub}
                        </p>
                      </div>
                    </div>

                    {/* Card bottom — accent bar */}
                    <div className="h-1 w-full bg-ngt-blue dark:bg-ngt-accent
                      scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </div>
                </motion.div>

                {/* ── TEXT CONTENT ── */}
                <div className="flex-1 min-w-0">
                  {/* Tag label */}
                  <motion.span
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="inline-block text-[11px] font-bold tracking-[0.4em] uppercase
                      text-ngt-blue dark:text-ngt-accent mb-3"
                  >
                    {row.tag}
                  </motion.span>

                  {/* Title */}
                  <motion.h3
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="text-slate-900 dark:text-white font-black tracking-tight leading-[1.1] mb-4"
                    style={{ fontSize: "clamp(1.4rem, 2vw + 0.6rem, 1.95rem)" }}
                  >
                    {row.title}
                  </motion.h3>

                  {/* Animated divider line */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: "left" }}
                    className="h-[2px] w-12 bg-ngt-blue dark:bg-ngt-accent rounded-full mb-4"
                  />

                  {/* Body */}
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, delay: 0.25 }}
                    className="text-slate-600 dark:text-slate-400 text-base leading-relaxed mb-6"
                  >
                    {row.body}
                  </motion.p>

                  {/* Bullet points */}
                  <ul className="flex flex-col gap-2.5">
                    {row.bullets.map((bullet, bi) => (
                      <motion.li
                        key={bullet}
                        initial={{ opacity: 0, x: -14 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          delay: 0.32 + bi * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex items-center gap-2.5"
                      >
                        <CheckCircle className="w-4 h-4 text-ngt-blue dark:text-ngt-accent flex-shrink-0" />
                        <span className="text-slate-700 dark:text-slate-300 text-sm font-medium">
                          {bullet}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

              </div>
            </Reveal>
          ))}
        </div>

        {/* ── Bottom CTA ── */}
        <Reveal delay={0.1} className="mt-20 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm text-white
                bg-ngt-blue dark:bg-ngt-accent
                shadow-lg shadow-blue-500/20 dark:shadow-orange-500/20
                hover:shadow-xl hover:shadow-blue-500/30 dark:hover:shadow-orange-500/28
                transition-shadow duration-300"
            >
              Start working with us
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="#services"
              whileHover={{ x: 4 }}
              className="inline-flex items-center gap-1.5 text-ngt-blue dark:text-ngt-accent
                font-semibold text-sm hover:underline underline-offset-4 transition-all"
            >
              See our services <ArrowRight className="w-3.5 h-3.5" />
            </motion.a>
          </div>
        </Reveal>
      </div>

    </div>
  );
};

export default WhychooseUs;
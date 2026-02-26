import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Project } from '../types';
import { useData } from '../context/DataContext';
import {
  Brain, Cpu, Code2, ShieldCheck, ArrowRight,
  ChevronDown, Zap, Globe, Lock, BarChart3,
  MessageSquare, Eye, Database, Workflow, CheckCircle2,
} from 'lucide-react';

/* ══════════════════════════════════════════════════════════
   CUSTOM AI SOLUTIONS PAGE
   ✓ Light mode  → bg-white, slate text
   ✓ Dark mode   → bg-[#040810], white text
   ✓ Accent: blue-600 (primary) · orange-500 (highlight)
   ✓ Framer Motion scroll animations + hover effects
══════════════════════════════════════════════════════════ */

const FadeUp = ({ children, delay = 0 }: any) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
};

const Stagger = ({ children, delay = 0 }: any) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div ref={ref} initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: delay } } }}>
      {children}
    </motion.div>
  );
};

const SI = ({ children }: any) => (
  <motion.div variants={{
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
  }}>{children}</motion.div>
);

const Eyebrow = ({ children }: { children: string }) => (
  <div className="flex items-center gap-3 mb-3">
    <span className="block w-5 h-0.5 bg-orange-500" />
    <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-blue-600 dark:text-blue-400">
      {children}
    </span>
  </div>
);

/* ════════════════════════════════════════
   ROOT
════════════════════════════════════════ */
const AIDevp = () => {
  const { projects } = useData();
  const aiProjects = projects.filter(
    p => (p.category === 'AI Chatbot' || p.category === 'Machine Learning') && p.isVisible
  );
  return (
    <div className="bg-white dark:bg-[#040810] min-h-screen overflow-hidden pt-20">
      <HeroSection />
      <CapabilitiesSection />
      <WhySection />
      <ProcessSection />
      <ProjectsSection aiProjects={aiProjects} />
      <CtaSection />
    </div>
  );
};

/* ════════════════════════════════════════
   1. HERO
════════════════════════════════════════ */
const HeroSection = () => {
  const navigate = useNavigate();

  const STATS = [
    { v: '150+', l: 'AI Systems Built'  },
    { v: '97%',  l: 'Client Retention'  },
    { v: '18',   l: 'Industries Served' },
    { v: '72h',  l: 'First Prototype'   },
  ];

  const CHIPS = [
    { icon: Brain,       label: 'Custom LLM Fine-tuning',  sub: 'Your data · Your domain'  },
    { icon: Workflow,    label: 'Agentic AI Pipelines',    sub: 'Multi-step automation'     },
    { icon: Eye,         label: 'Computer Vision Systems', sub: 'Real-time detection'       },
    { icon: BarChart3,   label: 'Predictive Analytics',    sub: 'Demand · Risk models'      },
  ];

  return (
    <section className="relative pt-20 min-h-[92vh] flex flex-col justify-between overflow-hidden bg-white dark:bg-[#040810]">

      {/* grid texture */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(37,99,235,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(37,99,235,0.04) 1px,transparent 1px)',
          backgroundSize: '56px 56px',
        }} />

      {/* glow */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle,rgba(37,99,235,0.15) 0%,transparent 70%)' }} />

      {/* top bar */}
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 border-b border-slate-200 dark:border-white/8 px-5 sm:px-10 lg:px-16 py-4 flex justify-between items-center">
        <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-slate-400 dark:text-white/30">AuraMetis</span>
        <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-slate-400 dark:text-white/30 hidden sm:block">Custom AI Solutions</span>
        <span className="text-[10px] font-mono text-slate-300 dark:text-white/20">2026</span>
      </motion.div>

      {/* main */}
      <div className="relative z-10 flex-1 flex items-center px-5 sm:px-10 lg:px-16 py-14">
        <div className="max-w-7xl w-full mx-auto grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT */}
          <div>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-3 mb-5">
              <span className="block w-5 h-0.5 bg-orange-500" />
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-blue-600 dark:text-blue-400">
                Bespoke AI Systems
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-[3.2rem] font-black leading-[1.05] tracking-tight text-slate-900 dark:text-white mb-6">
              AI Built{' '}
              <span className="text-blue-600 dark:text-blue-400">Exactly</span><br />
              For Your Business.
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed mb-9 max-w-md">
              No off-the-shelf models. No generic pipelines. We engineer custom AI
              systems from the ground up — trained on your data, aligned to your
              goals, and built to compound value over time.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-3">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 8px 28px rgba(37,99,235,0.35)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 text-white font-bold text-sm tracking-wide transition-all shadow-md shadow-blue-600/20">
                Start a Project <ArrowRight size={14} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, borderColor: '#2563eb', color: '#2563eb' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-slate-300 dark:border-white/20 text-slate-700 dark:text-orange-400 font-bold text-sm tracking-wide transition-all">
                View Our Work
              </motion.button>
            </motion.div>
          </div>

          {/* RIGHT chips */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="flex flex-col gap-3">
            {CHIPS.map(({ icon: Icon, label, sub }, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.65 + i * 0.1 }}
                whileHover={{ x: -6, boxShadow: '0 4px 20px rgba(37,99,235,0.12)' }}
                className="flex items-center gap-4 px-5 py-4 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] transition-all cursor-default group">
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.12 }}
                  className="w-9 h-9 rounded-lg bg-blue-600/8 dark:bg-blue-400/10 flex items-center justify-center shrink-0 group-hover:bg-blue-600/15 transition-colors">
                  <Icon size={17} className="text-blue-600 dark:text-blue-400" />
                </motion.div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white leading-none mb-1">{label}</p>
                  <p className="text-[11px] text-slate-400 dark:text-white/35">{sub}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* stats strip */}
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="relative z-10 border-t border-slate-200 dark:border-white/8 px-5 sm:px-10 lg:px-16 py-5 flex flex-wrap gap-8 sm:gap-16">
        {STATS.map(({ v, l }) => (
          <motion.div key={l} whileHover={{ y: -3 }} className="cursor-default">
            <span className="block text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-none">{v}</span>
            <span className="text-[11px] text-slate-400 dark:text-white/35 uppercase tracking-wider">{l}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

/* ════════════════════════════════════════
   2. CAPABILITIES — accordion
════════════════════════════════════════ */
const CAPABILITIES = [
  { icon: Brain,         tag: '01', title: 'Large Language Model Development',   summary: 'Custom fine-tuned LLMs and RAG systems trained on your proprietary data.',              detail: 'We architect, fine-tune, and deploy LLMs that speak your brand voice, understand your domain, and integrate securely. From LoRA fine-tuning to full RAG pipelines with your knowledge base.',                                                       tech: ['OpenAI Fine-tuning','LangChain','Pinecone','Claude API','Llama 3'] },
  { icon: Workflow,      tag: '02', title: 'Agentic AI & Workflow Automation',   summary: 'Multi-step AI agents that reason, plan, and execute complex tasks autonomously.',       detail: 'Autonomous agents that browse, write code, call APIs, and coordinate workflows — reducing repetitive work and unlocking productivity at scale. Fully auditable with human-in-the-loop checkpoints.',                                              tech: ['AutoGen','CrewAI','LangGraph','FastAPI','Celery'] },
  { icon: Eye,           tag: '03', title: 'Computer Vision Systems',            summary: 'Real-time object detection, OCR, and visual quality inspection pipelines.',              detail: 'From edge-deployed defect detection on manufacturing lines to retail video analytics. Our CV systems are optimised for your hardware, lighting, and accuracy targets — not just benchmarks.',                                                    tech: ['YOLOv9','PyTorch','OpenCV','TensorRT','ONNX'] },
  { icon: BarChart3,     tag: '04', title: 'Predictive Analytics & Forecasting', summary: 'Time-series models, demand forecasting, and churn prediction at production scale.',     detail: 'Forecasting systems combining classical statistics with gradient boosting and neural architectures tuned to your data seasonality, external signals, and business constraints.',                                                                  tech: ['XGBoost','Prophet','TFT','MLflow','SageMaker'] },
  { icon: MessageSquare, tag: '05', title: 'Conversational AI & NLP',            summary: 'Intent-aware chatbots and NLP pipelines for customer service and internal tools.',       detail: 'Multi-turn dialogue systems with entity extraction and seamless human handoff. Our NLP pipelines handle classification, summarisation, and extraction tasks across all major languages.',                                                        tech: ['spaCy','Transformers','Rasa','Twilio','Zendesk API'] },
  { icon: Database,      tag: '06', title: 'Data Engineering & MLOps',           summary: 'Production-grade data pipelines, model registries, and drift monitoring.',               detail: 'End-to-end pipelines from raw ingestion to feature stores, experiment tracking, and auto-retraining loops so your models stay accurate over time.',                                                                                               tech: ['Airflow','dbt','Feast','MLflow','Prometheus'] },
];

const CapabilitiesSection = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 sm:py-28 bg-white dark:bg-[#040810]">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-16">
        <FadeUp>
          <Eyebrow>What We Build</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">
            Six Custom AI Capabilities
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mb-14">
            Every engagement is greenfield — we scope, architect, and engineer to your exact requirements.
          </p>
        </FadeUp>

        <div className="divide-y divide-slate-200 dark:divide-white/8">
          {CAPABILITIES.map((cap, i) => {
            const isOpen = open === i;
            return (
              <FadeUp key={i} delay={i * 0.06}>
                <div>
                  <motion.button
                    onClick={() => setOpen(isOpen ? null : i)}
                    whileHover={{ paddingLeft: isOpen ? undefined : '0.5rem' }}
                    className="w-full flex items-center gap-5 py-5 text-left transition-all group rounded-lg px-1">
                    <span className="text-[11px] font-mono text-slate-300 dark:text-white/20 w-6 shrink-0">{cap.tag}</span>

                    <motion.div
                      animate={{ rotate: isOpen ? 8 : 0, scale: isOpen ? 1.1 : 1 }}
                      transition={{ duration: 0.3 }}
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors"
                      style={{ background: isOpen ? 'rgba(37,99,235,0.12)' : 'rgba(37,99,235,0.06)' }}>
                      <cap.icon size={17}
                        className={isOpen ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-white/40 group-hover:text-blue-600 dark:group-hover:text-blue-400'} />
                    </motion.div>

                    <div className="flex-1 min-w-0">
                      <p className={`text-sm sm:text-base font-bold tracking-tight transition-colors ${isOpen ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400'}`}>
                        {cap.title}
                      </p>
                      <AnimatePresence>
                        {!isOpen && (
                          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="text-xs text-slate-400 dark:text-white/30 mt-0.5 hidden sm:block truncate">
                            {cap.summary}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                      <ChevronDown size={16} className="text-slate-400 dark:text-white/25 shrink-0" />
                    </motion.div>
                  </motion.button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden">
                        <div className="pb-7 pl-[3.5rem] grid sm:grid-cols-[1fr_auto] gap-6 items-start">
                          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl">
                            {cap.detail}
                          </p>
                          <div className="flex flex-wrap gap-2 sm:justify-end">
                            {cap.tech.map(t => (
                              <span key={t}
                                className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-blue-600 dark:text-blue-300 bg-blue-50 dark:bg-blue-400/10 border border-blue-200 dark:border-blue-500/20">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════
   3. WHY US
════════════════════════════════════════ */
const PILLARS = [
  { icon: Code2,       head: 'Built From Scratch',       body: 'No wrappers around public APIs. We architect custom models and pipelines optimised for your exact use case and data distribution.' },
  { icon: Lock,        head: 'Security-First Design',    body: 'Data never leaves your infrastructure unless you choose. We design for on-prem, private cloud, or air-gapped deployments.' },
  { icon: ShieldCheck, head: 'Explainable & Auditable',  body: 'Every model ships with interpretability layers, confidence scores, and decision audit trails for compliance and trust.' },
  { icon: Zap,         head: 'Speed to Production',      body: 'Opinionated tooling, reusable pipeline templates, and a delivery culture that ships working AI in weeks, not quarters.' },
  { icon: Globe,       head: 'Multilingual by Default',  body: 'Our NLP systems handle 40+ languages natively. Cross-border enterprises get AI that actually works across markets.' },
  { icon: Cpu,         head: 'Optimised for Your Stack', body: 'We build for your cloud provider, database, and frontend framework — no forced migrations, no architectural debt.' },
];

const WhySection = () => {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900/40 relative overflow-hidden">
      {/* angled edges */}
      <div className="absolute top-0 inset-x-0 h-14 bg-white dark:bg-[#040810]"
        style={{ clipPath: 'polygon(0 0,100% 0,100% 0,0 100%)' }} />
      <div className="absolute bottom-0 inset-x-0 h-14 bg-white dark:bg-[#040810]"
        style={{ clipPath: 'polygon(0 100%,100% 0,100% 100%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 py-8">
        <div className="grid lg:grid-cols-[360px_1fr] gap-16 items-start">

          <FadeUp>
            <Eyebrow>Why AuraMetis</Eyebrow>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-5 tracking-tight leading-tight">
              Six Reasons Enterprises<br />Choose Custom AI.
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
              Generic AI gives generic results. We engineer systems that understand your business logic, your customers, and your data — not somebody else's.
            </p>
            <div className="border-l-2 border-orange-500/60 pl-5 py-1">
              <p className="text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                "The ROI difference between a well-tuned custom model and a generic API wrapper can be 5–10× over a 2-year horizon."
              </p>
              <p className="text-[11px] text-slate-400 mt-2 uppercase tracking-wider">AuraMetis Research</p>
            </div>
          </FadeUp>

          <Stagger delay={0.1}>
            <div className="grid sm:grid-cols-2 gap-3">
              {PILLARS.map((p, i) => (
                <SI key={i}>
                  <motion.div
                    onHoverStart={() => setActive(i)}
                    onHoverEnd={() => setActive(null)}
                    whileHover={{ y: -5 }}
                    className="relative rounded-xl p-5 border border-slate-200 dark:border-white/8 bg-white dark:bg-white/[0.03] overflow-hidden cursor-default transition-all"
                    style={{ boxShadow: active === i ? '0 8px 28px rgba(37,99,235,0.12)' : 'none' }}>

                    <AnimatePresence>
                      {active === i && (
                        <motion.div key="glow"
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                          className="absolute inset-0 pointer-events-none rounded-xl"
                          style={{ background: 'radial-gradient(circle at 30% 40%,rgba(37,99,235,0.08) 0%,transparent 70%)' }} />
                      )}
                    </AnimatePresence>

                    <motion.div
                      animate={{ rotate: active === i ? 8 : 0, scale: active === i ? 1.12 : 1 }}
                      transition={{ duration: 0.3 }}
                      className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
                      style={{ background: active === i ? 'rgba(37,99,235,0.12)' : 'rgba(37,99,235,0.07)' }}>
                      <p.icon size={16}
                        className={active === i ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-white/40'} />
                    </motion.div>

                    <h3 className={`text-sm font-bold mb-2 transition-colors ${active === i ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white'}`}>
                      {p.head}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{p.body}</p>
                  </motion.div>
                </SI>
              ))}
            </div>
          </Stagger>
        </div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════
   4. PROCESS
════════════════════════════════════════ */
const PHASES = [
  { code: 'P1', name: 'Discovery',          weeks: 'Wk 1–2',  color: '#2563eb', detail: 'We map your AI opportunity before writing any code — understanding data landscape, business KPIs, risk constraints, and issuing a clear go/no-go recommendation.', deliverables: ['AI opportunity brief','Data readiness audit','Technical scoping doc','Delivery proposal & timeline'] },
  { code: 'P2', name: 'Data & Architecture', weeks: 'Wk 2–5',  color: '#0ea5e9', detail: 'Pipeline design, feature engineering, labeling workflows, and data quality validation. We architect the system before training a single model.', deliverables: ['System architecture diagram','ETL pipeline (prod-ready)','Feature engineering plan','Data quality report'] },
  { code: 'P3', name: 'Model Development',  weeks: 'Wk 5–9',  color: '#f97316', detail: 'Tracked experiments, hyperparameter sweeps, bias audits, and interpretability layers. Every decision is logged and explainable to stakeholders.', deliverables: ['Experiment tracker (MLflow)','Best-model artifact','Accuracy & bias report','Explainability dashboard'] },
  { code: 'P4', name: 'Deploy & Integrate', weeks: 'Wk 9–11', color: '#2563eb', detail: 'Containerized inference API, load testing, shadow deployment validation, and blue-green rollout for zero-downtime go-live into your existing stack.', deliverables: ['Docker + K8s manifests','REST / gRPC API + docs','Load test report','Runbook & SLA doc'] },
  { code: 'P5', name: 'MLOps & Evolution',  weeks: 'Ongoing', color: '#f97316', detail: 'Drift detection, auto-retraining pipelines, A/B model testing, and monthly performance reports so your AI keeps compounding value over time.', deliverables: ['Drift monitoring & alerts','Auto-retrain pipeline','A/B testing harness','Monthly performance deck'] },
];

const ProcessSection = () => {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-white dark:bg-[#040810]">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-16">
        <FadeUp>
          <Eyebrow>Our Methodology</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">
            How We Deliver Custom AI
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-14 max-w-md">
            A five-phase delivery framework built for precision, transparency, and speed.
          </p>
        </FadeUp>

        {/* phase tabs */}
        <div className="grid grid-cols-5 rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 mb-0">
          {PHASES.map((ph, i) => (
            <motion.button key={i}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08 }}
              whileHover={active !== i ? { backgroundColor: 'rgba(37,99,235,0.05)' } : {}}
              className="relative flex flex-col items-center py-5 px-2 sm:px-4 border-r last:border-r-0 border-slate-200 dark:border-white/10 transition-all cursor-pointer"
              style={{ background: active === i ? 'rgba(37,99,235,0.06)' : 'transparent' }}>
              <motion.div className="absolute top-0 left-0 right-0 h-[3px]"
                animate={{ opacity: active === i ? 1 : 0.25 }}
                style={{ background: ph.color }} />
              <span className="text-[10px] font-mono text-slate-400 dark:text-white/25 mb-1">{ph.weeks}</span>
              <span className={`text-xs sm:text-sm font-black tracking-tight transition-colors ${active === i ? 'text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-white/50'}`}>
                {ph.name}
              </span>
            </motion.button>
          ))}
        </div>

        {/* detail panel */}
        <AnimatePresence mode="wait">
          <motion.div key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32 }}
            className="border border-t-0 border-slate-200 dark:border-white/10 rounded-b-xl bg-slate-50 dark:bg-white/[0.025] p-6 sm:p-8">

            <div className="h-0.5 bg-slate-200 dark:bg-white/8 rounded-full mb-8 overflow-hidden">
              <motion.div initial={{ width: 0 }}
                animate={{ width: `${((active + 1) / PHASES.length) * 100}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{ background: PHASES[active].color }} />
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-black px-2.5 py-1 rounded-lg text-white"
                    style={{ background: PHASES[active].color }}>
                    {PHASES[active].code}
                  </span>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">{PHASES[active].name}</h3>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{PHASES[active].detail}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-white/25 mb-4">Deliverables</p>
                <ul className="space-y-2.5">
                  {PHASES[active].deliverables.map((d, di) => (
                    <motion.li key={d}
                      initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: di * 0.07 }}
                      className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 size={14} style={{ color: PHASES[active].color }} className="shrink-0" />
                      {d}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════
   5. PROJECTS
════════════════════════════════════════ */
const FALLBACK: Project[] = [
  { id: 'c1', title: 'FinanceGPT — Custom Banking LLM',       description: 'Fine-tuned LLM on 10 years of financial filings. 91% accuracy on regulatory Q&A, deployed on-prem for full data sovereignty.',              category: 'AI Chatbot',       techStack: ['Llama 3','LoRA','LangChain','FastAPI'],       image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80', isVisible: true, videoUrl: '' },
  { id: 'c2', title: 'VisionQC — Manufacturing Defect AI',    description: 'Real-time CV pipeline detecting 14 defect classes at 120fps. 99.4% precision — zero false positives in 6-month production run.',          category: 'Machine Learning', techStack: ['YOLOv9','TensorRT','ONNX','Edge'],            image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80', isVisible: true, videoUrl: '' },
  { id: 'c3', title: 'DemandIQ — Retail Forecasting Engine',  description: '50,000 SKU demand forecasting. Reduced stockout by 34% and overstock by 28% in first quarter of deployment.',                            category: 'Machine Learning', techStack: ['XGBoost','Prophet','MLflow','SageMaker'],     image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80', isVisible: true, videoUrl: '' },
];

const ProjectsSection = ({ aiProjects }: { aiProjects: Project[] }) => {
  const navigate = useNavigate();
  const display = aiProjects.length > 0 ? aiProjects : FALLBACK;

  return (
    <section className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-16">
        <FadeUp>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-14">
            <div>
              <Eyebrow>Delivered Work</Eyebrow>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                Custom AI in Production
              </h2>
            </div>
            <motion.button whileHover={{ x: 4 }} onClick={() => navigate('/projects')}
              className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-orange-500 dark:hover:text-orange-400 flex items-center gap-1.5 transition-colors">
              All Projects <ArrowRight size={14} />
            </motion.button>
          </div>
        </FadeUp>

        <div className="grid md:grid-cols-12 gap-4">
          {display.map((p, i) => (
            <motion.div key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              whileHover={{ y: -5, boxShadow: '0 12px 40px rgba(37,99,235,0.12)' }}
              className={`group rounded-2xl overflow-hidden border border-slate-200 dark:border-white/8 bg-white dark:bg-white/[0.03] hover:border-blue-400/50 dark:hover:border-blue-400/30 transition-all duration-300 ${i === 0 ? 'md:col-span-7' : 'md:col-span-5'}`}>

              <div className="relative overflow-hidden" style={{ height: i === 0 ? '260px' : '190px' }}>
                <img src={p.image} alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top,rgba(0,0,0,0.55) 0%,transparent 60%)' }} />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider text-white bg-blue-600">
                  {p.category}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {p.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{p.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.techStack.slice(0, 4).map(t => (
                    <span key={t}
                      className="px-2 py-0.5 rounded-md text-[10px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-white/8 border border-slate-200 dark:border-white/10">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════
   6. CTA
════════════════════════════════════════ */
const CtaSection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 sm:py-28 bg-white dark:bg-[#040810] px-5 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <FadeUp>
          <motion.div
            className="relative rounded-2xl overflow-hidden bg-blue-600 p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">

            {/* pattern */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.06]"
              style={{
                backgroundImage: 'repeating-linear-gradient(45deg,#fff 0,#fff 1px,transparent 1px,transparent 50%)',
                backgroundSize: '20px 20px',
              }} />

            {/* orange glow */}
            <div className="absolute -top-16 -right-16 w-52 h-52 rounded-full bg-orange-500/40 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-blue-400/30 blur-2xl pointer-events-none" />

            <div className="relative z-10 max-w-lg">
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-blue-200 mb-3">Let's Build Together</p>
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-4 leading-tight tracking-tight">
                Ready to Build AI<br />That's Truly Yours?
              </h2>
              <p className="text-sm text-blue-100/80 leading-relaxed">
                A 30-minute discovery call maps your AI opportunity, assesses your data readiness,
                and outlines a delivery plan — no commitment required.
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row gap-3 shrink-0">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 8px 28px rgba(0,0,0,0.2)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-blue-700 font-bold text-sm tracking-wide transition-all">
                Book a Discovery Call <ArrowRight size={14} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-white/40 text-white font-bold text-sm tracking-wide transition-all">
                View Portfolio
              </motion.button>
            </div>
          </motion.div>
        </FadeUp>
      </div>
    </section>
  );
};

export default AIDevp;
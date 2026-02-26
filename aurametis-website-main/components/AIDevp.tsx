import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Project } from '../types';
import { useData } from '../context/DataContext';

const AIServiceDesign4 = () => {
  const { projects } = useData();
  const aiProjects = projects.filter(
    (p) => (p.category === 'AI Chatbot' || p.category === 'Machine Learning') && p.isVisible
  );

  return (
    <div className="pt-24 pb-20 animate-in fade-in duration-500 bg-white dark:bg-ngt-dark min-h-screen">
      <HeroD4 />
      <FeaturesD4 />
      <WhyUsD4 />
      <ProcessD4 />
      <ProjectsD4 aiProjects={aiProjects} />
      <CtaD4 />
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   HERO — bold color-block with mouse parallax + responsive type
───────────────────────────────────────────────────────────────────────────── */
const HeroD4 = () => {
  const navigate = useNavigate();
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  return (
    <section
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-blue-600 dark:bg-orange-500"
      onMouseMove={(e) =>
        setMouse({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight })
      }
    >
      {/* Parallax image */}
      <motion.div
        animate={{ x: mouse.x * -18, y: mouse.y * -18 }}
        transition={{ type: 'spring', stiffness: 60, damping: 22 }}
        className="absolute inset-0 opacity-10 pointer-events-none"
      >
        <img
          src="./assets/AIDev.jfif"
          alt="ank"
          className="w-full h-full object-cover mix-blend-luminosity"
        />
      </motion.div>

      {/* Top bar */}
      <div className="relative z-10 border-b border-white/20 px-5 sm:px-8 py-4 flex justify-between items-center">
        <span className="text-white/70 text-[11px] tracking-[0.35em] uppercase font-semibold">AuraMetis</span>
        <span className="text-white/70 text-[11px] tracking-[0.35em] uppercase font-semibold hidden sm:block">
          AI Development
        </span>
        <span className="text-white/50 text-[11px] font-mono">2026</span>
      </div>

      {/* Main content */}
      <div className="relative z-10 px-5 sm:px-8 flex-1 flex flex-col justify-center py-12">
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-white/60 text-xs sm:text-sm tracking-[0.3em] uppercase mb-6">
            The future is intelligent
          </p>

          {/* Responsive headline — looks bold & large but scales properly */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-none tracking-tighter text-white mb-2">
            MACHINE
          </h1>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-none tracking-tighter mb-2"
            style={{ WebkitTextStroke: '2px rgba(255,255,255,0.45)', color: 'transparent' }}>
            LEARNING
          </h1>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-none tracking-tighter text-white mb-2">
            THAT
          </h1>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-none tracking-tighter text-white relative inline-block">
            WORKS.
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="absolute bottom-1 left-0 right-0 h-2 bg-white/20 -z-10 origin-left rounded-sm"
            />
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-6 mt-10 sm:items-end"
        >
          <p className="text-white/70 text-sm sm:text-base max-w-xs sm:max-w-sm leading-relaxed font-light">
            AuraMetis engineers AI that compounds value — every dataset processed, every prediction made, every automation unlocked.
          </p>
          <div className="flex gap-3 shrink-0">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/contact')}
              className="bg-white text-blue-700 dark:text-orange-700 font-black text-sm px-6 py-3 rounded-lg tracking-wide hover:bg-white/90 transition-colors duration-200"
            >
              Engage Us →
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/projects')}
              className="border-2 border-white/50 text-white font-black text-sm px-6 py-3 rounded-lg tracking-wide hover:border-white hover:bg-white/10 transition-all duration-200"
            >
              Our Work
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Bottom metric strip */}
      <div className="relative z-10 border-t border-white/20 px-5 sm:px-8 py-4 flex flex-wrap gap-8 sm:gap-12">
        {[['60+', 'AI Systems'], ['95%', 'Accuracy'], ['12', 'Industries'], ['48h', 'Prototype']].map(([v, l]) => (
          <div key={l}>
            <div className="text-xl sm:text-2xl font-black text-white">{v}</div>
            <div className="text-white/50 text-[11px] tracking-wide uppercase">{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   FEATURES — ink-blot fill hover (preserved & polished)
───────────────────────────────────────────────────────────────────────────── */
const FeaturesD4 = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [hov, setHov] = useState<number | null>(null);

  const features = [
    { title: 'NLP & Chatbots', tag: '01', detail: 'Intent classification, entity extraction, and multi-turn dialogue systems tuned to your domain.' },
    { title: 'Predictive Analytics', tag: '02', detail: 'Time-series forecasting, churn prediction, and demand models deployed on your data warehouse.' },
    { title: 'Computer Vision', tag: '03', detail: 'Real-time object detection, OCR, and image classification pipelines for edge or cloud.' },
    { title: 'Generative AI', tag: '04', detail: 'Custom LLM fine-tuning, RAG pipelines, and brand-safe content generation systems.' },
    { title: 'Anomaly Detection', tag: '05', detail: 'Unsupervised fraud, defect, and outlier detection with explainable alert systems.' },
    { title: 'Recommendation Engines', tag: '06', detail: 'Collaborative and content-based filtering driving personalization at scale.' },
  ];

  return (
    <section ref={ref} className="bg-white dark:bg-ngt-dark">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-20 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex items-baseline gap-4 mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Capabilities
          </h2>
          <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
          <span className="text-slate-400 text-xs font-mono">[6]</span>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200 dark:border-slate-800">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: i * 0.07, duration: 0.45 }}
            onHoverStart={() => setHov(i)}
            onHoverEnd={() => setHov(null)}
            className="relative border-b border-r border-slate-200 dark:border-slate-800 p-7 sm:p-8 overflow-hidden cursor-default"
          >
            {/* Ink-blot fill */}
            <motion.div
              initial={{ scaleX: 0, scaleY: 0 }}
              animate={hov === i ? { scaleX: 1, scaleY: 1 } : { scaleX: 0, scaleY: 0 }}
              transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
              className="absolute inset-0 bg-blue-600 dark:bg-orange-500 origin-bottom-left z-0"
            />

            <div className="relative z-10">
              <span className={`text-[11px] font-mono mb-3 block transition-colors duration-250 ${hov === i ? 'text-white/60' : 'text-slate-400'}`}>
                {f.tag}
              </span>
              <h3 className={`text-base sm:text-lg font-black mb-2 tracking-tight transition-colors duration-250 ${hov === i ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                {f.title}
              </h3>
              <p className={`text-sm leading-relaxed transition-colors duration-250 ${hov === i ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'}`}>
                {f.detail}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   WHY US — dark panel, 2-col
───────────────────────────────────────────────────────────────────────────── */
const WhyUsD4 = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const pillars = [
    { icon: '◈', head: 'Business-First AI', body: 'Every AI project starts with a revenue, cost, or risk metric. We refuse to ship without a clear ROI hypothesis.' },
    { icon: '◉', head: 'Responsible by Design', body: 'Bias audits, explainability, and fairness testing are built into our development lifecycle — not bolted on at the end.' },
    { icon: '◫', head: 'End-to-End Ownership', body: 'From raw data to live inference API. We own every layer — no hand-offs, no gaps.' },
    { icon: '◎', head: 'Radical Transparency', body: 'Open experiment trackers, weekly reports, and live dashboards. You see exactly what we see.' },
  ];

  return (
    <section ref={ref} className="py-20 sm:py-24 px-5 sm:px-8 bg-slate-950">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65 }}
          >
            <p className="text-[11px] font-semibold tracking-[0.35em] uppercase text-blue-500 dark:text-orange-400 mb-3">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight mb-8">
              Four Pillars That<br className="hidden sm:block" /> Define How<br className="hidden sm:block" /> We Work.
            </h2>

            <div className="p-6 border border-slate-800 bg-slate-900 rounded-xl">
              <p className="text-slate-300 text-sm leading-relaxed italic">
                "The question isn't whether to use AI. It's whether your AI is actually working for you — or just burning compute. AuraMetis builds the former."
              </p>
              <p className="text-slate-600 text-[11px] mt-3 uppercase tracking-wide">AuraMetis AI Philosophy</p>
            </div>
          </motion.div>

          {/* Right */}
          <div className="divide-y divide-slate-800">
            {pillars.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.55 }}
                className="group py-6 flex gap-5 items-start cursor-default hover:pl-2 transition-all duration-200"
              >
                <span className="text-blue-500 dark:text-orange-400 text-xl shrink-0 group-hover:scale-125 transition-transform duration-200">
                  {p.icon}
                </span>
                <div>
                  <h3 className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-blue-400 dark:group-hover:text-orange-400 transition-colors duration-200">
                    {p.head}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{p.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   PROCESS — NEW: Swimlane cards with phase progress bar
   Click a phase card → see detail expand below it
───────────────────────────────────────────────────────────────────────────── */
const ProcessD4 = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [active, setActive] = useState(0);

  const phases = [
    {
      code: 'P1',
      name: 'Discovery',
      weeks: 'Wk 1–2',
      color: '#2563EB',
      darkColor: '#F97316',
      detail: 'We map your AI opportunity before writing a single line of code — business KPIs, data landscape, risk, and a go / no-go recommendation.',
      deliverables: ['AI opportunity brief', 'Data readiness report', 'Technical scoping doc', 'Project proposal & timeline'],
    },
    {
      code: 'P2',
      name: 'Data Eng.',
      weeks: 'Wk 2–5',
      color: '#0284C7',
      darkColor: '#FB923C',
      detail: 'Pipeline architecture, feature engineering, labeling workflows, and quality validation so your model has the richest possible signal.',
      deliverables: ['ETL pipeline (prod-ready)', 'Feature store setup', 'Labeled dataset v1', 'Data quality report'],
    },
    {
      code: 'P3',
      name: 'Model Dev.',
      weeks: 'Wk 5–9',
      color: '#0891B2',
      darkColor: '#FBBF24',
      detail: 'Tracked experiments across architectures, hyperparameter optimization, cross-validation, and interpretability layers for stakeholder trust.',
      deliverables: ['Experiment tracker (MLflow)', 'Best-model artifact', 'Accuracy & bias report', 'Explainability dashboard'],
    },
    {
      code: 'P4',
      name: 'Deploy',
      weeks: 'Wk 9–11',
      color: '#059669',
      darkColor: '#34D399',
      detail: 'Containerized inference API, load testing, shadow deployment validation, and a blue-green rollout for zero-downtime go-live.',
      deliverables: ['Docker + K8s manifest', 'REST API + docs', 'Load test report', 'Runbook & SLA doc'],
    },
    {
      code: 'P5',
      name: 'MLOps',
      weeks: 'Ongoing',
      color: '#7C3AED',
      darkColor: '#A78BFA',
      detail: 'Drift detection, retraining triggers, A/B model testing, and monthly performance dashboards so your AI keeps improving automatically.',
      deliverables: ['Drift monitoring alerts', 'Auto-retrain pipeline', 'A/B testing harness', 'Monthly perf report'],
    },
  ];

  return (
    <section ref={ref} className="py-20 sm:py-24 px-5 sm:px-8 bg-white dark:bg-ngt-dark">
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-12"
        >
          <p className="text-[11px] font-semibold tracking-[0.35em] uppercase text-blue-600 dark:text-orange-400 mb-2">
            Methodology
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            How We Deliver
          </h2>
        </motion.div>

        {/* Phase selector row */}
        <div className="grid grid-cols-5 gap-0 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden mb-0">
          {phases.map((ph, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className={`relative flex flex-col items-center py-5 px-2 sm:px-4 text-center transition-all duration-250 cursor-pointer border-r last:border-r-0 border-slate-200 dark:border-slate-800
                ${active === i
                  ? 'bg-slate-900 dark:bg-slate-800'
                  : 'bg-white dark:bg-ngt-dark hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
            >
              {/* Color top bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1 transition-opacity duration-250"
                style={{
                  background: ph.color,
                  opacity: active === i ? 1 : 0.3,
                }}
              />
              <span className={`text-[11px] font-mono mb-1 ${active === i ? 'text-slate-400' : 'text-slate-400'}`}>
                {ph.weeks}
              </span>
              <span className={`text-xs sm:text-sm font-black tracking-tight
                ${active === i ? 'text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                {ph.name}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Phase detail panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="border border-t-0 border-slate-200 dark:border-slate-800 rounded-b-xl bg-slate-50 dark:bg-slate-900 p-6 sm:p-8"
          >
            {/* Animated progress bar */}
            <div className="h-1 rounded-full bg-slate-200 dark:bg-slate-700 mb-6 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((active + 1) / phases.length) * 100}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{ background: phases[active].color }}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6 sm:gap-10">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="text-xs font-black px-2 py-0.5 rounded text-white"
                    style={{ background: phases[active].color }}
                  >
                    {phases[active].code}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                    {phases[active].name}
                  </h3>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {phases[active].detail}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-slate-400 mb-3">
                  Deliverables
                </p>
                <ul className="space-y-2">
                  {phases[active].deliverables.map((d, di) => (
                    <motion.li
                      key={d}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: di * 0.07 }}
                      className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: phases[active].color }}
                      />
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

/* ─────────────────────────────────────────────────────────────────────────────
   PROJECTS — newspaper grid (polished)
───────────────────────────────────────────────────────────────────────────── */
const ProjectsD4 = ({ aiProjects }: { aiProjects: Project[] }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const navigate = useNavigate();

  const fallback: Project[] = [
    { id: 'f1', title: 'ConversaBot Enterprise', description: 'NLP-powered support AI: 94% first-contact resolution across 12 languages and 10k+ daily queries.', category: 'AI Chatbot', techStack: ['GPT-4', 'LangChain', 'FastAPI', 'Redis'], image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=700&q=80', isVisible: true, videoUrl: '' },
    { id: 'f2', title: 'PredictIQ Retail', description: 'ML demand forecasting: 92% accuracy on 50k SKUs, live pricing recommendations, zero stockouts.', category: 'Machine Learning', techStack: ['XGBoost', 'MLflow', 'SageMaker', 'Airflow'], image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80', isVisible: true, videoUrl: '' },
    { id: 'f3', title: 'DocuMind Legal AI', description: 'Contract intelligence cutting review time 80% with 99.2% clause extraction accuracy.', category: 'AI Chatbot', techStack: ['Claude API', 'Pinecone', 'Python', 'Docker'], image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700&q=80', isVisible: true, videoUrl: '' },
  ];

  const display = aiProjects.length > 0 ? aiProjects : fallback;

  return (
    <section ref={ref} className="py-20 sm:py-24 px-5 sm:px-8 bg-slate-100 dark:bg-slate-900">
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex flex-wrap items-baseline justify-between gap-4 mb-12"
        >
          <div className="flex items-baseline gap-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Portfolio
            </h2>
            <div className="h-px w-16 bg-slate-300 dark:bg-slate-700" />
            <span className="text-slate-400 text-xs font-mono">AI in production</span>
          </div>
          <motion.button
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/projects')}
            className="text-sm font-semibold text-blue-600 dark:text-orange-400 hover:underline underline-offset-4"
          >
            See All Projects →
          </motion.button>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-3 sm:gap-4">
          {display.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.13, duration: 0.55 }}
              whileHover={{ scale: 1.015 }}
              className={`group overflow-hidden rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700
                hover:border-blue-400/50 dark:hover:border-orange-400/50 hover:shadow-lg transition-all duration-300
                ${i === 0 ? 'md:col-span-8' : 'md:col-span-4'}`}
            >
              <div className="relative overflow-hidden" style={{ height: i === 0 ? '340px' : '220px' }}>
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-blue-600 dark:bg-orange-500 text-white text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                    {p.category}
                  </span>
                </div>
              </div>

              <div className="p-5 border-t border-slate-100 dark:border-slate-700">
                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mb-1.5 group-hover:text-blue-600 dark:group-hover:text-orange-400 transition-colors duration-200">
                  {p.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-3">{p.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.techStack.slice(0, 4).map((t) => (
                    <span key={t} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium rounded">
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

/* ─────────────────────────────────────────────────────────────────────────────
   CTA STRIP
───────────────────────────────────────────────────────────────────────────── */
const CtaD4 = () => {
  const navigate = useNavigate();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 sm:py-24 px-5 sm:px-8 bg-white dark:bg-ngt-dark">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-2xl bg-blue-600 dark:bg-orange-500 p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          {/* BG texture */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=40"
              alt=""
              className="w-full h-full object-cover mix-blend-luminosity"
            />
          </div>

          <div className="relative z-10">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-2">
              Ready to Build Intelligent Products?
            </h2>
            <p className="text-white/70 text-sm leading-relaxed max-w-md">
              Let's talk. A 30-minute discovery call maps your AI opportunity and outlines a delivery plan.
            </p>
          </div>

          <div className="relative z-10 flex gap-3 shrink-0 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/contact')}
              className="bg-white text-blue-700 dark:text-orange-700 font-black text-sm px-6 py-3 rounded-lg hover:bg-white/90 transition-colors duration-200"
            >
              Contact Us →
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/projects')}
              className="border-2 border-white/50 text-white font-bold text-sm px-6 py-3 rounded-lg hover:border-white hover:bg-white/10 transition-all duration-200"
            >
              View Portfolio
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIServiceDesign4;
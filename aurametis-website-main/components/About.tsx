import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Target, Eye, Users, Lightbulb, TrendingUp, Shield } from 'lucide-react';

function Reveal({ children, delay = 0, y = 20, x = 0, className = '' }: {
  children: React.ReactNode; delay?: number; y?: number; x?: number; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y, x }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 1, 0.35, 1] }}
      className={className}>
      {children}
    </motion.div>
  );
}

export default function About() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  return (
    <div className="bg-ngt-light dark:bg-ngt-dark overflow-x-hidden">
      <section
        ref={heroRef}
        className="relative h-screen max-h-[900px] min-h-[600px] flex overflow-hidden"
      >
        {/* ── Left text panel ── */}
        <div className="
          relative z-10 flex flex-col justify-center
          w-full lg:w-[55%]
          px-6 sm:px-10 lg:px-16
          bg-ngt-light dark:bg-ngt-dark
        ">
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-ngt-blue dark:text-ngt-accent text-[11px] tracking-[0.42em] uppercase font-semibold mb-5"
          >
            About AuraMetis
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.25, 1, 0.35, 1] }}
            className="text-slate-900 dark:text-white text-4xl sm:text-5xl md:text-[3.1rem] font-black tracking-tight leading-[1.08] mb-5"
          >
            We build technology
            <br />that works in the{' '}
            <span className="text-ngt-blue dark:text-ngt-accent">real world.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.26 }}
            className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-md mb-7"
          >
            End-to-end AI, web and mobile solutions for founders and enterprises
            ready to lead the next era. Long-term partners, not just vendors.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="flex flex-wrap gap-2 mb-10"
          >
            {['AI Integration', 'Web Development', 'Mobile Apps', 'MSME Registered'].map(t => (
              <span key={t}
                className="text-[11px] tracking-wide font-medium px-3.5 py-1.5 rounded-full
                  border border-slate-300 dark:border-slate-700
                  text-slate-600 dark:text-slate-400
                  bg-transparent"
              >{t}</span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
            className="flex items-center gap-2.5"
          >
            <motion.div animate={{ y: [0, 7, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}>
              <ChevronDown className="w-4 h-4 text-ngt-blue dark:text-ngt-accent" />
            </motion.div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 tracking-[0.32em] uppercase">Scroll</span>
          </motion.div>
        </div>
        <div className="hidden lg:flex lg:w-[45%] relative flex-shrink-0 items-center justify-center">

          <motion.div
            style={{ y: imgY }}
            className="relative w-full h-[420px] rounded-xl overflow-hidden "
          >
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=90"
              alt="AuraMetis team working"
              className="w-full h-full object-cover object-center"
            />

            {/* Light mode overlay: subtle blend */}
            <div className="absolute inset-0 block dark:hidden 
      bg-gradient-to-r from-ngt-light/60 via-transparent to-transparent"
            />

            {/* Dark mode overlay */}
            <div className="absolute inset-0 hidden dark:block bg-ngt-dark/50" />

          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          WHO WE ARE
      ═══════════════════════════════════════════════════════ */}
      <section className="border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-16">
            <Reveal>
              <p className="text-ngt-blue dark:text-ngt-accent text-[11px] tracking-[0.42em] uppercase font-semibold mb-3">
                Who We Are
              </p>
              <h2 className="text-slate-900 dark:text-white text-2xl sm:text-3xl font-black tracking-tight leading-[1.15]">
                A technology company
                <br />with a long-term mindset.
              </h2>
            </Reveal>
            <div className="flex flex-col gap-4">
              <Reveal delay={0.1}>
                <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                  AuraMetis provides end-to-end web development, mobile app development and AI
                  integration services for startups, founders and growing businesses. We work closely
                  with clients to understand real business challenges and deliver practical,
                  production-ready solutions — from modern web platforms to intelligent AI-powered systems.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                  Our focus is not just on delivery — but on long-term scalability, performance
                  and reliability so every system we build becomes a competitive advantage for
                  the businesses we serve.
                </p>
              </Reveal>
              <Reveal delay={0.22}>
                <p className="border-l-2 border-ngt-blue dark:border-ngt-accent pl-4
                  text-slate-800 dark:text-slate-200 font-semibold text-sm sm:text-base leading-relaxed mt-1">
                  Unlike traditional agencies, we don't disappear after launch. We stay,
                  optimise, and grow alongside you — continuously reducing costs, improving
                  accuracy, and scaling systems as your business evolves.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          VISION & MISSION — more content, richer detail
      ═══════════════════════════════════════════════════════ */}
      <section className="border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14 sm:py-16 lg:py-20">

          {/* VISION */}
          <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-16 mb-12">
            <Reveal>
              <p className="text-ngt-blue dark:text-ngt-accent text-[11px] tracking-[0.42em] uppercase font-semibold mb-2">
                Vision
              </p>
              <p className="text-slate-400 dark:text-slate-600 text-xs leading-relaxed">
                Where we're going
              </p>
            </Reveal>
            <div className="flex flex-col gap-4">
              <Reveal delay={0.1}>
                <h2 className="text-slate-900 dark:text-white text-xl sm:text-2xl font-black tracking-tight leading-[1.2]">
                  A world where intelligent technology is accessible
                  to every business — not just the largest ones.
                </h2>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                  We envision a future where AI is not a buzzword but a genuine force for business
                  transformation — accessible, responsible, and deeply human-centered. AuraMetis
                  exists to make that future reachable for every ambitious founder and enterprise.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <p className="text-slate-500 dark:text-slate-500 text-sm sm:text-base leading-relaxed">
                  We believe that technology should serve people — not the other way around. Every
                  product we build is guided by this principle: simplify complexity, automate the
                  mundane, and free teams to focus on what truly matters.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-slate-200 dark:bg-slate-800 mb-12" />

          {/* MISSION */}
          <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-16">
            <Reveal>
              <p className="text-ngt-blue dark:text-ngt-accent text-[11px] tracking-[0.42em] uppercase font-semibold mb-2">
                Mission
              </p>
              <p className="text-slate-400 dark:text-slate-600 text-xs leading-relaxed">
                How we get there
              </p>
            </Reveal>
            <div className="flex flex-col gap-4">
              <Reveal delay={0.1}>
                <h2 className="text-slate-900 dark:text-white text-xl sm:text-2xl font-black tracking-tight leading-[1.2]">
                  Deliver production-ready technology that creates
                  measurable outcomes — not just shipped features.
                </h2>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                  We partner with founders and businesses to build systems that scale with confidence.
                  Every engagement is focused on long-term reliability, performance, and real business
                  results — ensuring what we build becomes a lasting competitive advantage, not a
                  technical liability.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <p className="text-slate-500 dark:text-slate-500 text-sm sm:text-base leading-relaxed">
                  From the first line of code to post-launch optimisation, we take full ownership.
                  We measure our success not by what we deliver, but by the growth and efficiency
                  we unlock for every client we work with.
                </p>
              </Reveal>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          FOUNDER'S MESSAGE — richer content, two-column layout
          Left: label + quote mark + quote + attribution
          Right: a short context paragraph about the founder's philosophy
      ═══════════════════════════════════════════════════════ */}
      <section className="border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14 sm:py-16 lg:py-20">

          <Reveal>
            <p className="text-ngt-blue dark:text-ngt-accent text-[11px] tracking-[0.42em] uppercase font-semibold mb-10">
              Founder's Message
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-10 lg:gap-16">

            {/* Left: the quote */}
            <div>
              <Reveal delay={0.06}>
                <span aria-hidden
                  className="block text-7xl sm:text-8xl font-black leading-none select-none -mb-3 sm:-mb-5
                    text-slate-200 dark:text-slate-800">
                  &#x201C;
                </span>
              </Reveal>
              <Reveal delay={0.14}>
                <blockquote className="text-slate-900 dark:text-white
                  text-xl sm:text-2xl md:text-[1.6rem]
                  font-bold tracking-tight leading-[1.38]">
                  We didn't build AuraMetis to deliver code. We built it to become a{' '}
                  <span className="text-ngt-blue dark:text-ngt-accent">trusted growth partner</span>{' '}
                  for businesses ready to embrace what's next — and to be there long after
                  the first version ships.
                </blockquote>
              </Reveal>
              <Reveal delay={0.2}>
                <span aria-hidden
                  className="block text-7xl sm:text-8xl font-black leading-none select-none mt-1 sm:mt-2
                    text-slate-200 dark:text-slate-800">
                  &#x201D;
                </span>
              </Reveal>
              <Reveal delay={0.28}>
                <div className="flex items-center gap-3 mt-4">
                  <span className="w-6 h-px bg-slate-300 dark:bg-slate-700 block" />
                  <span className="text-slate-500 dark:text-slate-500 text-[11px] tracking-[0.32em] uppercase">
                    Founder, AuraMetis
                  </span>
                </div>
              </Reveal>
            </div>

            {/* Right: founder context / philosophy */}
            <Reveal delay={0.18} className="flex flex-col gap-5 justify-center">
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                AuraMetis was founded on a simple but powerful belief — that great technology
                is built through genuine partnership, not one-time transactions. We've seen
                too many businesses receive "delivered" software that no one could maintain,
                scale, or evolve.
              </p>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                That's why from day one, our model has been different. We embed ourselves
                in our clients' goals, treat their challenges as our own, and build with
                the long game in mind — because we believe the best measure of our work
                is how well it performs years after launch.
              </p>
              <p className="text-slate-500 dark:text-slate-500 text-sm leading-relaxed">
                Every client is a relationship, not a project. Every system we build carries
                our name — and we take that seriously.
              </p>
            </Reveal>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          MSME ACCREDITATION
          Left: text content (label, heading, description)
          Right: instead of just logo floating alone, we fill the
                 space with context + the logo together in a
                 structured block — no wasted white space
      ═══════════════════════════════════════════════════════ */}
      <section className="border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

            {/* Left: accreditation text */}
            <Reveal>
              <p className="text-ngt-blue dark:text-ngt-accent text-[11px] tracking-[0.42em] uppercase font-semibold mb-3">
                Accreditation
              </p>
              <h2 className="text-slate-900 dark:text-white text-2xl sm:text-3xl font-black tracking-tight leading-tight mb-4">
                Proudly registered with{' '}
                <span className="text-ngt-blue dark:text-ngt-accent">MSME Udyam</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed mb-5">
                AuraMetis is officially registered under the MSME Udyam initiative by the
                Government of India — a recognition that validates our commitment to
                building scalable, impactful businesses that contribute to India's
                growing digital economy.
              </p>
              <p className="text-slate-500 dark:text-slate-500 text-sm leading-relaxed">
                This registration reflects our transparency, compliance, and dedication to
                operating as a credible, structured technology enterprise — giving our
                clients the confidence that they're partnering with a professionally
                recognized organization.
              </p>
            </Reveal>

            {/* Right: logo + what it means side-by-side — fills the space properly */}
            <Reveal delay={0.14} y={0} x={20}>
              <div className="flex flex-col gap-6">

                {/* Logo block */}
                <motion.div
                  whileHover={{ scale: 1.02, y: -2 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800
                    rounded-xl p-6 shadow-sm flex items-center justify-center"
                >
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQitIR9-g8pUTgItN03b1MAjqcB73usJGYqHf9lhzEwrg&s"
                    alt="MSME Udyam Registration"
                    className="w-48 sm:w-56 h-auto object-contain"
                  />
                </motion.div>

                {/* Three key points below the logo — fills remaining space */}
                <div className="flex flex-col gap-4">
                  {[
                    {
                      icon: <Shield className="w-4 h-4" />,
                      label: 'Government Recognized',
                      desc: 'Registered under the Ministry of Micro, Small & Medium Enterprises, India.',
                    },
                    {
                      icon: <TrendingUp className="w-4 h-4" />,
                      desc: 'Committed to building scalable digital products that contribute to India\'s tech ecosystem.',
                      label: 'Growth Oriented',
                    },
                    {
                      icon: <Users className="w-4 h-4" />,
                      label: 'Client Confidence',
                      desc: 'Our registration assures clients of a professionally structured, compliant organization.',
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3">
                      <div className="mt-0.5 text-ngt-blue dark:text-ngt-accent flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-slate-900 dark:text-white text-sm font-semibold mb-0.5">
                          {item.label}
                        </p>
                        <p className="text-slate-500 dark:text-slate-500 text-xs leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </Reveal>

          </div>
        </div>
      </section>

    </div>
  );
}
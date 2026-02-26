import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";

const CyberSecurity: React.FC = () => {
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const heroImgY = useTransform(scrollY, [0, 600], [0, 60]);
  const handleContact = () => navigate("/contact");

  return (
    <div className="min-h-screen bg-white dark:bg-[#040810] overflow-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        .accent-bar {
          height: 3px;
          background: linear-gradient(90deg, #f97316, #3b82f6);
        }
        .btn-sharp { border-radius: 6px; }

        .text-stroke {
          -webkit-text-stroke: 1.5px #f97316;
          color: transparent;
        }

        .hover-fill { position: relative; overflow: hidden; }
        .hover-fill::before {
          content: '';
          position: absolute; inset: 0;
          background: #f97316;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.22,1,0.36,1);
          z-index: 0;
        }
        .hover-fill:hover::before { transform: scaleX(1); }
        .hover-fill > * { position: relative; z-index: 1; }

        .btn-outline-anim { position: relative; }
        .btn-outline-anim::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 2px;
          background: #f97316;
          transition: width 0.35s ease;
        }
        .btn-outline-anim:hover::after { width: 100%; }

        .hero-img-clip {
          clip-path: polygon(10% 0, 100% 0, 100% 100%, 0 100%);
        }

        .grid-bg {
          background-image:
            linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px);
          background-size: 48px 48px;
        }
        .dark .grid-bg {
          background-image:
            linear-gradient(rgba(59,130,246,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59,130,246,0.07) 1px, transparent 1px);
        }

        .ghost-num {
          font-size: clamp(100px, 18vw, 220px);
          line-height: 1;
          position: absolute;
          top: 50%; right: -1vw;
          transform: translateY(-50%);
          opacity: 0.03;
          user-select: none;
          pointer-events: none;
          font-weight: 800;
        }
        .dark .ghost-num { opacity: 0.04; }
      `}</style>

      {/* ── HERO ── */}
      <section className="relative min-h-screen grid-bg overflow-hidden">

        {/* right image */}
        <div className="hidden lg:block absolute right-0 top-0 w-[52%] h-full">
          <motion.div style={{ y: heroImgY }} className="hero-img-clip w-full h-[120%] -mt-[5%]">
            <img
              src="./assets/Cyb1.jpg"
              alt="Cybersecurity"
              className="w-full h-full object-contain"
              style={{ opacity: 0.6 }}
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to right, white 0%, rgba(255,255,255,0.1) 50%, transparent 100%)" }} />
            <div className="absolute inset-0 hidden dark:block" style={{ background: "linear-gradient(to right, #040810 0%, rgba(4,8,16,0.1) 50%, transparent 100%)" }} />
          </motion.div>

          {/* floating chips */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="absolute bottom-14 right-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-4 py-3 btn-sharp shadow-lg"
          >
            <div className="accent-bar w-full mb-2" />
            <div className="text-xl font-bold text-gray-900 dark:text-white leading-none">99.9%</div>
            <div className="text-[10px] text-gray-400 uppercase tracking-widest mt-0.5">Uptime SLA</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="absolute top-20 right-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-3 py-2 btn-sharp shadow-lg flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shrink-0" />
            <span className="text-[11px] font-medium text-gray-600 dark:text-gray-300">All Systems Secured</span>
          </motion.div>
        </div>

        {/* left content */}
        <div className="relative z-10 flex flex-col justify-center min-h-screen px-6 md:px-12 lg:px-16 pt-24 pb-16 max-w-xl">

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            <div className="accent-bar w-10 mb-5" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-[11px] font-semibold text-orange-500 tracking-[0.35em] uppercase mb-4"
          >
            Cybersecurity Solutions
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-extrabold leading-[1.08] text-gray-900 dark:text-white uppercase tracking-tight mb-5"
            style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)" }}
          >
            Protect Your<br />
            Digital Assets<br />
            <span className="text-stroke">With Confidence</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex gap-3 items-start mb-7"
          >
            <div className="w-px shrink-0 bg-gray-300 dark:bg-gray-600 mt-0.5" style={{ height: 52 }} />
            <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed" style={{ fontWeight: 300 }}>
              Stay secure in an ever-evolving threat landscape. Our cybersecurity solutions safeguard your business, data, and users while enabling growth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="flex gap-3 flex-wrap"
          >
            <motion.button
              whileHover={{ scale: 1.03, backgroundColor: "#ea580c" }}
              whileTap={{ scale: 0.97 }}
              onClick={handleContact}
              className="btn-sharp bg-orange-500 text-white font-semibold text-[11px] px-6 py-3 uppercase tracking-widest transition-colors"
            >
              Get Protected
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleContact}
              className="btn-sharp btn-outline-anim border border-gray-400 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold text-[11px] px-6 py-3 uppercase tracking-widest hover:border-orange-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
            >
              Explore Solutions
            </motion.button>
          </motion.div>

          {/* stat row */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.75 }}
            className="flex gap-7 mt-10 flex-wrap"
          >
            {[["500+", "Threats Blocked/Day"], ["< 1hr", "Incident Response"], ["24/7", "Monitoring"]].map(([val, label]) => (
              <div key={label}>
                <div className="text-base font-extrabold text-orange-500 leading-none">{val}</div>
                <div className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5 tracking-wide">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>


      {/* ── WHY CHOOSE US ── */}
      <section className="py-20 bg-white dark:bg-[#040810]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">

            <motion.div
              className="md:col-span-3"
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-[10px] font-semibold text-orange-500 tracking-[0.3em] uppercase mb-2">02</div>
              <div className="accent-bar w-8 mb-4" />
              <h2
                className="font-extrabold text-gray-900 dark:text-white uppercase leading-tight"
                style={{ fontSize: "clamp(1.1rem, 2vw, 1.5rem)" }}
              >
                Why Choose Us for Cybersecurity
              </h2>
            </motion.div>

            <div className="md:col-span-9 border-t border-gray-200 dark:border-gray-800">
              {[
                { label: "Enterprise-Grade Security", text: "Protect sensitive data and critical systems with industry-standard practices." },
                { label: "Proactive Threat Management", text: "Identify and mitigate threats before they impact your business." },
                { label: "Compliance & Governance", text: "Ensure your business meets all security regulations and standards." },
                { label: "Tailored Security Solutions", text: "Custom protection strategies for your unique infrastructure." },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="hover-fill group border-b border-gray-200 dark:border-gray-800 flex gap-5 items-start py-5 px-3 cursor-default"
                >
                  <span className="text-3xl font-extrabold text-gray-100 dark:text-gray-800 leading-none group-hover:text-orange-200 dark:group-hover:text-orange-950 transition-colors shrink-0 select-none w-9">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div
                      className="font-semibold text-gray-900 dark:text-white uppercase mb-0.5 group-hover:text-white transition-colors"
                      style={{ fontSize: "clamp(0.75rem, 1.2vw, 0.875rem)" }}
                    >
                      {item.label}
                    </div>
                    <p
                      className="text-gray-500 dark:text-gray-400 group-hover:text-orange-100 transition-colors leading-relaxed"
                      style={{ fontSize: "clamp(0.7rem, 1vw, 0.8rem)", fontWeight: 300 }}
                    >
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ── PROCESS ── */}
      <section className="relative py-20 bg-gray-50 dark:bg-[#060d1a] overflow-hidden">
        <div className="ghost-num text-gray-900 dark:text-white">03</div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="mb-10"
          >
            <div className="text-[10px] font-semibold text-orange-500 tracking-[0.3em] uppercase mb-2">03</div>
            <div className="accent-bar w-8 mb-4" />
            <h2
              className="font-extrabold text-gray-900 dark:text-white uppercase"
              style={{ fontSize: "clamp(1.1rem, 2vw, 1.75rem)" }}
            >
              Our Cybersecurity Approach
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-gray-200 dark:bg-gray-700">
            {[
              { n: "I",   t: "Risk Assessment & Audit",         d: "Analyze vulnerabilities, threats, and attack vectors across your full infrastructure." },
              { n: "II",  t: "Security Architecture Design",    d: "Implement secure networks, cloud setups, and zero-trust system configurations." },
              { n: "III", t: "Monitoring & Threat Detection",   d: "24/7 real-time surveillance to detect anomalies and prevent breaches instantly." },
              { n: "IV",  t: "Incident Response & Improvement", d: "Rapid containment, forensic analysis, and continuous hardening of defenses." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.015 }}
                className="bg-white dark:bg-[#040810] p-7 group cursor-default relative overflow-hidden transition-transform"
              >
                <div
                  className="absolute top-3 right-4 font-extrabold text-gray-50 dark:text-gray-900 group-hover:text-orange-50 dark:group-hover:text-orange-950 transition-colors leading-none select-none"
                  style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}
                >
                  {item.n}
                </div>
                <div className="relative z-10">
                  <div className="accent-bar w-5 mb-4 group-hover:w-10 transition-all duration-300" />
                  <h3
                    className="font-bold text-gray-900 dark:text-white uppercase mb-2 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors leading-snug"
                    style={{ fontSize: "clamp(0.75rem, 1.3vw, 0.9rem)" }}
                  >
                    {item.t}
                  </h3>
                  <p
                    className="text-gray-500 dark:text-gray-400 leading-relaxed"
                    style={{ fontSize: "clamp(0.7rem, 1vw, 0.8rem)", fontWeight: 300 }}
                  >
                    {item.d}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* ── OFFERINGS ── */}
      <section className="py-20 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <motion.div
            className="md:col-span-4"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-[10px] font-semibold text-orange-500 tracking-[0.3em] uppercase mb-2">04</div>
            <div className="accent-bar w-8 mb-4" />
            <h2
              className="font-extrabold text-gray-900 dark:text-white uppercase leading-tight mb-3"
              style={{ fontSize: "clamp(1.1rem, 2vw, 1.5rem)" }}
            >
              Our Cybersecurity Services
            </h2>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed" style={{ fontSize: "clamp(0.7rem, 1vw, 0.8rem)", fontWeight: 300 }}>
              Comprehensive protection covering every layer of your digital infrastructure.
            </p>
          </motion.div>

          <div className="md:col-span-8 space-y-1">
            {[
              ["Network Security & Firewalls",       "Perimeter defense"],
              ["Endpoint Protection & Detection",    "Device-level security"],
              ["Cloud Security & Access Management", "Cloud-first protection"],
              ["Compliance & Regulatory Support",    "ISO, GDPR, SOC2"],
              ["Incident Response & Forensics",      "Breach containment"],
            ].map(([title, sub], i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                whileHover={{ x: 8 }}
                className="group flex items-center justify-between py-3.5 px-4 border-l-2 border-gray-200 dark:border-gray-800 hover:border-orange-500 hover:bg-orange-500/[0.04] transition-all duration-300 cursor-default"
              >
                <div>
                  <div
                    className="font-semibold text-gray-900 dark:text-white uppercase group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors"
                    style={{ fontSize: "clamp(0.72rem, 1.2vw, 0.85rem)" }}
                  >
                    {title}
                  </div>
                  <div className="text-[10px] text-gray-400 dark:text-gray-600 mt-0.5">{sub}</div>
                </div>
                <span className="text-gray-300 dark:text-gray-700 group-hover:text-orange-500 transition-colors text-base leading-none">→</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* ── IMPACT ── */}
      <section className="py-10 bg-gray-50 dark:bg-[#060d1a]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="mb-10"
          >
            <div className="text-[10px] font-semibold text-orange-500 tracking-[0.3em] uppercase mb-2">05</div>
            <div className="accent-bar w-8 mb-4" />
            <h2
              className="font-extrabold text-gray-900 dark:text-white uppercase"
              style={{ fontSize: "clamp(1.1rem, 2vw, 1.75rem)" }}
            >
              Secure Your Business, Build Trust
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
            <div className="space-y-5">
              {[
                "Minimize risk of data breaches and cyberattacks",
                "Protect customer trust and business reputation",
                "Ensure regulatory compliance and avoid penalties",
                "Enable safe scaling and digital transformation",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="flex gap-4 items-start group"
                >
                  <div className="accent-bar shrink-0 mt-2 group-hover:w-9 transition-all duration-300" style={{ width: 22, height: 2 }} />
                  <p
                    className="text-gray-700 dark:text-gray-300 leading-relaxed"
                    style={{ fontSize: "clamp(0.75rem, 1.1vw, 0.875rem)", fontWeight: 300 }}
                  >
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[["95%", "Threat Mitigation"], ["24/7", "Active Monitoring"], ["< 1hr", "Incident Response"], ["500+", "Rules Enforced"]].map(([val, label], i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.09 }}
                  whileHover={{ scale: 1.04 }}
                  className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-5 cursor-default btn-sharp group"
                >
                  <div className="accent-bar w-full mb-3" />
                  <div
                    className="font-extrabold text-gray-900 dark:text-white group-hover:text-orange-500 transition-colors leading-none"
                    style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)" }}
                  >
                    {val}
                  </div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">{label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-8 overflow-hidden bg-gray-50 dark:bg-[#020608]">
        <motion.div
          className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-16 text-center"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-[10px] font-semibold text-orange-400 tracking-[0.35em] uppercase mb-4">Service Status</div>

          <h2
            className="font-extrabold text-blue-500 uppercase leading-tight mb-4"
            style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)" }}
          >
            We Are <span className="text-orange-500">Coming Soon</span>
          </h2>

          <p
            className="text-gray-400 leading-relaxed max-w-md mx-auto mb-8"
            style={{ fontSize: "clamp(0.75rem, 1.1vw, 0.875rem)", fontWeight: 300 }}
          >
            This service is in final preparation. Contact us now to secure early access and priority onboarding.
          </p>

          <motion.button
            whileHover={{ scale: 1.04, backgroundColor: "#ea580c" }}
            whileTap={{ scale: 0.97 }}
            onClick={handleContact}
            className="btn-sharp bg-orange-500 text-white font-semibold text-[11px] px-8 py-3.5 uppercase tracking-widest transition-colors"
          >
            Contact Us Now
          </motion.button>
        </motion.div>
      </section>

    </div>
  );
};

export default CyberSecurity;
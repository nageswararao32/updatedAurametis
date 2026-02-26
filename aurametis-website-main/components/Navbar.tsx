import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Menu, X, Sun, Moon, ChevronDown,
  Globe, Smartphone, BrainCircuit, Sparkles, Rocket,
  SearchCode, Code2, Plug, CloudCog, BarChart3,
  PieChart, ShieldCheck, ArrowRight, MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../hooks/useTheme';
import headerLogoLight from '../assets/aurametis-header-logo-light.png';
import headerLogoDark from '../assets/aurametis-header-logo-dark.png';

// ─── 4 categories × 3 services each ─────────────────────────────────────────
const SERVICE_COLUMNS = [
  {
    category: 'Design & Growth',
    services: [
      { label: 'Design & Web Development',    icon: Globe,        desc: 'Pixel-perfect, performant',  route: '/web-dev' },
      { label: 'Mobile App Development',      icon: Smartphone,   desc: 'iOS & Android native',       route: '/app-dev' },
      { label: 'SEO & Cloud Solutions',       icon: SearchCode,   desc: 'Rank & scale globally',      route: '/seo-cloud' },
    ],
  },
  {
    category: 'AI & Intelligence',
    services: [
      { label: 'AI Integration & Automation', icon: BrainCircuit, desc: 'Workflows that think',       route: '/ai-automation' },
      { label: 'Custom AI Solutions',         icon: Sparkles,     desc: 'Bespoke LLM systems',        route: '/custom-ai' },
      { label: 'MVP to Scale Partnership',    icon: Rocket,       desc: 'From idea to traction',      route: '/mvp-scale' },
    ],
  },
  // {
  //   category: 'Engineering',
  //   services: [
  //     { label: 'Full-Stack Development',      icon: Code2,        desc: 'End-to-end engineering',     route: '/fullstack' },
  //     { label: 'API Design & Integration',    icon: Plug,         desc: 'Connect anything',           route: '/api-integration' },
  //     { label: 'Cloud Infra & DevOps',        icon: CloudCog,     desc: 'Ship with confidence',       route: '/devops' },
  //   ],
  // },
  {
    category: 'Data & Security',
    services: [
      { label: 'Data Analytics & Insights',   icon: BarChart3,    desc: 'Data-driven decisions',      route: '/data-analytics' },
      { label: 'Cloud Infra & DevOps',       icon: CloudCog,    desc: 'Ship with confidence',       route: '/devops' },
      { label: 'Cybersecurity Solutions',     icon: ShieldCheck,  desc: 'Defence-grade protection',   route: '/cybersecurity' },
    ],
  },
];

const ALL_SERVICES = SERVICE_COLUMNS.flatMap(c => c.services);

const NAV_ITEMS = [
  { id: 'services', label: 'What We Do',  to: 'services', hasMega: true },
  { id: 'projects', label: 'What We’ve Built',  to: 'projects' },
  { id: 'products', label: 'Products',    to: 'products' },
  { id: 'process',  label: 'How We Work', to: 'process' },
  { id: 'about',    label: 'About Us',    to: 'about' },
  { id: 'careers',  label: 'Careers',     to: '/careers', isExternal: true },
  { id: 'contact',  label: 'Contact Us',  to: 'contact',  isCta: true },
];

const AMBER = '#F59E0B';

// ─────────────────────────────────────────────────────────────────────────────
export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen]                         = useState(false);
  const [scrolled, setScrolled]                     = useState(false);
  const [activeSection, setActiveSection]           = useState('');
  const [megaOpen, setMegaOpen]                     = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const megaRef  = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const isDark   = theme === 'dark';

  // ── Navigation ────────────────────────────────────────────────────────────
  const handleNav = (to: string, isExternal?: boolean) => {
    setIsOpen(false); setMegaOpen(false);
    if (isExternal) { navigate(to); return; }
    const path = to === 'hero' ? '/' : `/${to}`;
    if (location.pathname === path || (location.pathname === '/' && to === 'hero')) {
      document.getElementById(to)?.scrollIntoView({ behavior: 'smooth' });
    } else navigate(path);
  };

  const handleServiceNav = (route: string) => {
    setIsOpen(false); setMegaOpen(false);
    navigate(route);
  };

  const handleContactNav = () => {
    setIsOpen(false); setMegaOpen(false);
    if (location.pathname === '/') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#contact');
    }
  };

  // ── Scroll listener ───────────────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let cur = 'hero';
      for (const item of NAV_ITEMS.filter(i => !i.isExternal)) {
        const el = document.getElementById(item.to);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= 150 && r.bottom >= 150) { cur = item.to; break; }
        }
      }
      setActiveSection(cur);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  // ── Outside-click close ───────────────────────────────────────────────────
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const onEnter = () => { if (timerRef.current) clearTimeout(timerRef.current); setMegaOpen(true); };
  const onLeave = () => { timerRef.current = setTimeout(() => setMegaOpen(false), 180); };

  return (
    <>
      <style>{`
        /* ── Navbar shell ───────────────────────────────────── */
        .nav-transparent { background: transparent; }
        .nav-scrolled-light {
          background: rgba(255,255,255,0.94);
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(0,0,0,0.06);
          box-shadow: 0 1px 24px rgba(0,0,0,0.06);
        }
        .nav-scrolled-dark {
          background: rgba(10,10,12,0.92);
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.04);
          box-shadow: 0 1px 24px rgba(0,0,0,0.4);
        }

        /* ── Nav link ───────────────────────────────────────── */
        .nav-link {
          font-family: 'Inter', sans-serif;
          font-size: 13.5px; font-weight: 500; letter-spacing: 0.01em;
          cursor: pointer; background: none; border: none; outline: none;
          padding: 6px 0; position: relative;
          transition: color 0.18s; white-space: nowrap;
        }
        .nav-link::after {
          content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
          height: 1.5px; background: ${AMBER}; border-radius: 2px;
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.22s cubic-bezier(0.4,0,0.2,1);
        }
        .nav-link:hover::after,
        .nav-link.nav-active::after { transform: scaleX(1); }

        /* ── CTA button ─────────────────────────────────────── */
        .nav-cta {
          font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 600;
          padding: 9px 22px; border-radius: 8px; border: none; cursor: pointer;
          background: ${AMBER}; color: #1a0f00; transition: all 0.2s;
          box-shadow: 0 2px 12px rgba(245,158,11,0.28);
        }
        .nav-cta:hover {
          background: #FBBF24;
          box-shadow: 0 4px 20px rgba(245,158,11,0.46);
          transform: translateY(-1px);
        }

        /* ── Mega menu shell ────────────────────────────────── */
        .mega-dark {
          background: #0f0f11;
          border: 1px solid rgba(255,255,255,0.07);
          box-shadow: 0 24px 80px rgba(0,0,0,0.70);
        }
        .mega-light {
          background: #ffffff;
          border: 1px solid rgba(0,0,0,0.08);
          box-shadow: 0 24px 80px rgba(0,0,0,0.11);
        }

        /* ── Category header ────────────────────────────────── */
        .cat-header {
          font-family: 'Inter', sans-serif;
          font-size: 9.5px; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          margin-bottom: 14px;
          display: flex; align-items: center; gap: 10px;
        }
        .cat-header::after {
          content: ''; flex: 1; height: 1px;
        }
        .cat-header-dark  { color: #52525b; }
        .cat-header-dark::after  { background: rgba(255,255,255,0.07); }
        .cat-header-light { color: #a1a1aa; }
        .cat-header-light::after { background: rgba(0,0,0,0.08); }

        /* ── Service row ────────────────────────────────────── */
        .svc-row {
          display: flex; align-items: flex-start; gap: 12px;
          padding: 9px 10px; border-radius: 10px;
          cursor: pointer; transition: background 0.14s;
          margin-bottom: 2px;
        }
        .svc-row:hover { background: rgba(245,158,11,0.07); }
        .svc-row:hover .svc-icon { background: rgba(245,158,11,0.18); }

        .svc-icon {
          width: 34px; height: 34px; border-radius: 9px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          background: rgba(245,158,11,0.10);
          transition: background 0.14s;
          margin-top: 1px;
        }
        .svc-name {
          font-family: 'Inter', sans-serif;
          font-size: 13px; font-weight: 600; line-height: 1.35;
          margin-bottom: 2px;
        }
        .svc-desc {
          font-family: 'Inter', sans-serif;
          font-size: 11.5px; font-weight: 400; line-height: 1.3;
        }

        /* ── Column divider ─────────────────────────────────── */
        .col-divider-dark  { border-left: 1px solid rgba(255,255,255,0.05); }
        .col-divider-light { border-left: 1px solid rgba(0,0,0,0.07); }

        /* ── Bottom CTA strip ───────────────────────────────── */
        .cta-strip-dark  {
          border-top: 1px solid rgba(255,255,255,0.05);
          background: rgba(255,255,255,0.02);
        }
        .cta-strip-light {
          border-top: 1px solid rgba(0,0,0,0.06);
          background: rgba(0,0,0,0.02);
        }

        .cta-strip-btn {
          font-family: 'Inter', sans-serif; font-size: 12.5px; font-weight: 600;
          padding: 8px 18px; border-radius: 8px; border: none; cursor: pointer;
          background: ${AMBER}; color: #1a0f00;
          display: flex; align-items: center; gap: 6px;
          white-space: nowrap; flex-shrink: 0;
          transition: all 0.2s;
          box-shadow: 0 2px 10px rgba(245,158,11,0.28);
        }
        .cta-strip-btn:hover {
          background: #FBBF24;
          box-shadow: 0 4px 16px rgba(245,158,11,0.46);
          transform: translateY(-1px);
        }
      `}</style>

      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? isDark ? 'nav-scrolled-dark' : 'nav-scrolled-light'
            : 'nav-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-[72px]">

            {/* Logo */}
            <div className="cursor-pointer flex-shrink-0" onClick={() => handleNav('hero')}>
              <img
                src={isDark ? headerLogoDark : headerLogoLight}
                alt="AuraMetis"
                className="h-[42px] w-auto object-contain"
              />
            </div>

            {/* ── Desktop Nav ── */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_ITEMS.map(item => {
                const isActive = item.isExternal
                  ? location.pathname === item.to
                  : activeSection === item.to
                    || location.pathname === `/${item.to}`
                    || (item.to === 'hero' && location.pathname === '/');

                /* ── Mega menu ── */
                if (item.hasMega) return (
                  <div
                    key={item.id}
                    ref={megaRef}
                    className="relative"
                    onMouseEnter={onEnter}
                    onMouseLeave={onLeave}
                  >
                    <button
                      className={`nav-link flex items-center gap-1.5 ${isActive || megaOpen ? 'nav-active' : ''} ${isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}
                    >
                      {item.label}
                      <ChevronDown
                        size={11}
                        className={`transition-transform duration-200 mt-0.5 ${megaOpen ? 'rotate-180' : ''}`}
                        style={{ color: AMBER }}
                      />
                    </button>

                    <AnimatePresence>
                      {megaOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 14, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 14, scale: 0.98 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className={`absolute top-full left-1/2 -translate-x-1/2 mt-5 w-[920px] rounded-2xl overflow-hidden ${isDark ? 'mega-dark' : 'mega-light'}`}
                        >

                          {/* ── 4 columns ── */}
                          <div className="grid grid-cols-3 p-6 gap-0">
                            {SERVICE_COLUMNS.map((col, ci) => (
                              <div
                                key={ci}
                                className={`px-4 ${ci > 0 ? (isDark ? 'col-divider-dark' : 'col-divider-light') : ''}`}
                              >
                                {/* Category header */}
                                <div className={`cat-header ${isDark ? 'cat-header-dark' : 'cat-header-light'}`}>
                                  {col.category}
                                </div>

                                {/* Services */}
                                {col.services.map((svc, si) => {
                                  const Icon = svc.icon;
                                  return (
                                    <div
                                      key={si}
                                      className="svc-row"
                                      onClick={() => handleServiceNav(svc.route)}
                                    >
                                      <div className="svc-icon">
                                        <Icon size={15} style={{ color: AMBER }} />
                                      </div>
                                      <div>
                                        <div className={`svc-name ${isDark ? 'text-slate-100' : 'text-stone-800'}`}>
                                          {svc.label}
                                        </div>
                                        <div className={`svc-desc ${isDark ? 'text-slate-500' : 'text-stone-400'}`}>
                                          {svc.desc}
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            ))}
                          </div>

                          {/* ── Bottom CTA strip ── */}
                          <div
                            className={`flex items-center justify-between px-8 py-4 gap-4 ${isDark ? 'cta-strip-dark' : 'cta-strip-light'}`}
                          >
                            <div className="flex items-center gap-2.5">
                              <MessageCircle size={15} style={{ color: AMBER, flexShrink: 0 }} />
                              <p
                                className={`text-[13px] ${isDark ? 'text-slate-400' : 'text-stone-500'}`}
                                style={{ fontFamily: "'Inter', sans-serif" }}
                              >
                                <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-stone-700'}`}>
                                  Not sure where to start?
                                </span>
                                {' '}We'll find the right solution together.
                              </p>
                            </div>
                            <button className="cta-strip-btn" onClick={handleContactNav}>
                              Talk to Us <ArrowRight size={13} />
                            </button>
                          </div>

                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );

                /* ── CTA ── */
                if (item.isCta) return (
                  <button key={item.id} className="nav-cta" onClick={() => handleNav(item.to)}>
                    {item.label}
                  </button>
                );

                /* ── Regular link ── */
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.to, item.isExternal)}
                    className={`nav-link ${isActive ? 'nav-active' : ''} ${isDark ? 'text-slate-300 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
                  >
                    {item.label}
                  </button>
                );
              })}

              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-full transition-colors ${isDark ? 'text-slate-500 hover:text-amber-400' : 'text-slate-400 hover:text-amber-500'}`}
              >
                {isDark ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>

            {/* ── Mobile top bar ── */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className={`p-2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}
              >
                {isDark ? <Sun size={17} /> : <Moon size={17} />}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={isDark ? 'text-slate-300 p-1' : 'text-slate-700 p-1'}
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile dropdown ── */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className={`md:hidden overflow-hidden border-t ${isDark ? 'bg-[#0f0f11] border-white/[0.05]' : 'bg-white border-stone-100'}`}
            >
              <div className="px-4 py-3 space-y-0.5">
                {NAV_ITEMS.map(item => {
                  const isActive = activeSection === item.to || location.pathname === `/${item.to}`;

                  if (item.hasMega) return (
                    <div key={item.id}>
                      <button
                        onClick={() => setMobileServicesOpen(o => !o)}
                        className={`w-full flex justify-between items-center px-3 py-3 rounded-xl text-[14px] font-medium ${isDark ? 'text-slate-300' : 'text-stone-700'}`}
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {item.label}
                        <ChevronDown
                          size={14}
                          style={{ color: AMBER }}
                          className={`transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
                        />
                      </button>

                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden ml-2"
                          >
                            {/* Show each category group */}
                            {SERVICE_COLUMNS.map((col, ci) => (
                              <div key={ci}>
                                <p
                                  className={`px-3 pt-3 pb-1 text-[9.5px] font-bold uppercase tracking-widest ${isDark ? 'text-stone-600' : 'text-stone-400'}`}
                                  style={{ fontFamily: "'Inter', sans-serif" }}
                                >
                                  {col.category}
                                </p>
                                {col.services.map((svc, si) => {
                                  const Icon = svc.icon;
                                  return (
                                    <button
                                      key={si}
                                      onClick={() => handleServiceNav(svc.route)}
                                      className={`flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg text-[13px] transition-colors ${isDark ? 'text-slate-400 hover:text-slate-200' : 'text-stone-600 hover:text-stone-900'}`}
                                      style={{ fontFamily: "'Inter', sans-serif" }}
                                    >
                                      <div
                                        className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                                        style={{ background: 'rgba(245,158,11,0.10)' }}
                                      >
                                        <Icon size={13} style={{ color: AMBER }} />
                                      </div>
                                      <div>
                                        <div className="font-semibold leading-snug">{svc.label}</div>
                                        <div className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-600' : 'text-stone-400'}`}>{svc.desc}</div>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            ))}

                            {/* Mobile CTA */}
                            <div
                              className={`mx-3 mt-4 mb-2 p-3 rounded-xl flex items-center justify-between gap-3 ${isDark ? 'bg-white/[0.03] border border-white/[0.05]' : 'bg-amber-50 border border-amber-100'}`}
                            >
                              <span
                                className={`text-[12px] leading-snug ${isDark ? 'text-slate-400' : 'text-stone-500'}`}
                                style={{ fontFamily: "'Inter', sans-serif" }}
                              >
                                <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-stone-700'}`}>Not sure where to start?</span>
                                {' '}We'll find the right solution.
                              </span>
                              <button
                                onClick={handleContactNav}
                                className="text-[12px] font-semibold px-3 py-2 rounded-lg flex items-center gap-1.5 flex-shrink-0 transition-all"
                                style={{ fontFamily: "'Inter', sans-serif", background: AMBER, color: '#1a0f00', border: 'none', cursor: 'pointer' }}
                              >
                                Talk to Us <ArrowRight size={11} />
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNav(item.to, item.isExternal)}
                      className={`block w-full text-left px-3 py-3 rounded-xl text-[14px] relative transition-colors ${
                        isActive
                          ? (isDark ? 'text-white bg-white/5' : 'text-stone-900 bg-stone-50')
                          : (isDark ? 'text-slate-400' : 'text-stone-600')
                      }`}
                      style={{ fontFamily: "'Inter', sans-serif", fontWeight: isActive ? 600 : 500 }}
                    >
                      {isActive && (
                        <span
                          className="absolute left-0 top-2.5 bottom-2.5 w-[2px] rounded-r-full"
                          style={{ background: AMBER }}
                        />
                      )}
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
import React, { useState, useRef } from 'react';
import { ArrowUpRight, MessageSquare, Users, Clock, Truck, Sparkles } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { useData } from '../context/DataContext';
import { PRODUCT_HIGHLIGHTS } from '../constants';

// ─── Per-product icon map ─────────────────────────────────────────────────────
const PRODUCT_ICONS: Record<string, React.ElementType> = {
  'rag-chat': MessageSquare,
  'ems-pro': Users,
  timesheet: Clock,
  'food-delivery': Truck,
};

// ─── Gradient palette (one per product slot) ──────────────────────────────────
const GRADIENTS = [
  'from-blue-500 to-cyan-500',
  'from-violet-500 to-pink-500',
  'from-emerald-500 to-teal-500',
  'from-orange-500 to-red-500',
];

type StatusKey = 'Live' | 'Beta' | 'Planning';

const STATUS_CONFIG: Record<StatusKey, { label: string; classes: string; pulse?: boolean }> = {
  Live: {
    label: 'Live',
    classes: `
      bg-emerald-100 text-emerald-800
      dark:bg-emerald-900/50 dark:text-emerald-300
    `,
    pulse: true,
  },
  Beta: {
    label: 'Beta',
    classes: `
      bg-blue-100 text-blue-800
      dark:bg-blue-900/50 dark:text-blue-300
    `,
  },
  Planning: {
    label: 'Coming Soon',
    classes: `
      bg-orange-100 text-orange-800
      dark:bg-orange-900/50 dark:text-orange-300
    `,
  },
};
// ─── Component ────────────────────────────────────────────────────────────────
export const Products: React.FC = () => {
  const { products } = useData();
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const visibleProducts = products.filter((p) => p.isVisible);

  const handleFreeTrial = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={ref}
      id="products"
      className="py-8 md:py-10 bg-white dark:bg-ngt-dark overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">


        {/* ───────── Section Header (Brand Aligned) ───────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative text-center mb-24 md:mb-28"
        >
          {/* Subtle ambient glow matching brand color */}
          <div className="absolute inset-0 flex justify-center pointer-events-none">
            <div className="w-[420px] h-[180px] bg-ngt-blue/5 dark:bg-ngt-blue/10 blur-3xl rounded-full" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-3 mb-7"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ngt-blue opacity-40" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-ngt-blue" />
            </span>

            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-600 dark:text-slate-400">
              Our Products
            </span>
          </motion.div>

          {/* Heading */}
          <h2 className="relative text-3xl sm:text-4xl md:text-5xl 
  font-semibold leading-tight tracking-tight 
  text-slate-900 dark:text-slate-100 mb-6">
            Built to Solve{' '}
            <span className="relative inline-block font-bold text-ngt-blue">
              Real Problems

            </span>
          </h2>

          {/* Description */}
          <p className="relative text-base md:text-lg 
  text-slate-600 dark:text-slate-400 
  max-w-2xl mx-auto leading-relaxed font-normal">
            Innovative internal tools and SaaS platforms crafted for modern
            teams and enterprises.
          </p>
        </motion.div>

        {visibleProducts.length > 0 ? (
          <div className="border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
            {visibleProducts.map((product, index) => {
              const isEven = index % 2 === 0;
              const isHovered = hoveredIndex === index;
              const gradient = GRADIENTS[index % GRADIENTS.length];
              const Icon = PRODUCT_ICONS[product.id] ?? MessageSquare;
              const highlights = PRODUCT_HIGHLIGHTS[product.id] ?? product.tags;
              const sc = STATUS_CONFIG[product.status as StatusKey] ?? STATUS_CONFIG.Planning;

              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 48 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.12, duration: 0.65, ease: 'easeOut' }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onTouchStart={() => setHoveredIndex(index)}
                  onTouchEnd={() => setTimeout(() => setHoveredIndex(null), 600)}
                  className={`relative grid md:grid-cols-2 transition-shadow duration-500 ${isHovered ? 'shadow-2xl dark:shadow-slate-900/60 z-10' : 'z-0'
                    }`}
                >

                  <motion.div
                    animate={{ backgroundColor: isHovered ? '#f8fafc' : '#ffffff' }}
                    transition={{ duration: 0.4 }}
                    className={`
                      relative p-8 md:p-12 lg:p-16 flex flex-col justify-center overflow-hidden
                      bg-white dark:bg-ngt-dark
                      ${!isEven ? 'md:order-2' : ''}
                    `}
                  >
                    {/* Ambient gradient wash */}
                    <motion.div
                      animate={{ opacity: isHovered ? 0.08 : 0, scale: isHovered ? 1 : 0.88 }}
                      transition={{ duration: 0.55 }}
                      className={`absolute inset-0 bg-gradient-to-br ${gradient} pointer-events-none`}
                    />

                    <div className="relative z-10">

                      {/* Icon box */}
                      <motion.div
                        animate={{ scale: isHovered ? 1.07 : 1, rotate: isHovered ? 4 : 0 }}
                        transition={{ duration: 0.4 }}
                        className="mb-7"
                      >
                        <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}>
                          <motion.div
                            animate={{ rotate: isHovered ? 360 : 0 }}
                            transition={{ duration: 0.75, ease: 'easeInOut' }}
                          >
                            <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" strokeWidth={1.5} />
                          </motion.div>
                        </div>
                      </motion.div>

                      {/* Status + Version row */}
                      <div className="flex items-center gap-2.5 mb-4 flex-wrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.16em] ${sc.classes}`}
                        >
                          {sc.pulse && (
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          )}
                          {sc.label}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 dark:text-blue-500 bg-slate-100 dark:bg-gray-50 px-2.5 py-1 rounded-full">
                          {product.version}
                        </span>
                      </div>

                      {/* Product name */}
                      <h3 className="text-2xl md:text-3xl lg:text-[2rem] font-semibold text-slate-900 dark:text-orange-500 mb-4 leading-snug tracking-tight">
                        {product.name}
                      </h3>

                      {/* Description */}
                      <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal mb-7 max-w-md">
                        {product.description}
                      </p>

                      {/* Animated accent bar */}
                      <motion.div
                        className={`h-[2px] rounded-full bg-gradient-to-r ${gradient}`}
                        animate={{ width: isHovered ? '130px' : '52px' }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                      />
                    </div>
                  </motion.div>

                  <motion.div
                    animate={{ backgroundColor: isHovered ? '#ffffff' : '#f8fafc' }}
                    transition={{ duration: 0.4 }}
                    className={`
                      p-8 md:p-12 lg:p-16 flex flex-col justify-center
                      bg-slate-50 dark:bg-slate-900
                      border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800
                      ${!isEven ? 'md:order-1' : ''}
                    `}
                  >
                    {/* Label */}
                   <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 mb-7">
                      Key Highlights
                    </p>

                    {/* Highlights rows */}
                    <div className="space-y-[18px] mb-10">
                      {highlights.map((item, hIndex) => (
                        <motion.div
                          key={hIndex}
                          initial={{ opacity: 0, x: isEven ? 22 : -22 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{
                            delay: index * 0.12 + hIndex * 0.055 + 0.28,
                            duration: 0.5,
                            ease: 'easeOut',
                          }}
                          whileHover={{ x: isEven ? 7 : -7 }}
                          className="flex items-center gap-4 group cursor-default"
                        >
                          {/* Gradient square bullet */}
                          <motion.div
                            animate={{ scale: isHovered ? 1.5 : 1 }}
                            transition={{ duration: 0.3 }}
                            className={`w-2 h-2 shrink-0 rounded-sm bg-gradient-to-br ${gradient}`}
                          />

                         <p className="flex-1 text-sm md:text-base text-slate-700 dark:text-dark-300 font-normal leading-relaxed">
                            {item}
                          </p>

                          {/* Arrow — visible when row is hovered */}
                          <motion.div
                            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -8 }}
                            transition={{ duration: 0.3 }}
                          >
                            <ArrowUpRight
                              className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0"
                              strokeWidth={2}
                            />
                          </motion.div>
                        </motion.div>
                      ))}
                    </div>

                    {/* ── Get a Free Trial CTA ─────────────────────────── */}
                    <motion.button
                      onClick={handleFreeTrial}
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.97, y: 0 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      className={`
                        self-start relative inline-flex items-center gap-2.5
                        px-6 py-3
                        rounded-full
                        bg-gradient-to-r ${gradient}
                        text-white text-[13px] font-semibold tracking-wide
                        shadow-md
                        overflow-hidden
                        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ngt-blue
                        group/btn
                      `}
                    >
                      {/* Shimmer sweep on hover */}
                      <span
                        className="absolute inset-0 bg-white/20 opacity-0 group-hover/btn:opacity-100 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-all duration-700 ease-in-out pointer-events-none"
                      />
                      <span>Get a Free Trial</span>

                      <motion.span
                        animate={{ x: isHovered ? 4 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                      </motion.span>
                    </motion.button>
                  </motion.div>

                </motion.div>
              );
            })}
          </div>
        ) : (
          <p className="text-center text-slate-500 dark:text-slate-400 mt-12 text-base font-normal">
            No products available at this time.
          </p>
        )}
      </div>
    </section>
  );
};

export default Products;
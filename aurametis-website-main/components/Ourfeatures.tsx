import { BarChart3, BrainCircuit, Building2, Cpu, Rocket, ShieldCheck, Database, Code2, Cloud, Lock, Smartphone } from "lucide-react";
import React, { useState } from "react";
import { motion } from "framer-motion";

const OurFeatures: React.FC = () => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const gridFeatures = [
        {
            icon: <BrainCircuit className="w-5 h-5 md:w-6 md:h-6" />,
            title: "AI-First Strategic Engineering",
            desc: "We design systems where artificial intelligence is embedded at the architectural level — enabling predictive automation, intelligent workflows, and long-term adaptability.",
            color: "bg-blue-500",
            position: "left",
        },
        {
            icon: <Building2 className="w-5 h-5 md:w-6 md:h-6" />,
            title: "Enterprise-Grade Governance",
            desc: "Structured processes, security-first architecture, documentation standards, and compliance-ready systems built for enterprise reliability.",
            color: "bg-purple-500",
            position: "left",
        },
        {
            icon: <Rocket className="w-5 h-5 md:w-6 md:h-6" />,
            title: "Startup-Speed Execution",
            desc: "Agile development cycles, rapid prototyping, and outcome-driven milestones — delivering measurable progress without enterprise bureaucracy.",
            color: "bg-orange-500",
            position: "left",
        },
        {
            icon: <ShieldCheck className="w-5 h-5 md:w-6 md:h-6" />,
            title: "Security & Risk Intelligence",
            desc: "Proactive risk mitigation, secure system design, encrypted infrastructure, and resilient architectures prepared for real-world scale.",
            color: "bg-red-500",
            position: "right",
        },
        {
            icon: <BarChart3 className="w-5 h-5 md:w-6 md:h-6" />,
            title: "Outcome-Focused Delivery Model",
            desc: "We measure success by business impact — performance metrics, operational efficiency, cost reduction, and growth acceleration.",
            color: "bg-teal-500",
            position: "right",
        },
        {
            icon: <Cpu className="w-5 h-5 md:w-6 md:h-6" />,
            title: "Future-Ready Infrastructure",
            desc: "Cloud-native, modular, and AI-adaptive systems engineered to evolve with technology shifts, market demands, and user growth.",
            color: "bg-cyan-500",
            position: "right",
        },
    ];

    const leftFeatures = gridFeatures.filter((f) => f.position === "left");
    const rightFeatures = gridFeatures.filter((f) => f.position === "right");

    return (
        <div className="pt-16 pb-20 bg-gradient-to-b from-white via-gray-50 to-white dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 min-h-screen overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="text-center mb-14 md:mb-20"
                >
                    <span
                        className="block mb-4 text-[11px] md:text-xs font-semibold uppercase tracking-[0.25em]
    text-slate-500 dark:text-slate-400"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Core Capabilities
                    </span>

                    <h2
                        className="text-[28px] sm:text-[34px] md:text-[40px] lg:text-[44px]
    font-semibold leading-[1.15] tracking-[-0.02em]
    text-slate-900 dark:text-white"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Engineering. Intelligence. Scale.
                    </h2>

                    <p
                        className="mt-5 text-[15px] md:text-[16px]
    max-w-2xl mx-auto leading-relaxed
    text-slate-600 dark:text-slate-400"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        We combine AI innovation, enterprise architecture, and startup-speed execution
                        to build technology systems designed for long-term business impact.
                    </p>
                </motion.div>

                {/* Main Layout */}
                <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
                    {/* Left Features */}
                    <div className="lg:col-span-4 space-y-6 md:space-y-8">
                        {leftFeatures.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.15 }}
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                                className="group relative"
                            >
                                <motion.div
                                    whileHover={{ x: 10, boxShadow: "0 10px 30px rgba(0,0,0,0.15)" }}
                                    transition={{ duration: 0.3 }}
                                    className={`relative p-4 md:p-6 rounded-2xl bg-white dark:bg-gray-800 border-2 transition-all duration-300 ${hoveredIndex === index
                                            ? "border-blue-500 dark:border-blue-400 shadow-xl"
                                            : "border-gray-200 dark:border-gray-700"
                                        }`}
                                >
                                    <div className="flex items-start gap-4">
                                        <motion.div
                                            whileHover={{ rotate: 360, scale: 1.1 }}
                                            transition={{ duration: 0.5 }}
                                            className={`flex-shrink-0 p-3 rounded-xl ${feature.color} text-white shadow-lg`}
                                        >
                                            {feature.icon}
                                        </motion.div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white mb-2">
                                                {feature.title}
                                            </h3>
                                            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                                {feature.desc}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Hover indicator */}
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: hoveredIndex === index ? "100%" : "0%" }}
                                        transition={{ duration: 0.3 }}
                                        className={`absolute bottom-0 left-0 h-1 ${feature.color} rounded-b-2xl`}
                                    />
                                </motion.div>

                                {/* Connection Line to Center */}
                                <svg
                                    className="hidden lg:block absolute top-1/2 -right-4 w-8 h-2 pointer-events-none"
                                    style={{ transform: "translateY(-50%)" }}
                                >
                                    <motion.line
                                        x1="0"
                                        y1="1"
                                        x2="32"
                                        y2="1"
                                        stroke={hoveredIndex === index ? "#3b82f6" : "#e5e7eb"}
                                        strokeWidth={hoveredIndex === index ? "3" : "2"}
                                        strokeDasharray="4,4"
                                        animate={{
                                            strokeDashoffset: hoveredIndex === index ? [0, -8] : 0,
                                        }}
                                        transition={{
                                            duration: 0.5,
                                            repeat: hoveredIndex === index ? Infinity : 0,
                                            ease: "linear",
                                        }}
                                        className=" dark:stroke-gray-700"
                                    />
                                </svg>
                            </motion.div>
                        ))}
                    </div>

                    <div className="lg:col-span-4 flex items-center justify-center py-8 lg:py-0">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative h-[400px] md:h-[500px] w-full max-w-[400px] flex items-center justify-center perspective-1000"
                        >
                            {/* Central AI Sphere */}
                            <div className="relative w-32 h-32 md:w-40 md:h-40 bg-blue-600 dark:bg-orange-500 rounded-full flex items-center justify-center shadow-[0_0_60px_rgba(37,99,235,0.5)] dark:shadow-[0_0_60px_rgba(249,115,22,0.5)] animate-pulse z-20">
                                <div className="absolute inset-1 bg-white dark:bg-white rounded-full opacity-20 blur-sm"></div>
                                <span className="text-lg md:text-2xl font-black text-white tracking-widest z-10 drop-shadow-lg">
                                    AuraMetis
                                </span>
                            </div>

                            {/* Orbiting Icons Rings */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                {/* Inner Ring */}
                                <div className="absolute w-[280px] h-[280px] border border-dashed border-slate-300 dark:border-slate-700 rounded-full animate-spin-slow">
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-slate-800 p-3 rounded-full shadow-lg border border-slate-200 dark:border-slate-700">
                                        <Database className="w-6 h-6 text-blue-600 dark:text-orange-500" />
                                    </div>
                                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white dark:bg-slate-800 p-3 rounded-full shadow-lg border border-slate-200 dark:border-slate-700">
                                        <Code2 className="w-6 h-6 text-purple-500" />
                                    </div>
                                </div>

                                {/* Outer Ring */}
                                <div className="absolute w-[400px] h-[400px] border border-slate-200 dark:border-slate-800 rounded-full animate-spin-reverse-slow opacity-60">
                                    <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 bg-white dark:bg-slate-800 p-3 rounded-full shadow-lg border border-slate-200 dark:border-slate-700">
                                        <Cloud className="w-6 h-6 text-sky-500" />
                                    </div>
                                    <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-slate-800 p-3 rounded-full shadow-lg border border-slate-200 dark:border-slate-700">
                                        <Lock className="w-6 h-6 text-green-500" />
                                    </div>
                                    <div className="absolute bottom-[15%] right-[15%] bg-white dark:bg-slate-800 p-3 rounded-full shadow-lg border border-slate-200 dark:border-slate-700">
                                        <Smartphone className="w-6 h-6 text-pink-500" />
                                    </div>
                                </div>
                            </div>

                            {/* Connection Lines from center to features */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
                                {/* Left connections */}
                                {leftFeatures.map((_, index) => (
                                    <motion.line
                                        key={`left-${index}`}
                                        x1="50%"
                                        y1="50%"
                                        x2="0%"
                                        y2={`${15 + index * 30}%`}
                                        stroke={hoveredIndex === index ? "#3b82f6" : "#e5e7eb"}
                                        strokeWidth={hoveredIndex === index ? "3" : "1.5"}
                                        strokeDasharray="5,5"
                                        animate={{
                                            strokeDashoffset: hoveredIndex === index ? [0, -10] : 0,
                                            opacity: hoveredIndex === index ? 1 : 0.3,
                                        }}
                                        transition={{
                                            strokeDashoffset: {
                                                duration: 1,
                                                repeat: hoveredIndex === index ? Infinity : 0,
                                                ease: "linear",
                                            },
                                            opacity: { duration: 0.3 },
                                        }}
                                        className="hidden lg:block dark:orange-600"
                                    />
                                ))}

                                {/* Right connections */}
                                {rightFeatures.map((_, index) => {
                                    const featureIndex = index + 3;
                                    return (
                                        <motion.line
                                            key={`right-${index}`}
                                            x1="50%"
                                            y1="50%"
                                            x2="100%"
                                            y2={`${15 + index * 30}%`}
                                            stroke={hoveredIndex === featureIndex ? "#3b82f6" : "#e5e7eb"}
                                            strokeWidth={hoveredIndex === featureIndex ? "3" : "1.5"}
                                            strokeDasharray="5,5"
                                            animate={{
                                                strokeDashoffset: hoveredIndex === featureIndex ? [0, -10] : 0,
                                                opacity: hoveredIndex === featureIndex ? 1 : 0.3,
                                            }}
                                            transition={{
                                                strokeDashoffset: {
                                                    duration: 1,
                                                    repeat: hoveredIndex === featureIndex ? Infinity : 0,
                                                    ease: "linear",
                                                },
                                                opacity: { duration: 0.3 },
                                            }}
                                            className="hidden lg:block dark:stroke-orange-600"
                                        />
                                    );
                                })}
                            </svg>
                        </motion.div>
                    </div>

                    {/* Right Features */}
                    <div className="lg:col-span-4 space-y-6 md:space-y-8">
                        {rightFeatures.map((feature, index) => {
                            const featureIndex = index + 3;
                            return (
                                <motion.div
                                    key={featureIndex}
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6, delay: index * 0.15 }}
                                    onMouseEnter={() => setHoveredIndex(featureIndex)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                    className="group relative"
                                >
                                    <motion.div
                                        whileHover={{ x: -10, boxShadow: "0 10px 30px rgba(0,0,0,0.15)" }}
                                        transition={{ duration: 0.3 }}
                                        className={`relative p-4 md:p-6 rounded-2xl bg-white dark:bg-gray-800 border-2 transition-all duration-300 ${hoveredIndex === featureIndex
                                                ? "border-blue-500 dark:border-blue-400 shadow-xl"
                                                : "border-gray-200 dark:border-gray-700"
                                            }`}
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="flex-1 min-w-0 text-right lg:text-left">
                                                <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white mb-2">
                                                    {feature.title}
                                                </h3>
                                                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                                    {feature.desc}
                                                </p>
                                            </div>
                                            <motion.div
                                                whileHover={{ rotate: 360, scale: 1.1 }}
                                                transition={{ duration: 0.5 }}
                                                className={`flex-shrink-0 p-3 rounded-xl ${feature.color} text-white shadow-lg order-first lg:order-last`}
                                            >
                                                {feature.icon}
                                            </motion.div>
                                        </div>

                                        {/* Hover indicator */}
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: hoveredIndex === featureIndex ? "100%" : "0%" }}
                                            transition={{ duration: 0.3 }}
                                            className={`absolute bottom-0 left-0 h-1 ${feature.color} rounded-b-2xl`}
                                        />
                                    </motion.div>

                                    {/* Connection Line to Center */}
                                    <svg
                                        className="hidden lg:block absolute top-1/2 -left-4 w-8 h-2 pointer-events-none"
                                        style={{ transform: "translateY(-50%)" }}
                                    >
                                        <motion.line
                                            x1="0"
                                            y1="1"
                                            x2="32"
                                            y2="1"
                                            stroke={hoveredIndex === featureIndex ? "#3b82f6" : "#e5e7eb"}
                                            strokeWidth={hoveredIndex === featureIndex ? "3" : "2"}
                                            strokeDasharray="4,4"
                                            animate={{
                                                strokeDashoffset: hoveredIndex === featureIndex ? [0, -8] : 0,
                                            }}
                                            transition={{
                                                duration: 0.5,
                                                repeat: hoveredIndex === featureIndex ? Infinity : 0,
                                                ease: "linear",
                                            }}
                                            className="dark:stroke-gray-700"
                                        />
                                    </svg>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <style>{`
        .perspective-1000 { perspective: 1000px; }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse-slow {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-spin-reverse-slow { animation: spin-reverse-slow 25s linear infinite; }
      `}</style>
        </div>
    );
};

export default OurFeatures;
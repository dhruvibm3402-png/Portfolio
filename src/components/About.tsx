"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Brain, Languages } from "lucide-react";

export default function About() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["0 1", "1 1"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

    const strengths = ["Problem Solving", "AI Development", "Innovation", "Fast Learning", "Team Collaboration"];
    const languages = ["English", "Hindi", "Gujarati"];

    return (
        <section id="about" className="py-16 md:py-24 relative overflow-hidden" ref={ref}>
            <div className="container mx-auto px-6 max-w-7xl">
                <motion.div style={{ y, opacity }} className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">Me</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Education Timeline */}
                    <div className="glass-panel p-8 relative">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <GraduationCap className="w-24 h-24" />
                        </div>
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-purple-400">
                            <GraduationCap className="w-6 h-6" /> Education
                        </h3>

                        <div className="space-y-8 relative before:absolute before:inset-0 before:left-2.5 before:-translate-x-px md:before:left-1/2 md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-purple-500 before:to-blue-500">

                            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                <div className="flex items-center justify-center w-5 h-5 rounded-full border-4 border-black bg-purple-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-2.5 md:left-1/2 -translate-x-1/2 z-10"></div>
                                <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] ml-[3rem] md:ml-0 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
                                    <div className="text-purple-400 font-bold text-sm mb-1">2023 - 2026</div>
                                    <h4 className="text-lg font-bold text-white">Bachelor of Engineering</h4>
                                    <div className="text-sm text-gray-400 mb-2">Artificial Intelligence & Data Science</div>
                                    <div className="text-sm text-gray-500">Government Engineering College Rajkot (GTU)</div>
                                    <div className="mt-2 text-blue-400 font-mono text-sm">CGPA: 7.66</div>
                                </div>
                            </div>

                            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                <div className="flex items-center justify-center w-5 h-5 rounded-full border-4 border-black bg-blue-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-2.5 md:left-1/2 -translate-x-1/2 z-10"></div>
                                <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] ml-[3rem] md:ml-0 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
                                    <div className="text-blue-400 font-bold text-sm mb-1">2020 - 2023</div>
                                    <h4 className="text-lg font-bold text-white">Diploma Engineering</h4>
                                    <div className="text-sm text-gray-400 mb-2">Computer Engineering</div>
                                    <div className="text-sm text-gray-500">A.V. Parekh Technical Institute Rajkot (GTU)</div>
                                    <div className="mt-2 text-purple-400 font-mono text-sm">CGPA: 7.98</div>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className="space-y-8">
                        {/* Strengths */}
                        <div className="glass-panel p-8">
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-blue-400">
                                <Brain className="w-6 h-6" /> Core Strengths
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {strengths.map((s, i) => (
                                    <span key={i} className="px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-sm font-medium hover:bg-blue-500/20 transition-colors">
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Languages */}
                        <div className="glass-panel p-8">
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-purple-400">
                                <Languages className="w-6 h-6" /> Languages
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {languages.map((l, i) => (
                                    <span key={i} className="px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-sm font-medium hover:bg-purple-500/20 transition-colors">
                                        {l}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Objective */}
                        <div className="glass-panel p-8 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <h3 className="text-xl font-bold mb-4 text-white">Career Objective</h3>
                            <p className="text-gray-400 italic leading-relaxed relative z-10">
                                "Seeking an entry-level opportunity to apply technical skills, problem-solving abilities, and innovative thinking to build intelligent software solutions."
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

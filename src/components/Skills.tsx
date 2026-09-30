"use client";
import { motion } from "framer-motion";
import { skillsCategories } from "@/data/skills";

export default function Skills() {
    return (
        <section id="skills" className="py-16 md:py-24 relative">
            <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                        Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">Skills</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {skillsCategories.map((cat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            className="glass-panel p-5 sm:p-6 hover:-translate-y-2 transition-transform duration-300"
                        >
                            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-cyan-400 border-b border-white/10 pb-2">
                                {cat.title}
                            </h3>
                            <div className="space-y-4 sm:space-y-5">
                                {cat.skills.map((skill, idx) => (
                                    <div key={idx}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-gray-200">{skill.name}</span>
                                            <span className="text-cyan-500">{skill.proficiency}%</span>
                                        </div>
                                        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                                            <motion.div
                                                className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.proficiency}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1, delay: 0.2 + (idx * 0.1) }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

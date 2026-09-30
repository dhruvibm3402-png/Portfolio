"use client";
import { motion } from "framer-motion";
import { timelineData } from "@/data/experience";
import { Award, Briefcase, GraduationCap } from "lucide-react";

export default function Timeline() {
    const getIcon = (type: string) => {
        switch (type) {
            case "education": return <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />;
            case "internship": return <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />;
            case "work": return <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />;
            default: return <Award className="w-4 h-4 sm:w-5 sm:h-5 text-pink-400" />;
        }
    };

    return (
        <section id="timeline" className="py-16 md:py-24 relative">
            <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                        Experience & <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Achievements</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full"></div>
                </div>

                {/* Mobile: single column, Desktop: alternating two-column */}
                <div className="max-w-4xl mx-auto relative space-y-8 sm:space-y-10 md:space-y-12
                    before:absolute before:inset-0
                    before:left-5 before:-translate-x-px
                    md:before:left-1/2 md:before:translate-x-0
                    before:h-full before:w-0.5
                    before:bg-gradient-to-b before:from-pink-500 before:via-purple-500 before:to-blue-500">

                    {timelineData.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="relative flex items-start
                                md:items-center md:justify-normal md:odd:flex-row-reverse group"
                        >
                            {/* Icon dot */}
                            <div className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border-4 border-black bg-gray-900 shadow shrink-0
                                absolute left-5 top-4 -translate-x-1/2
                                md:left-1/2 md:top-1/2 md:-translate-y-1/2
                                md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2
                                z-10 group-hover:scale-110 group-hover:bg-gray-800 transition-all duration-300">
                                {getIcon(item.type)}
                            </div>

                            {/* Card */}
                            <div className="w-[calc(100%-3.5rem)] ml-[3.5rem]
                                md:w-[calc(50%-3rem)] md:ml-0
                                p-4 sm:p-6 glass-panel hover:bg-white/10 transition-colors">
                                <div className="text-purple-400 font-bold text-xs sm:text-sm mb-1 sm:mb-2">{item.duration}</div>
                                <h3 className="text-base sm:text-xl font-bold text-white mb-1">{item.title}</h3>
                                <h4 className="text-sm text-gray-400 mb-2 sm:mb-3">{item.organization}</h4>

                                {item.cgpa && (
                                    <div className="inline-block px-3 py-1 bg-blue-500/20 text-blue-400 rounded-md text-xs sm:text-sm font-mono mt-1 sm:mt-2">
                                        CGPA: {item.cgpa}
                                    </div>
                                )}

                                {item.details && (
                                    <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2">
                                        {item.details.map((detail, idx) => (
                                            <li key={idx} className="text-xs sm:text-sm text-gray-300 flex items-start gap-2">
                                                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-1.5 shrink-0"></div>
                                                {detail}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

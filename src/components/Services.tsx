"use client";
import { motion } from "framer-motion";
import { services } from "@/data/experience";
import { Zap } from "lucide-react";

export default function Services() {
    return (
        <section id="services" className="py-16 md:py-24 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[800px] h-[400px] sm:h-[800px] bg-purple-600/10 rounded-full blur-[120px] -z-10" />

            <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                        Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Services</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full"></div>
                </div>

                <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                    {services.map((service, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 0 20px rgba(139, 92, 246, 0.4)",
                                borderColor: "rgba(139, 92, 246, 0.8)"
                            }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            className="px-4 sm:px-6 py-3 sm:py-4 glass-panel flex items-center gap-2 sm:gap-3 cursor-default border-white/5 transition-all duration-300"
                        >
                            <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400 shrink-0" />
                            <span className="text-gray-200 font-medium text-sm sm:text-base">{service}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, ChevronRight } from "lucide-react";

export default function Hero() {
    const titles = [
        "Artificial Intelligence Engineer",
        "Machine Learning Developer",
        "Computer Vision Developer",
        "Full Stack Developer"
    ];
    const [titleIndex, setTitleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setTitleIndex((prev) => (prev + 1) % titles.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="home" className="relative min-h-screen flex items-center pt-20">
            <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 w-full flex flex-col-reverse md:flex-row items-center justify-between gap-8 md:gap-12">
                <div className="w-full md:max-w-2xl text-center md:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col items-center md:items-start"
                    >
                        <h2 className="text-purple-400 font-mono text-base sm:text-lg mb-3 tracking-widest">
                            Hello, I'm
                        </h2>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-4 md:mb-6 text-white leading-tight">
                            Dhruvi <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
                                Bhensdadia
                            </span>
                        </h1>

                        <div className="h-10 sm:h-12 mb-6 md:mb-8 flex justify-center md:justify-start w-full">
                            <motion.p
                                key={titleIndex}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="text-lg sm:text-2xl md:text-3xl text-gray-300 font-light"
                            >
                                {titles[titleIndex]}
                            </motion.p>
                        </div>

                        <p className="text-gray-400 mb-8 md:mb-10 max-w-lg text-base sm:text-lg leading-relaxed mx-auto md:mx-0">
                            Enthusiastic and dedicated AI & Data Science Engineer seamlessly bridging Data logic and Full Stack innovation to build the intelligence of tomorrow.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center md:justify-start items-center w-full">
                            <a href="#contact" className="w-full sm:w-auto group relative px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] overflow-hidden">
                                <span className="relative z-10">Hire Me</span>
                                <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                                <div className="absolute inset-0 h-full w-0 bg-blue-600 transition-all duration-300 ease-out group-hover:w-full z-0"></div>
                            </a>

                            <a href="/Resume_final.pdf" download="Dhruvi_Bhensdadia_Resume.pdf" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-gray-600 hover:border-blue-400 text-white rounded-full font-semibold flex items-center justify-center gap-2 transition-all hover:bg-blue-900/20">
                                <Download className="w-5 h-5" />
                                Download Resume
                            </a>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="w-full md:w-1/2 flex justify-center md:justify-end mt-8 md:mt-0"
                >
                    <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-purple-500/30 shadow-[0_0_50px_rgba(139,92,246,0.3)]">
                        <img
                            src="/hero-profile.jpg"
                            alt="Dhruvi Bhensdadia"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <div className="w-[30px] h-[50px] border-2 border-white/30 rounded-full flex justify-center p-2 mb-2">
                    <motion.div
                        className="w-1.5 h-3 bg-purple-500 rounded-full"
                        animate={{ y: [0, 15, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                    />
                </div>
            </motion.div>
        </section>
    );
}

"use client";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { ExternalLink } from "lucide-react";
import React, { useRef, useState } from "react";

const ProjectCard = ({ project }: { project: any }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;
        setRotation({ x: rotateX, y: rotateY });
    };

    const handleMouseLeave = () => {
        setRotation({ x: 0, y: 0 });
    };

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{ rotateX: rotation.x, rotateY: rotation.y }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{ perspective: 1000, transformStyle: "preserve-3d" }}
            className="glass-panel group overflow-hidden flex flex-col h-full"
        >
            <div className="h-40 sm:h-48 bg-gray-900 relative border-b border-white/5 overflow-hidden flex items-center justify-center">
                {project.imageUrl ? (
                    <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 z-0"
                    />
                ) : (
                    <h3 className="text-xl font-bold text-gray-500 opacity-30 drop-shadow-md z-0 group-hover:scale-110 transition-transform duration-500">
                        {project.title}
                    </h3>
                )}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 group-hover:opacity-50 transition-opacity z-10" />
            </div>

            <div className="p-4 sm:p-6 flex-1 flex flex-col" style={{ transform: "translateZ(30px)" }}>
                <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-white group-hover:text-purple-400 transition-colors">
                    {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-3 sm:mb-4 flex-1">
                    {project.description}
                </p>

                <div className="mb-3 sm:mb-4">
                    <ul className="text-xs text-gray-400 space-y-1">
                        {project.features.slice(0, 3).map((f: string, i: number) => (
                            <li key={i} className="flex items-center gap-2">
                                <span className="w-1 h-1 bg-purple-500 rounded-full shrink-0" /> {f}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                    {project.technologies.map((tech: string, i: number) => (
                        <span key={i} className="text-[10px] px-2 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300">
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="flex gap-3 sm:gap-4 mt-auto">
                    <a href={project.liveUrl} className="flex-1 py-2 text-sm text-center rounded-lg bg-purple-600 hover:bg-purple-700 transition-colors flex items-center justify-center gap-2">
                        <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                </div>
            </div>
        </motion.div>
    );
};

export default function Projects() {
    return (
        <section id="projects" className="py-16 md:py-24 relative z-10">
            <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                        Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Projects</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {projects.map((project, i) => (
                        <ProjectCard key={i} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
}

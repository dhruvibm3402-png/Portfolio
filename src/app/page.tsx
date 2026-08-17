"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";
import { BrainCircuit } from "lucide-react";

const Loader = () => (
  <motion.div
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5 }}
    className="fixed inset-0 z-[100] bg-black flex items-center justify-center flex-col gap-6"
  >
    <motion.div
      animate={{ scale: [1, 1.2, 1], rotate: [0, 360, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      className="relative"
    >
      <BrainCircuit className="w-20 h-20 text-purple-500" />
      <div className="absolute inset-0 w-20 h-20 bg-purple-500/20 rounded-full blur-xl animate-pulse"></div>
    </motion.div>
    <div className="text-white font-mono tracking-widest text-sm relative overflow-hidden">
      INITIALIZING AI PROTOCOLS...
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
      />
    </div>
  </motion.div>
);

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading sequence
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Services />
          <Timeline />
          <Contact />
        </motion.div>
      )}
    </>
  );
}

"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const updateMousePosition = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener("mousemove", updateMousePosition);
        return () => window.removeEventListener("mousemove", updateMousePosition);
    }, []);

    return (
        <>
            <motion.div
                className="hidden md:block fixed top-0 left-0 w-4 h-4 bg-purple-500 rounded-full pointer-events-none z-[100] mix-blend-screen"
                animate={{ x: mousePosition.x - 8, y: mousePosition.y - 8 }}
                transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
            />
            <motion.div
                className="hidden md:block fixed top-0 left-0 w-12 h-12 border border-blue-400 rounded-full pointer-events-none z-[99] mix-blend-screen"
                animate={{ x: mousePosition.x - 24, y: mousePosition.y - 24 }}
                transition={{ type: "tween", ease: "backOut", duration: 0.3 }}
            />
        </>
    );
}

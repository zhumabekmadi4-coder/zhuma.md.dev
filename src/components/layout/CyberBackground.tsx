"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function CyberBackground() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#050505]">
            {/* Interactive Mouse Glow */}
            <motion.div
                className="absolute inset-0 z-0 pointer-events-none opacity-20"
                animate={{
                    background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(6,182,212,0.25), transparent 80%)`,
                }}
            />

            {/* Dynamic Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40" />

            {/* Floating Particles (MedTech Theme) */}
            <div className="absolute inset-0 z-0">
                {[...Array(20)].map((_, i) => (
                    <Particle key={i} index={i} />
                ))}
            </div>

            {/* Scanning Line Effect */}
            <motion.div
                initial={{ top: "-10%" }}
                animate={{ top: "110%" }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                    repeatDelay: 5
                }}
                className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/30 to-transparent blur-sm z-10"
            />

            {/* Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/50 pointer-events-none" />
        </div>
    );
}

function Particle({ index }: { index: number }) {
    const [randomValues, setRandomValues] = useState<{ x: number; delay: number; duration: number; isPlus: boolean } | null>(null);

    useEffect(() => {
        setRandomValues({
            x: Math.random() * 100,
            delay: Math.random() * 5,
            duration: 10 + Math.random() * 20,
            isPlus: Math.random() > 0.5,
        });
    }, []);

    if (!randomValues) return null;

    return (
        <motion.div
            initial={{ y: "110vh", x: `${randomValues.x}vw`, opacity: 0 }}
            animate={{
                y: "-10vh",
                opacity: [0, 0.4, 0],
                rotate: randomValues.isPlus ? 90 : 360,
            }}
            transition={{
                duration: randomValues.duration,
                repeat: Infinity,
                delay: randomValues.delay,
                ease: "linear",
            }}
            className="absolute text-primary/40 font-mono text-sm pointer-events-none select-none"
        >
            {randomValues.isPlus ? "+" : "⬡"}
        </motion.div>
    );
}

"use client";

import { motion } from "framer-motion";

const technologies = [
    "Next.js 15", "React 19", "TypeScript", "Python", "PostgreSQL",
    "TailwindCSS", "Docker", "AWS", "Framer Motion", "AI Integration", "FastAPI"
];

export function TechTicker() {
    return (
        <div className="w-full overflow-hidden py-4 border-y border-primary/10 bg-primary/5 backdrop-blur-sm relative z-20">
            <motion.div
                className="flex whitespace-nowrap gap-16"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                    duration: 20,
                    ease: "linear",
                    repeat: Infinity,
                }}
            >
                {[...technologies, ...technologies].map((tech, index) => (
                    <span key={index} className="text-muted-foreground/80 font-mono text-sm uppercase tracking-wider flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary/50" />
                        {tech}
                    </span>
                ))}
            </motion.div>
        </div>
    );
}

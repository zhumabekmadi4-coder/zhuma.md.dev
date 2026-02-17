"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface BioButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline";
}

export function BioButton({
    children,
    className,
    variant = "primary",
    ...props
}: BioButtonProps) {
    const variants = {
        primary: "bg-primary text-black hover:bg-primary/90 shadow-[0_0_15px_rgba(6,182,212,0.5)]",
        secondary: "bg-secondary text-black hover:bg-secondary/90 shadow-[0_0_15px_rgba(16,185,129,0.5)]",
        outline: "border border-primary text-primary hover:bg-primary/10",
    };

    // Cast to any to avoid strict type mismatch between React 19 and Framer Motion v12
    const MotionButton = motion.button as any;

    return (
        <MotionButton
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
                "px-6 py-2 rounded-md font-orbitron uppercase tracking-widest text-sm transition-all duration-300 relative overflow-hidden group",
                variants[variant],
                className
            )}
            {...props}
        >
            <span className="relative z-10">{children}</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        </MotionButton>
    );
}

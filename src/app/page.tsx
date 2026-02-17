"use client";

import { motion } from "framer-motion";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { ArrowRight, Terminal } from "lucide-react";
import Link from "next/link";
import { BioButton } from "@/components/ui/BioButton";
import { TechTicker } from "@/components/ui/TechTicker";
import { WhyMedTech } from "@/components/home/WhyMedTech";

export default function Home() {
    return (
        <div className="space-y-20">
            {/* Hero Section */}
            <section className="min-h-[80vh] flex flex-col justify-center relative">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl space-y-6 relative z-10"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono mb-4">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        SYSTEM ONLINE // ARCHITECT READY
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500 leading-tight mb-6">
                        Строю <span className="text-secondary text-glow">Критически Важную</span>
                        <br />
                        Цифровую Инфраструктуру
                    </h1>

                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                        Full-Stack разработчик для сложных проектов.
                        <br />
                        Мой опыт в <span className="text-primary font-medium">MedTech</span> и <span className="text-primary font-medium">High-Load</span> системах гарантирует, что ваш продукт будет работать стабильно и безопасно.
                    </p>

                    <div className="flex gap-4 pt-4">
                        <Link href="/contact">
                            <BioButton className="flex items-center gap-2">
                                Обсудить Проект <ArrowRight className="w-4 h-4" />
                            </BioButton>
                        </Link>
                        <Link href="/projects">
                            <BioButton variant="secondary" className="flex items-center gap-2 bg-transparent border-secondary text-secondary hover:bg-secondary/10">
                                Смотреть Кейсы <Terminal className="w-4 h-4" />
                            </BioButton>
                        </Link>
                    </div>
                </motion.div>

                {/* Neural Background Elements (Simplified for Vibe Coder Speed) */}
                <div className="absolute top-1/2 right-0 -translate-y-1/2 -z-10 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl animate-pulse-slow" />
                <div className="absolute bottom-0 left-0 -z-10 w-[300px] h-[300px] bg-secondary/5 rounded-full blur-3xl animate-pulse-slow delay-1000" />
            </section>

            {/* Trust Signals */}
            <TechTicker />

            {/* USP Section */}
            <WhyMedTech />

            {/* Featured Projects Preview */}
            <section>
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-orbitron font-bold flex items-center gap-3">
                        <Terminal className="text-primary" /> Активные Развертывания
                    </h2>
                    <Link href="/projects" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        Смотреть Все Проекты →
                    </Link>
                </div>
                <ProjectGrid />
            </section>
        </div>
    );
}

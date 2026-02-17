"use client";

import { motion } from "framer-motion";
import { BioButton } from "@/components/ui/BioButton";
import { Github, Mail, Send, Phone } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
    const contacts = [
        {
            icon: Github,
            label: "GitHub",
            value: "zhumabekmadi4-coder",
            href: "https://github.com/zhumabekmadi4-coder",
            color: "text-white",
        },
        {
            icon: Send,
            label: "Telegram",
            value: "@zhuma_md",
            href: "https://t.me/zhuma_md",
            color: "text-blue-400",
        },
        {
            icon: Phone,
            label: "WhatsApp",
            value: "87051637041",
            href: "https://wa.me/77051637041",
            color: "text-green-400",
        },
        {
            icon: Mail,
            label: "Email",
            value: "zhumabekmadi4@gmail.com",
            href: "mailto:zhumabekmadi4@gmail.com",
            color: "text-red-400",
        },
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-12">
            {/* Header Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    МАТРИЦА ЛИЧНОСТИ // ЗАГРУЖЕНО
                </div>
                <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-500 font-orbitron">
                    БИО-ПРОФИЛЬ
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                    Цифровой Архитектор, работающий на стыке медицинской науки и высокопроизводительных вычислений.
                    Строю будущее MedTech с точностью и скоростью.
                </p>
            </motion.div>

            {/* Contact Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {contacts.map((contact, index) => (
                    <motion.a
                        key={contact.label}
                        href={contact.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition-colors"
                    >
                        <div className="flex items-start gap-4">
                            <div className={`p-3 rounded-lg bg-white/5 ${contact.color} group-hover:scale-110 transition-transform duration-300`}>
                                <contact.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold font-orbitron text-foreground mb-1">
                                    {contact.label}
                                </h3>
                                <p className="text-muted-foreground font-mono text-sm group-hover:text-primary transition-colors">
                                    {contact.value}
                                </p>
                            </div>
                            <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0">
                                <BioButton variant="outline" className="text-xs px-3 py-1">
                                    СВЯЗАТЬСЯ
                                </BioButton>
                            </div>
                        </div>

                        {/* Hover Gradient Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none" />
                    </motion.a>
                ))}
            </div>

            {/* Additional Bio Info */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="p-8 rounded-2xl border border-primary/20 bg-primary/5 backdrop-blur-sm relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-4 opacity-20">
                    <Send className="w-32 h-32 text-primary rotate-12" />
                </div>

                <h2 className="text-2xl font-bold font-orbitron mb-4 flex items-center gap-3">
                    <span className="text-primary">//</span> ЦЕЛЬ МИССИИ
                </h2>
                <p className="text-muted-foreground leading-relaxed relative z-10 max-w-2xl">
                    Посвятил себя трансформации здравоохранения через код. Использую свой медицинский бэкграунд для создания интуитивных, спасающих жизни интерфейсов и эффективных бэкенд-систем. В настоящее время развертываю решения нового поколения на базе передового ИИ и реактивных фреймворков.
                </p>
            </motion.div>
        </div>
    );
}

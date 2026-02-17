"use client";

import { motion } from "framer-motion";
import { Brain, ShieldCheck, Zap } from "lucide-react";

const features = [
    {
        icon: Brain,
        title: "Глубокое Погружение",
        description: "Я не просто пишу код, я разбираюсь в бизнесе. Мой опыт в MedTech научил меня вникать в сложнейшие процессы — от триажа до обработки данных. Я применю этот подход к вашей нише.",
    },
    {
        icon: ShieldCheck,
        title: "Critical-System Mindset",
        description: "Работа с медицинскими данными (HIPAA/GDPR) приучила меня к нулевой толерантности к ошибкам. Безопасность и отказоустойчивость заложены в архитектуру по умолчанию.",
    },
    {
        icon: Zap,
        title: "Скорость Прототипирования",
        description: "Запускаю MVP за недели, а не месяцы. Использую проверенный стек (Next.js, Supabase, AI), чтобы вы могли проверить гипотезы и получить первых клиентов максимально быстро.",
    },
];

export function WhyMedTech() {
    return (
        <section className="py-24 relative">
            <div className="absolute inset-0 bg-primary/5 blur-[100px] -z-10 rounded-full opacity-20" />

            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold font-orbitron mb-6">
                    Сложные Задачи — <span className="text-primary text-glow">Моя Стихия</span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
                    Мой бэкграунд в медицине научил меня ответственности. Я строю цифровые продукты с той же тщательностью, с которой врачи подходят к лечению.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 px-4">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2 }}
                        className="p-8 rounded-2xl border border-primary/10 bg-card/30 backdrop-blur-md hover:bg-card/50 hover:border-primary/50 transition-all duration-300 group relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 relative z-10">
                            <feature.icon className="w-7 h-7" />
                        </div>
                        <h3 className="text-2xl font-bold font-orbitron mb-4 text-foreground/90 group-hover:text-primary transition-colors relative z-10">{feature.title}</h3>
                        <p className="text-muted-foreground leading-loose relative z-10 text-base">
                            {feature.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

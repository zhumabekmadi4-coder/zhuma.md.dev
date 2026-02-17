"use client";

import { motion } from "framer-motion";
import { Activity, Cpu, Hexagon, Terminal, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
    { href: "/", label: "Обзор", icon: Activity },
    { href: "/projects", label: "Нейро-карта", icon: Hexagon },
    { href: "/lab", label: "Lab / Блог", icon: Terminal },
    { href: "/about", label: "Био-профиль", icon: User },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 h-full w-20 md:w-64 bg-background/80 backdrop-blur-md border-r border-primary/20 flex flex-col items-center md:items-start py-8 z-50">
            <div className="mb-12 px-6 w-full flex items-center gap-3">
                <Cpu className="text-primary w-8 h-8 animate-pulse-slow" />
                <span className="hidden md:block font-orbitron font-bold text-xl tracking-tighter">
                    ZHUMA<span className="text-secondary">.MD</span>
                </span>
            </div>

            <nav className="flex-1 w-full space-y-2 px-3">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300 relative group ${isActive ? "text-primary bg-primary/10 border border-primary/20" : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                                }`}
                        >
                            <item.icon className="w-6 h-6" />
                            <span className="hidden md:block font-medium">{item.label}</span>
                            {isActive && (
                                <motion.div
                                    layoutId="activeNav"
                                    className="absolute left-0 w-1 h-full bg-primary rounded-r-full"
                                />
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto px-6 w-full pb-6 hidden md:block">
                <div className="bg-muted/30 p-4 rounded-lg border border-white/5">
                    <div className="flex justify-between text-xs text-muted-foreground mb-2">
                        <span>НАГРУЗКА</span>
                        <span className="text-secondary">НОРМА</span>
                    </div>
                    <div className="h-1 bg-muted rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-primary"
                            initial={{ width: "0%" }}
                            animate={{ width: "42%" }}
                            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                        />
                    </div>
                </div>
            </div>
        </aside>
    );
}

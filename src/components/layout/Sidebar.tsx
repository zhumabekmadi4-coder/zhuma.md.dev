"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Activity, Cpu, Hexagon, Terminal, User, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navItems = [
    { href: "/", label: "Обзор", icon: Activity },
    { href: "/projects", label: "Нейро-карта", icon: Hexagon },
    { href: "/lab", label: "Lab / Блог", icon: Terminal },
    { href: "/about", label: "Био-профиль", icon: User },
];

export function Sidebar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    // Close sidebar on route change
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    return (
        <>
            {/* Mobile Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden fixed top-4 left-4 z-[60] p-2 bg-background/80 backdrop-blur border border-primary/20 rounded-lg text-primary hover:bg-primary/10 transition-colors"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Overlay for mobile */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <aside
                className={`fixed left-0 top-0 h-full w-64 bg-background/95 backdrop-blur-md border-r border-primary/20 flex flex-col items-start py-8 z-50 transition-transform duration-300 md:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="mb-12 px-6 w-full flex items-center gap-3">
                    <Cpu className="text-primary w-8 h-8 animate-pulse-slow" />
                    <span className="font-orbitron font-bold text-xl tracking-tighter">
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
                                <item.icon className="w-5 h-5" />
                                <span className="font-medium">{item.label}</span>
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

                <div className="mt-auto px-6 w-full pb-6">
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
        </>
    );
}

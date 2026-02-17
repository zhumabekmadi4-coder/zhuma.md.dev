"use client";

import { motion } from "framer-motion";
import { Project, projects } from "@/data/projects";
import { getProjectBackground } from "@/utils/project-visuals";
import { useState } from "react";
import { BioButton } from "@/components/ui/BioButton";

export function ProjectGrid() {
    const [filter, setFilter] = useState<"All" | "Web" | "Bot">("All");

    const filteredProjects = projects.filter((p) =>
        filter === "All" ? true : p.category === filter
    );

    return (
        <section className="py-20 px-6 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="flex justify-center gap-4 mb-12"
            >
                {(["All", "Web", "Bot"] as const).map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-6 py-2 rounded-full font-orbitron text-sm transition-all ${filter === cat
                            ? "bg-primary text-black shadow-[0_0_15px_rgba(6,182,212,0.5)]"
                            : "border border-white/10 text-muted-foreground hover:border-primary/50"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="group relative bg-muted/20 border border-white/5 rounded-xl overflow-hidden hover:border-primary/50 transition-colors"
                    >


                        <div
                            className="h-48 relative overflow-hidden group-hover:scale-105 transition-transform duration-500 bg-black"
                            style={{
                                backgroundImage: getProjectBackground(project.id),
                                backgroundSize: "cover, cover, 32px 32px, cover"
                            }}
                        >
                            {/* Overlay for better text readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                            <div className="absolute bottom-4 left-4 right-4 translate-y-2 group-hover:translate-y-0 transition-transform">
                                <span className="text-3xl font-bold font-orbitron text-white/20 group-hover:text-white/80 transition-colors block">
                                    {project.title}
                                </span>
                            </div>
                        </div>

                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="font-orbitron font-bold text-lg text-glow group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <span className={`text-[10px] px-2 py-1 rounded border ${project.category === "Bot" ? "border-secondary text-secondary" : "border-primary text-primary"
                                    }`}>
                                    {project.category.toUpperCase()}
                                </span>
                            </div>

                            <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.techStack.map((tech) => (
                                    <span key={tech} className="text-xs bg-white/5 px-2 py-1 rounded text-gray-400">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-2 mt-auto">
                                {project.link ? (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full"
                                    >
                                        <BioButton variant="outline" className="w-full text-xs group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/50 transition-all">
                                            Visit Project
                                        </BioButton>
                                    </a>
                                ) : (
                                    <BioButton variant="outline" className="w-full text-xs">
                                        Run Diagnostics
                                    </BioButton>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Hexagon } from "lucide-react";

export default function ProjectsPage() {
    return (
        <div className="max-w-7xl mx-auto py-12">
            <div className="flex items-center gap-4 mb-12 border-b border-white/10 pb-6">
                <Hexagon className="w-10 h-10 text-primary animate-pulse-slow" />
                <div>
                    <h1 className="text-4xl font-orbitron font-bold">Neural Project Map</h1>
                    <p className="text-muted-foreground">Accessing portfolio database. Select a node to view details.</p>
                </div>
            </div>

            <ProjectGrid />
        </div>
    );
}

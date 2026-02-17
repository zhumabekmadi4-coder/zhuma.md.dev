import { Terminal } from "lucide-react";

export default function LabPage() {
    return (
        <div className="max-w-4xl mx-auto py-12">
            <div className="flex items-center gap-4 mb-12 border-b border-white/10 pb-6">
                <Terminal className="w-10 h-10 text-secondary" />
                <div>
                    <h1 className="text-4xl font-orbitron font-bold">Research Lab</h1>
                    <p className="text-muted-foreground">Experimental thoughts, code snippets, and MedTech insights.</p>
                </div>
            </div>

            <div className="bg-muted/20 border border-white/5 rounded-xl p-12 text-center">
                <div className="w-16 h-16 bg-white/5 rounded-full mx-auto flex items-center justify-center mb-6">
                    <span className="animate-spin text-2xl">⏳</span>
                </div>
                <h2 className="text-xl font-bold mb-2">Analyzing Data Streams...</h2>
                <p className="text-muted-foreground">Blog module is currently initializing. Check back for transmission.</p>
            </div>
        </div>
    );
}

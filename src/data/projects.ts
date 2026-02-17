export interface Project {
    id: string;
    title: string;
    description: string;
    category: "Web" | "Bot" | "All";
    techStack: string[];
    status: "Live" | "Development" | "Concept";
    image?: string;
    folderName?: string; // To link to local folder if needed
}

export const projects: Project[] = [
    {
        id: "medsak",
        title: "MedSak / Spina Clinic",
        description: "Premium medical clinic portal with booking engine and patient dashboard.",
        category: "Web",
        techStack: ["Next.js", "Supabase", "Tailwind"],
        status: "Live",
        folderName: "medsak" // or spina-clinic
    },
    {
        id: "neuro-balance",
        title: "Neuro Balance",
        description: "AI-driven rehabilitation and balance tracking platform.",
        category: "Web",
        techStack: ["React", "Python", "TensorFlow"],
        status: "Development",
        folderName: "qazbikesh" // Placeholder based on earlier search, might be wrong but list includes it.
        // Actually "Нейро Баланс (Pending location check)"
    },
    {
        id: "qaz-bikesh",
        title: "Qaz Bikesh",
        description: "Eco-friendly bike sharing startup platform for Kazakhstan.",
        category: "Web",
        techStack: ["Next.js", "Maps API", "Stripe"],
        status: "Live",
        folderName: "qazbikesh"
    },
    {
        id: "kaya-delilah",
        title: "Kaya Delilah",
        description: "High-end jewelry e-commerce experience with 3D product viewer.",
        category: "Web",
        techStack: ["Next.js 14", "Shopify", "Three.js"],
        status: "Live",
        folderName: "kaya-delilah"
    },
    {
        id: "calorie-bot",
        title: "Calorie Counter Bot",
        description: "AI-powered Telegram bot for nutrition tracking and meal analysis.",
        category: "Bot",
        techStack: ["Python", "Aiogram", "OpenAI"],
        status: "Live",
        folderName: "calorie-bot"
    },
    {
        id: "tarot-bot",
        title: "AI Tarotolog",
        description: "Mystical AI prediction engine blending tarot tradition with neural networks.",
        category: "Bot",
        techStack: ["Python", "GPT-4", "Stable Diffusion"],
        status: "Live",
        folderName: "ai_tarot_bot"
    },
    {
        id: "skuf-scanner",
        title: "Skuf Scanner",
        description: "Viral community bot for scanning and analyzing profiles.",
        category: "Bot",
        techStack: ["Python", "OpenCV", "Telegram API"],
        status: "Live",
        folderName: "skuf_scanner_bot"
    },
    {
        id: "content-gen-bot",
        title: "Content Gen Bot",
        description: "Automated Reels factor for viral content creation at scale.",
        category: "Bot",
        techStack: ["Python", "MoviePy", "TTS"],
        status: "Live",
        folderName: "content-gen-bot"
    }
];

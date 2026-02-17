export function getProjectBackground(projectId: string): string {
    // Deterministic hash from string
    const hash = projectId.split("").reduce((acc, char) => {
        return char.charCodeAt(0) + ((acc << 5) - acc);
    }, 0);

    const hue1 = Math.abs(hash % 360);
    const hue2 = (hue1 + 40) % 360;

    // Cyberpunk/Dark theme colors
    const color1 = `hsl(${hue1}, 70%, 20%)`;
    const color2 = `hsl(${hue2}, 90%, 10%)`;
    const accent = `hsl(${hue1}, 100%, 60%)`;

    return `
        linear-gradient(135deg, ${color1} 0%, ${color2} 100%),
        radial-gradient(circle at 50% 0%, ${accent}10 0%, transparent 50%),
        repeating-linear-gradient(45deg, ${accent}05 0px, ${accent}05 1px, transparent 1px, transparent 10px)
    `;
}

export function getProjectIcon(category: string) {
    // This could return an icon name or component, but for now we'll stick to styles
    return category === "Bot" ? "🤖" : "🌐";
}

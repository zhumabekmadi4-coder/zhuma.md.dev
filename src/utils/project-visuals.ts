import svgToDataUri from "mini-svg-data-uri";

export function getProjectBackground(projectId: string): string {
  let bgPattern = "";
  let colors = { primary: "", secondary: "" };

  switch (projectId) {
    case "medsak":
      // Medical Pulse / Grid
      colors = { primary: "#06b6d4", secondary: "#3b82f6" }; // Cyan/Blue
      bgPattern = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="${colors.primary}" stroke-opacity="0.2">
          <path d="M0 .5H31.5V32"/>
        </svg>
      `;
      break;
    case "neuro-balance":
      // Neural Network dots
      colors = { primary: "#8b5cf6", secondary: "#d946ef" }; // Purple/Pink
      bgPattern = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="none">
          <circle cx="10" cy="10" r="2" fill="${colors.primary}" fill-opacity="0.3"/>
          <circle cx="22" cy="22" r="1.5" fill="${colors.secondary}" fill-opacity="0.3"/>
        </svg>
      `;
      break;
    case "justoffer":
      // Professional / Document
      colors = { primary: "#3b82f6", secondary: "#1d4ed8" }; // Blue
      bgPattern = `
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
          <path d="M6 4h20v24H6z" fill="none" stroke="${colors.primary}" stroke-opacity="0.2"/>
          <path d="M10 10h12M10 16h12M10 22h8" stroke="${colors.secondary}" stroke-opacity="0.3"/>
        </svg>
      `;
      break;
    case "qaz-bikesh":
      // Eco / Bike
      colors = { primary: "#10b981", secondary: "#34d399" }; // Green/Teal
      bgPattern = `
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
          <circle cx="10" cy="20" r="6" stroke="${colors.primary}" stroke-opacity="0.2"/>
          <circle cx="22" cy="20" r="6" stroke="${colors.primary}" stroke-opacity="0.2"/>
          <path d="M10 20l6-10h6l6 10" stroke="${colors.secondary}" stroke-opacity="0.2" fill="none"/>
        </svg>
      `;
      break;
    case "kaya-delilah":
      // Luxury / Geometric
      colors = { primary: "#f59e0b", secondary: "#78350f" }; // Gold/Amber
      bgPattern = `
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
          <path d="M20 0L40 20L20 40L0 20z" fill="none" stroke="${colors.primary}" stroke-opacity="0.2"/>
        </svg>
      `;
      break;
    case "calorie-bot":
    case "tarot-bot":
    case "skuf-scanner":
    case "content-gen-bot":
      // Matrix / Digital Rain
      colors = { primary: "#10b981", secondary: "#065f46" }; // Emerald/Green
      bgPattern = `
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
           <rect width="2" height="2" x="2" y="2" fill="${colors.primary}" fill-opacity="0.4"/>
           <rect width="2" height="2" x="8" y="8" fill="${colors.primary}" fill-opacity="0.2"/>
           <rect width="2" height="2" x="14" y="6" fill="${colors.primary}" fill-opacity="0.3"/>
        </svg>
      `;
      break;
    default:
      // Generic Tech
      colors = { primary: "#64748b", secondary: "#475569" };
      bgPattern = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="${colors.primary}" stroke-opacity="0.1">
          <path d="M0 .5H31.5V32"/>
        </svg>
      `;
  }

  const svgBg = svgToDataUri(bgPattern);

  // Return a complex layered background
  return `
    radial-gradient(circle at 100% 100%, ${colors.secondary}20 0%, transparent 50%),
    radial-gradient(circle at 0% 0%, ${colors.primary}20 0%, transparent 50%),
    url("${svgBg}"),
    linear-gradient(to bottom, #000000ee, #000000aa)
  `;
}

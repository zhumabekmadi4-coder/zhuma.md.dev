import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import { Sidebar } from "@/components/layout/Sidebar";
import { CyberBackground } from "@/components/layout/CyberBackground";
import "./globals.css";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
});

const orbitron = Orbitron({
    variable: "--font-orbitron",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "ZHUMA.MD | Critical-System Architect",
    description: "Продвинутый интерфейс портфолио Zhuman - Digital Architect & MedTech Пионер.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${inter.variable} ${orbitron.variable} antialiased bg-background text-foreground flex min-h-screen`}
            >
                <CyberBackground />
                <Sidebar />
                <main className="flex-1 md:ml-64 p-8 pt-20 md:pt-8 relative overflow-hidden">
                    {children}
                </main>
            </body>
        </html>
    );
}

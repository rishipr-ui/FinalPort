import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rishi Preetham Maddela | AI Systems Engineer",
  description: "I build intelligent systems that analyze, decide, and act. Focused on AI-driven decision engines and backend architecture.",
};

import { ChatPanel } from "@/components/chatbot/ChatPanel";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen bg-transparent text-textMain`}>
        <AnimatedBackground />
        {children}
        <ChatPanel />
      </body>
    </html>
  );
}

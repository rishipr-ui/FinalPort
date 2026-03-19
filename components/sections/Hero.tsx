"use client";

import { portfolioData } from "@/lib/data";
import { FadeIn } from "@/components/ui/motion";

export function Hero() {
  const { headline, subtext, cta } = portfolioData.hero_section;
  const { tagline } = portfolioData.identity;

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        <FadeIn delay={0.1}>
          <div className="inline-block px-6 py-2 rounded-full bg-white/40 backdrop-blur-md border border-white/30 text-textMain text-sm font-semibold mb-6 shadow-xl transform hover:scale-105 transition-transform duration-300">
            👋 Hi, I&apos;m Rishi Preetham Maddela
          </div>
          <p className="text-subtle text-sm md:text-base font-bold uppercase tracking-widest mb-4 mt-2">
            {tagline}
          </p>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-accent via-gray-700 to-subtle leading-tight drop-shadow-sm">
            {headline}
          </h1>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="text-xl md:text-2xl font-medium text-subtle max-w-2xl mx-auto text-balance leading-relaxed">
            {subtext}
          </p>
        </FadeIn>

        <FadeIn delay={0.4} className="pt-12 flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="group relative px-8 py-4 rounded-full bg-accent text-primary font-bold overflow-hidden transition-transform hover:scale-110 hover:shadow-2xl active:scale-95">
            <span className="relative z-10">{cta[0]}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
          </button>
          <button className="px-8 py-4 rounded-full bg-white/50 backdrop-blur-md border border-white/50 text-textMain font-bold transition-all hover:scale-110 hover:bg-white hover:shadow-xl active:scale-95">
            {cta[1]}
          </button>
        </FadeIn>
      </div>

      {/* Subtle background glow effect for premium feel */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/50 rounded-full blur-3xl -z-10 opacity-50 pointer-events-none" />
    </section>
  );
}

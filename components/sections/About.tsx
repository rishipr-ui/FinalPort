"use client";

import { portfolioData } from "@/lib/data";
import { FadeIn } from "@/components/ui/motion";

export function About() {
  const { narrative, focus_areas } = portfolioData.about_section;

  return (
    <section className="py-24 px-4 border-t border-secondary" id="about">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        <FadeIn className="md:w-1/3">
          <h2 className="text-sm font-semibold text-subtle uppercase tracking-widest mb-4">About Me</h2>
          <div className="h-1 w-12 bg-accent rounded-full mb-8"></div>
        </FadeIn>

        <div className="md:w-2/3 space-y-12">
          <FadeIn delay={0.1}>
            <p className="text-2xl md:text-3xl font-medium leading-relaxed text-balance text-textMain">
              {narrative}
            </p>
          </FadeIn>

          <FadeIn delay={0.2} className="space-y-6">
            <h3 className="text-lg font-semibold border-b border-secondary pb-4">Core Focus Areas</h3>
            <ul className="grid sm:grid-cols-2 gap-4">
              {focus_areas.map((area, index) => (
                <li key={index} className="flex items-center gap-3 text-subtle">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

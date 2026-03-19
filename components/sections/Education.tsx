"use client";

import { portfolioData } from "@/lib/data";
import { FadeIn } from "@/components/ui/motion";

export function Education() {
  const { degree, institution, timeline } = portfolioData.education;

  return (
    <section className="py-24 px-4 bg-secondary/30 border-y border-secondary" id="education">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-secondary/50">
            <div>
              <h2 className="text-sm font-semibold text-subtle uppercase tracking-widest mb-6">Education</h2>
              <h3 className="text-2xl font-bold tracking-tight text-textMain">{degree}</h3>
            </div>
            <div className="text-left md:text-right">
              <p className="font-medium text-textMain">{institution}</p>
              <p className="text-sm text-subtle">{timeline}</p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

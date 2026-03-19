"use client";

import { portfolioData } from "@/lib/data";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";

export function Skills() {
  const { core_strength, languages, frameworks, databases, concepts } = portfolioData.skills;
  const categories = [
    { title: "Languages", items: languages },
    { title: "Frameworks", items: frameworks },
    { title: "Databases", items: databases },
    { title: "Core Concepts", items: concepts },
  ];

  return (
    <section className="py-24 px-4" id="skills">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16">
        <FadeIn className="md:w-1/3">
          <h2 className="text-3xl font-bold tracking-tight mb-6">Expertise</h2>
          <p className="text-subtle text-balance leading-relaxed">
            {core_strength}
          </p>
        </FadeIn>

        <div className="md:w-2/3">
          <StaggerContainer className="grid sm:grid-cols-2 gap-x-12 gap-y-12">
            {categories.map((category, idx) => (
              <StaggerItem key={idx} className="space-y-4">
                <h3 className="text-sm font-semibold text-subtle uppercase tracking-widest border-b border-secondary pb-2">
                  {category.title}
                </h3>
                <ul className="space-y-3">
                  {category.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="font-medium text-textMain">
                      {item}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}

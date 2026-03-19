"use client";

import { portfolioData } from "@/lib/data";
import { StaggerContainer, StaggerItem, FadeIn } from "@/components/ui/motion";

export function Projects() {
  const { featured_projects, other_projects } = portfolioData;

  return (
    <section className="py-24 px-4 bg-secondary/30" id="projects">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl font-bold tracking-tight mb-12">Select Work</h2>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 gap-8 mb-16">
          {featured_projects.map((project, idx) => (
            <StaggerItem
              key={idx}
              className="group relative flex flex-col justify-between p-8 rounded-3xl bg-white/40 backdrop-blur-xl border border-white/50 text-left shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-400/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-black text-textMain group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-accent group-hover:to-blue-600 transition-all">
                    {project.name}
                  </h3>
                  <span className="text-xs font-bold px-4 py-1.5 bg-accent/5 text-accent rounded-full tracking-widest uppercase border border-accent/10">
                    {project.tag}
                  </span>
                </div>
                <p className="text-textMain mb-4 leading-relaxed font-semibold">
                  {project.description}
                </p>
                <p className="text-subtle text-sm mb-6 leading-relaxed">
                  {project.impact}
                </p>
                
                <ul className="mb-8 space-y-3">
                  {project.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="text-sm text-subtle font-medium flex gap-3 items-start">
                       <span className="text-blue-500 mt-1">✦</span> {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto relative z-10">
                {project.tech.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs font-bold px-3 py-1.5 bg-white border border-secondary text-subtle rounded-lg shadow-sm group-hover:border-accent/20 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.2}>
          <h3 className="text-xl font-semibold mb-8 border-b border-secondary pb-4">Other Engineering Exploration</h3>
        </FadeIn>

        <StaggerContainer className="grid sm:grid-cols-2 gap-6">
          {other_projects.map((project, idx) => (
            <StaggerItem key={idx} className="p-6 rounded-xl border border-secondary bg-primary hover:border-textMain/20 transition-colors">
              <h4 className="font-bold mb-2">{project.name}</h4>
              <p className="text-sm text-textMain mb-2">{project.description}</p>
              <p className="text-xs text-subtle italic">{project.angle}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

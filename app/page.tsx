import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <div className="w-full">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </div>

      <footer className="w-full border-t border-secondary py-8 text-center text-sm text-subtle">
        <p>© {new Date().getFullYear()} Rishi Preetham Maddela. All rights reserved.</p>
      </footer>
    </main>
  );
}

"use client";

import { FadeIn } from "@/components/ui/motion";

export function Contact() {
  return (
    <section className="py-24 px-4" id="contact">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">Let&apos;s Build Something.</h2>
          <p className="text-subtle text-lg max-w-xl mx-auto mb-12">
            Whether it&apos;s an intelligent decision engine or a scalable backend architecture, I&apos;m open to discussing how AI can drive real impact for your systems.
          </p>
          <a
            href="mailto:contact@example.com"
            className="inline-block px-10 py-4 bg-accent text-primary rounded-full font-medium transition-transform hover:scale-105 active:scale-95 shadow-soft hover:shadow-lg"
          >
            Get in touch
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

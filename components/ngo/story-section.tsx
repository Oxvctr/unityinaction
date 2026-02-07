"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export function StorySection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-secondary/30 overflow-hidden"
    >
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-30" style={{ 
        backgroundImage: `radial-gradient(circle at 20% 50%, var(--accent) 0%, transparent 50%),
                          radial-gradient(circle at 80% 80%, var(--secondary) 0%, transparent 40%)` 
      }} />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Column */}
          <div
            className={`relative transition-all duration-1000 ease-premium ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
              <Image
                src="/images/gallery/photo_4_2026-02-07_05-14-36.jpg"
                alt="Unity in Action Foundation distributing supplies in Nigeria"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8 bg-card p-6 md:p-8 rounded-2xl shadow-xl max-w-xs animate-float">
              <p className="font-serif text-2xl md:text-3xl font-medium text-primary leading-tight">
                {"\"Because love in action changes lives.\""}
              </p>
            </div>
          </div>

          {/* Content Column */}
          <div
            className={`transition-all duration-1000 delay-300 ease-premium ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <span
              className="inline-block text-xs md:text-sm tracking-[0.3em] uppercase text-primary font-medium mb-6"
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              Our Story
            </span>

            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light leading-[1.15] text-foreground mb-8">
              Where love becomes{" "}
              <span className="text-primary italic font-medium">unity</span>
            </h2>

            <div className="space-y-6 text-muted-foreground leading-relaxed" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>
              <p className="text-lg">
                Unity in Action Foundation is a charity dedicated to helping children 
                across Africa, starting in Nigeria. We believe that every child deserves 
                the chance to learn, grow, and thrive with dignity and confidence.
              </p>
              <p className="text-lg">
                We provide hygiene products for girls, school supplies for children, 
                and educational and emotional support for communities in need. Together, 
                we are spreading love, unity, and hope, one child, one school, one 
                community at a time.
              </p>
              <p className="text-lg">
                This is not just charity. This is love in action. This is unity made visible.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-border/50">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="font-serif text-2xl font-medium text-primary">U</span>
                </div>
                <div>
                  <p className="font-serif text-lg font-medium text-foreground">Unity in Action Foundation</p>
                  <p className="text-sm text-muted-foreground" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>
                    United by Love and Compassion
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

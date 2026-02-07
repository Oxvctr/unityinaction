"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Package, Heart, Users } from "lucide-react";

const programs = [
  {
    icon: Heart,
    title: "Care & Support Packages",
    description:
      "We organize large-scale distribution events, bringing essential food packages, rice, noodles, and daily necessities directly to families and communities in need across Nigeria.",
    image: "/images/gallery/photo_2_2026-02-07_05-14-36.jpg",
  },
  {
    icon: Package,
    title: "Food & Supply Outreach",
    description:
      "We assemble and deliver branded care packages containing hygiene products, food supplies, and essential items to women, children, and families in underserved communities.",
    image: "/images/gallery/photo_5_2026-02-07_05-14-36.jpg",
  },
  {
    icon: Users,
    title: "Community Engagement",
    description:
      "We partner with community centers to host outreach events, connecting with families face-to-face and building lasting networks of support and care.",
    image: "/images/gallery/photo_3_2026-02-07_05-14-36.jpg",
  },
];

export function ProgramsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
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
      id="programs"
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-muted/30 overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span
            className={`inline-block text-xs md:text-sm tracking-[0.3em] uppercase text-primary font-medium mb-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
          >
            What We Do
          </span>

          <h2
            className={`font-serif text-3xl md:text-5xl lg:text-6xl font-light leading-[1.15] text-foreground transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Three pillars of{" "}
            <span className="text-primary italic font-medium">love in action</span>
          </h2>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => {
            const Icon = program.icon;
            const isActive = activeIndex === index;

            return (
              <div
                key={program.title}
                className={`group transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${200 + index * 150}ms` }}
                onMouseEnter={() => setActiveIndex(index)}
              >
                <div
                  className={`relative h-full rounded-3xl overflow-hidden bg-card border transition-all duration-500 ${
                    isActive
                      ? "border-primary/30 shadow-2xl shadow-primary/10"
                      : "border-border/50 hover:border-primary/20"
                  }`}
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      className={`object-cover transition-transform duration-700 ${
                        isActive ? "scale-105" : "scale-100"
                      }`}
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

                    {/* Icon Badge */}
                    <div className="absolute top-6 left-6">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                          isActive ? "bg-primary" : "bg-card/90 backdrop-blur-sm"
                        }`}
                      >
                        <Icon
                          className={`w-6 h-6 transition-colors duration-500 ${
                            isActive ? "text-primary-foreground" : "text-primary"
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <h3 className="font-serif text-2xl font-medium text-foreground mb-4">
                      {program.title}
                    </h3>

                    <p
                      className="text-muted-foreground leading-relaxed mb-6"
                      style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                    >
                      {program.description}
                    </p>

                    <Link
                      href="/gallery"
                      className="inline-flex items-center gap-2 text-primary font-medium group/link"
                      style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                    >
                      <span className="text-sm tracking-wide uppercase">See our work</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

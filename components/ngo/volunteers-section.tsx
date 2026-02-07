"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Package, GraduationCap, Heart, Users } from "lucide-react";

const ways = [
  {
    icon: Package,
    title: "Supply Distribution",
    description: "Help organize and distribute essential supplies to communities across Nigeria.",
  },
  {
    icon: GraduationCap,
    title: "Education Support",
    description: "Support children with learning resources, mentorship, and encouragement.",
  },
  {
    icon: Heart,
    title: "Community Outreach",
    description: "Join our outreach team and bring care directly to families in need.",
  },
];

export function VolunteersSection() {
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
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-secondary/20 overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <span
              className={`inline-block text-xs md:text-sm tracking-[0.3em] uppercase text-primary font-medium mb-6 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              Get Involved
            </span>

            <h2
              className={`font-serif text-3xl md:text-5xl font-light leading-[1.15] text-foreground transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Hearts united{" "}
              <span className="text-primary italic font-medium">in action</span>
            </h2>

            <p
              className={`mt-6 text-lg text-muted-foreground leading-relaxed transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              Whether you can give your time, skills, or resources, there is a place for you 
              in our mission. Together, we can reach more children and communities.
            </p>
          </div>

          <Link
            href="/volunteer"
            className={`inline-flex items-center gap-2 text-primary font-medium group transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
            }`}
            style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
          >
            <span className="text-sm tracking-wide uppercase">Become a Volunteer</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Ways to Help Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {ways.map((way, index) => {
            const Icon = way.icon;
            return (
              <div
                key={way.title}
                className={`group transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${300 + index * 150}ms` }}
              >
                <div className="relative h-full rounded-3xl overflow-hidden bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>

                  <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                    {way.title}
                  </h3>

                  <p
                    className="text-muted-foreground leading-relaxed text-sm mb-6"
                    style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                  >
                    {way.description}
                  </p>

                  <Link
                    href="/volunteer"
                    className="inline-flex items-center gap-2 text-primary font-medium text-sm group/link"
                    style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                  >
                    <span className="tracking-wide uppercase">Learn more</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className={`mt-16 text-center transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-card border border-border/50">
            <Users className="w-5 h-5 text-primary" />
            <p
              className="text-sm text-muted-foreground"
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              Join our growing community of volunteers making a difference
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

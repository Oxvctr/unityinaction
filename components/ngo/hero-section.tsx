"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        if (rect.bottom > 0) {
          setScrollY(window.scrollY);
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <Image
          src="/images/header.jpg"
          alt="Unity in Action Foundation community outreach in Nigeria"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 pt-32 pb-20">
        <div className="max-w-4xl">
          {/* Overline */}
          <div className="opacity-0 animate-fade-up" style={{ animationDelay: "200ms", animationFillMode: "forwards" }}>
            <span
              className="inline-block text-xs md:text-sm tracking-[0.3em] uppercase text-primary font-medium mb-6"
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              United by Love and Compassion
            </span>
          </div>

          {/* Main Headline - Poetic */}
          <h1 className="opacity-0 animate-fade-up" style={{ animationDelay: "400ms", animationFillMode: "forwards" }}>
            <span className="block font-serif text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] text-foreground mb-2">
              Empowering children.
            </span>
            <span className="block font-serif text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] text-foreground mb-2">
              Supporting girls.
            </span>
            <span className="block font-serif text-4xl md:text-6xl lg:text-7xl font-medium leading-[1.1] text-primary italic">
              Building communities.
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className="mt-8 md:mt-12 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed opacity-0 animate-fade-up"
            style={{ 
              fontFamily: "var(--font-sans-alt), sans-serif",
              animationDelay: "600ms", 
              animationFillMode: "forwards" 
            }}
          >
            A charity dedicated to helping children across Africa, starting in Nigeria. 
            Giving every child the chance to learn, grow, and thrive with dignity and confidence.
          </p>

          {/* CTAs */}
          <div
            className="mt-10 md:mt-14 flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-up"
            style={{ animationDelay: "800ms", animationFillMode: "forwards" }}
          >
            <Link
              href="/donate"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-full text-sm font-medium tracking-wide uppercase hover:bg-primary/90 transition-all duration-500 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-0.5"
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              Support Our Cause
            </Link>
            <Link
              href="/#story"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-foreground/20 text-foreground rounded-full text-sm font-medium tracking-wide uppercase hover:border-primary hover:text-primary transition-all duration-500"
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              Discover Our Story
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-0 animate-fade-up" style={{ animationDelay: "1200ms", animationFillMode: "forwards" }}>
        <Link
          href="/#story"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300 group"
        >
          <span
            className="text-xs tracking-widest uppercase"
            style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
          >
            Discover our mission
          </span>
          <ChevronDown className="w-5 h-5 animate-float" />
        </Link>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-12 w-32 h-32 rounded-full bg-secondary/30 blur-3xl animate-drift" />
      <div className="absolute bottom-1/3 left-8 w-24 h-24 rounded-full bg-accent/20 blur-2xl animate-breathe" />
    </section>
  );
}

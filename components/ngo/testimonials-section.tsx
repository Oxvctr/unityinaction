"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "When Unity in Action came to our school, everything changed. I got school supplies and hygiene products. Now I never miss a day. I want to be a doctor.",
    name: "Grace A.",
    age: "14 years old",
    location: "Nigeria",
    image: "/images/gallery/photo_3_2026-02-07_05-14-36.jpg",
  },
  {
    quote:
      "My children now have the supplies they need for school. The foundation didn't just bring food and products, they brought hope to our entire community.",
    name: "Fatima O.",
    role: "Mother & Community Member",
    location: "Nigeria",
    image: "/images/gallery/photo_6_2026-02-07_05-14-36.jpg",
  },
  {
    quote:
      "When I received the care package, I cried. Not from sadness, but because someone far away cared about me and my family. That feeling of unity has never left.",
    name: "Blessing N.",
    age: "16 years old",
    location: "Nigeria",
    image: "/images/gallery/photo_4_2026-02-07_05-14-36.jpg",
  },
];

export function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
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

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section
      id="voices"
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-background overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span
            className={`inline-block text-xs md:text-sm tracking-[0.3em] uppercase text-primary font-medium mb-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
          >
            Voices of Change
          </span>

          <h2
            className={`font-serif text-3xl md:text-5xl lg:text-6xl font-light leading-[1.15] text-foreground transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Their words,{" "}
            <span className="text-primary italic font-medium">our motivation</span>
          </h2>
        </div>

        {/* Testimonial Card */}
        <div
          className={`max-w-5xl mx-auto transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="relative bg-card rounded-3xl p-8 md:p-12 lg:p-16 shadow-xl shadow-primary/5 border border-border/50">
            {/* Quote Icon */}
            <div className="absolute top-8 right-8 md:top-12 md:right-12">
              <Quote className="w-12 h-12 md:w-16 md:h-16 text-primary/10" />
            </div>

            <div className="grid md:grid-cols-[auto,1fr] gap-8 md:gap-12 items-center">
              {/* Image */}
              <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto md:mx-0 rounded-full overflow-hidden ring-4 ring-secondary">
                <Image
                  src={current.image || "/placeholder.svg"}
                  alt={current.name}
                  fill
                  className="object-cover"
                  sizes="160px"
                />
              </div>

              {/* Content */}
              <div>
                <blockquote className="font-serif text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-foreground mb-8">
                  {`"${current.quote}"`}
                </blockquote>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-serif text-lg font-medium text-foreground">
                      {current.name}
                    </p>
                    <p
                      className="text-sm text-muted-foreground"
                      style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                    >
                      {current.age || current.role} • {current.location}
                    </p>
                  </div>

                  {/* Navigation */}
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={prevTestimonial}
                      className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-primary hover:bg-primary/5 transition-all duration-300"
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft className="w-5 h-5 text-muted-foreground" />
                    </button>
                    <button
                      type="button"
                      onClick={nextTestimonial}
                      className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-primary hover:bg-primary/5 transition-all duration-300"
                      aria-label="Next testimonial"
                    >
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress dots */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  type="button"
                  key={`testimonial-dot-${index}`}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "w-8 bg-primary"
                      : "w-2 bg-border hover:bg-primary/30"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Heart, BookOpen, Users, MapPin } from "lucide-react";

const stats = [
  {
    icon: Heart,
    number: "1,000",
    label: "Children Reached",
    description: "Young lives touched with love and care",
  },
  {
    icon: BookOpen,
    number: "50",
    label: "Schools Supported",
    description: "Educational institutions joining our mission",
  },
  {
    icon: Users,
    number: "200",
    label: "Volunteers",
    description: "Dedicated advocates spreading hope",
  },
  {
    icon: MapPin,
    number: "10",
    label: "Communities",
    description: "Starting in Nigeria, growing across Africa",
  },
];

function AnimatedNumber({ target, isVisible }: { target: string; isVisible: boolean }) {
  const [current, setCurrent] = useState("0");
  
  useEffect(() => {
    if (!isVisible) return;
    
    const numericTarget = parseInt(target.replace(/,/g, ""));
    const duration = 2000;
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const currentNum = Math.floor(eased * numericTarget);
      setCurrent(currentNum.toLocaleString());
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCurrent(target);
      }
    };
    
    animate();
  }, [isVisible, target]);
  
  return <span>{current}</span>;
}

export function ImpactSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-background overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span
            className={`inline-block text-xs md:text-sm tracking-[0.3em] uppercase text-primary font-medium mb-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
          >
            Our Impact
          </span>
          
          <h2
            className={`font-serif text-3xl md:text-5xl lg:text-6xl font-light leading-[1.15] text-foreground transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Small acts of love,{" "}
            <span className="text-primary italic font-medium">ripples of unity</span>
          </h2>
          
          <p
            className={`mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
          >
            Every number represents a child who can now learn, a girl who can thrive 
            with dignity, a community strengthened by unity and compassion.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`group relative p-8 rounded-3xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-500">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                
                {/* Number */}
                <p className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-2">
                  <AnimatedNumber target={stat.number} isVisible={isVisible} />
                  {stat.number.includes("+") ? "+" : ""}
                </p>
                
                {/* Label */}
                <p className="font-serif text-xl font-medium text-foreground mb-2">
                  {stat.label}
                </p>
                
                {/* Description */}
                <p
                  className="text-sm text-muted-foreground"
                  style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                >
                  {stat.description}
                </p>
                
                {/* Hover accent */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-primary rounded-full transition-all duration-500 group-hover:w-16" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

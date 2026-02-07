"use client";

import { useEffect, useRef, useState } from "react";
import { Heart, Check } from "lucide-react";

const donationLevels = [
  {
    amount: 25,
    impact: "Provides hygiene products for a girl for a full term",
    popular: false,
  },
  {
    amount: 50,
    impact: "Sponsors school supplies for 5 children",
    popular: true,
  },
  {
    amount: 100,
    impact: "Supports educational mentoring for a classroom",
    popular: false,
  },
  {
    amount: 250,
    impact: "Funds a full community outreach event",
    popular: false,
  },
];

export function DonationSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState(50);
  const [isMonthly, setIsMonthly] = useState(true);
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
      id="give"
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-primary/5 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-secondary/40 blur-3xl animate-drift" />
      <div className="absolute bottom-20 left-20 w-48 h-48 rounded-full bg-accent/30 blur-3xl animate-breathe" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column - Emotional Appeal */}
          <div
            className={`transition-all duration-1000 ease-premium ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <span
              className="inline-block text-xs md:text-sm tracking-[0.3em] uppercase text-primary font-medium mb-6"
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              Give Today
            </span>

            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light leading-[1.15] text-foreground mb-8">
              Every child deserves{" "}
              <span className="text-primary italic font-medium">a chance</span>
            </h2>

            <div
              className="space-y-6 text-muted-foreground leading-relaxed"
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              <p className="text-lg">
                Imagine a child who wants to learn but has no books, no supplies, 
                no support. Imagine a girl who stays home because she lacks the 
                basic products she needs.
              </p>
              <p className="text-lg">
                Your gift changes that story. It gives a child the tools to learn, 
                a girl the dignity she deserves, and a community the hope to thrive.
              </p>
            </div>

            {/* Trust indicators */}
            <div className="mt-10 pt-8 border-t border-border/50">
              <div className="flex flex-wrap gap-6">
                {["Transparent Reporting", "Local Partnerships", "94% to Programs"].map(
                  (item) => (
                    <div key={item} className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span
                        className="text-sm text-muted-foreground"
                        style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                      >
                        {item}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Donation Card */}
          <div
            className={`transition-all duration-1000 delay-300 ease-premium ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="bg-card rounded-3xl p-8 md:p-10 shadow-2xl shadow-primary/5 border border-border/50">
              {/* Toggle */}
              <div className="flex items-center justify-center gap-4 mb-8">
                <button
                  type="button"
                  onClick={() => setIsMonthly(true)}
                  className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    isMonthly
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                  style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setIsMonthly(false)}
                  className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    !isMonthly
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                  style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                >
                  One-time
                </button>
              </div>

              {/* Amount Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {donationLevels.map((level) => (
                  <button
                    type="button"
                    key={level.amount}
                    onClick={() => setSelectedAmount(level.amount)}
                    className={`relative p-6 rounded-2xl border-2 transition-all duration-300 text-left ${
                      selectedAmount === level.amount
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    {level.popular && (
                      <span
                        className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs rounded-full"
                        style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                      >
                        Most Popular
                      </span>
                    )}
                    <p className="font-serif text-3xl font-medium text-foreground">
                      ${level.amount}
                    </p>
                    <p
                      className="text-xs text-muted-foreground mt-1"
                      style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                    >
                      {isMonthly ? "/month" : ""}
                    </p>
                  </button>
                ))}
              </div>

              {/* Impact Message */}
              <div className="bg-secondary/50 rounded-2xl p-4 mb-8">
                <p
                  className="text-sm text-center text-muted-foreground"
                  style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                >
                  <span className="text-foreground font-medium">Your ${selectedAmount}</span>{" "}
                  {donationLevels.find((l) => l.amount === selectedAmount)?.impact}
                </p>
              </div>

              {/* CTA Button */}
              <button
                type="button"
                className="w-full flex items-center justify-center gap-3 px-8 py-5 bg-primary text-primary-foreground rounded-full text-base font-medium tracking-wide uppercase hover:bg-primary/90 transition-all duration-500 hover:shadow-xl hover:shadow-primary/20 group"
                style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
              >
                <Heart className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                Give ${selectedAmount} {isMonthly ? "Monthly" : "Today"}
              </button>

              <p
                className="text-center text-xs text-muted-foreground mt-4"
                style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
              >
                Secure donation. 100% tax-deductible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

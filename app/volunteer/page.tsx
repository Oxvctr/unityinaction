"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Heart, Send, User, Mail, Phone, MapPin, MessageSquare, CheckCircle } from "lucide-react";
import { Navigation } from "@/components/ngo/navigation";
import { Footer } from "@/components/ngo/footer";

const interestAreas = [
  "Supply Distribution",
  "Education Support",
  "Community Outreach",
  "Event Planning",
  "Fundraising",
  "Social Media & Communications",
  "Other",
];

const availabilityOptions = [
  "Weekdays",
  "Weekends",
  "Evenings",
  "Flexible",
];

export default function VolunteerPage() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>([]);

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const toggleAvailability = (option: string) => {
    setSelectedAvailability((prev) =>
      prev.includes(option)
        ? prev.filter((i) => i !== option)
        : [...prev, option]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="min-h-screen">
        <Navigation />
        <section className="relative pt-32 pb-24 md:pt-40 md:pb-36 bg-secondary/30 overflow-hidden">
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="w-10 h-10 text-primary" />
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-light leading-[1.1] text-foreground mb-6">
                Thank you for{" "}
                <span className="text-primary italic font-medium">stepping up</span>
              </h1>
              <p
                className="text-lg text-muted-foreground leading-relaxed mb-10"
                style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
              >
                We have received your application. A member of our team will be in touch
                with you soon to discuss the next steps. Together, we can make a difference.
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full text-sm font-medium tracking-wide uppercase hover:bg-primary/90 transition-all duration-500"
                style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
              >
                <Heart className="w-4 h-4" />
                Back to Home
              </Link>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-secondary/30 overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, var(--accent) 0%, transparent 50%),
                            radial-gradient(circle at 80% 80%, var(--secondary) 0%, transparent 40%)`
        }} />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex items-center justify-between mb-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary font-medium transition-colors duration-300 group"
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
              <span className="text-sm tracking-wide uppercase">Home</span>
            </Link>
            <span
              className="text-xs md:text-sm tracking-[0.3em] uppercase text-primary font-medium"
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              Join Our Team
            </span>
          </div>

          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] text-foreground mb-6">
            Become a{" "}
            <span className="text-primary italic font-medium">volunteer</span>
          </h1>

          <p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
            style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
          >
            Join our community of dedicated individuals making a real difference
            in the lives of children and families across Nigeria.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-12">
              {/* Personal Information */}
              <div>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-2">
                  About You
                </h2>
                <p
                  className="text-muted-foreground mb-8"
                  style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                >
                  Tell us a bit about yourself so we can find the best way for you to contribute.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-medium text-foreground mb-2"
                      style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                    >
                      First Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        id="firstName"
                        type="text"
                        required
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-border bg-card text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
                        placeholder="Your first name"
                        style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-medium text-foreground mb-2"
                      style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                    >
                      Last Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        id="lastName"
                        type="text"
                        required
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-border bg-card text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
                        placeholder="Your last name"
                        style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-foreground mb-2"
                      style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        id="email"
                        type="email"
                        required
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-border bg-card text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
                        placeholder="you@example.com"
                        style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-foreground mb-2"
                      style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                    >
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        id="phone"
                        type="tel"
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-border bg-card text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
                        placeholder="Your phone number"
                        style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label
                      htmlFor="location"
                      className="block text-sm font-medium text-foreground mb-2"
                      style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                    >
                      Location
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        id="location"
                        type="text"
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-border bg-card text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
                        placeholder="City, State or Country"
                        style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-border/50" />

              {/* Areas of Interest */}
              <div>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-2">
                  Areas of Interest
                </h2>
                <p
                  className="text-muted-foreground mb-8"
                  style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                >
                  Select the areas where you would like to contribute. You can choose more than one.
                </p>

                <div className="flex flex-wrap gap-3">
                  {interestAreas.map((interest) => (
                    <button
                      type="button"
                      key={interest}
                      onClick={() => toggleInterest(interest)}
                      className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                        selectedInterests.includes(interest)
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-card text-muted-foreground border-border hover:border-primary/30 hover:text-foreground"
                      }`}
                      style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-border/50" />

              {/* Availability */}
              <div>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-2">
                  Availability
                </h2>
                <p
                  className="text-muted-foreground mb-8"
                  style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                >
                  When are you typically available to volunteer?
                </p>

                <div className="flex flex-wrap gap-3">
                  {availabilityOptions.map((option) => (
                    <button
                      type="button"
                      key={option}
                      onClick={() => toggleAvailability(option)}
                      className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                        selectedAvailability.includes(option)
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-card text-muted-foreground border-border hover:border-primary/30 hover:text-foreground"
                      }`}
                      style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-border/50" />

              {/* Experience & Motivation */}
              <div>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-2">
                  Tell Us More
                </h2>
                <p
                  className="text-muted-foreground mb-8"
                  style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                >
                  A few words about your experience and what motivates you to volunteer.
                </p>

                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="experience"
                      className="block text-sm font-medium text-foreground mb-2"
                      style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                    >
                      Relevant Experience (optional)
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-muted-foreground" />
                      <textarea
                        id="experience"
                        rows={3}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-border bg-card text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 resize-none"
                        placeholder="Any previous volunteer work, skills, or relevant experience..."
                        style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="motivation"
                      className="block text-sm font-medium text-foreground mb-2"
                      style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                    >
                      Why do you want to volunteer with us?
                    </label>
                    <div className="relative">
                      <Heart className="absolute left-4 top-4 w-4 h-4 text-muted-foreground" />
                      <textarea
                        id="motivation"
                        rows={3}
                        required
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-border bg-card text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 resize-none"
                        placeholder="What inspires you to join Unity in Action Foundation..."
                        style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full md:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-primary text-primary-foreground rounded-full text-base font-medium tracking-wide uppercase hover:bg-primary/90 transition-all duration-500 hover:shadow-xl hover:shadow-primary/20 group"
                  style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                >
                  <Send className="w-5 h-5 group-hover:translate-x-0.5 transition-transform duration-300" />
                  Submit Application
                </button>
                <p
                  className="text-sm text-muted-foreground mt-4"
                  style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                >
                  We will review your application and get back to you within a few days.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

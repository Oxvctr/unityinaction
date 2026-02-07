"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Mail, MapPin, Instagram, Twitter, Facebook, Linkedin } from "lucide-react";

const footerLinks = {
  programs: [
    { label: "Care & Support Packages", href: "/#programs" },
    { label: "Food & Supply Outreach", href: "/#programs" },
    { label: "Community Engagement", href: "/#programs" },
  ],
  organization: [
    { label: "Our Story", href: "/#story" },
    { label: "Impact", href: "/#impact" },
    { label: "Gallery", href: "/gallery" },
    { label: "Voices", href: "/#voices" },
  ],
  support: [
    { label: "Donate", href: "/donate" },
    { label: "Volunteer", href: "/volunteer" },
    { label: "Partner With Us", href: "#" },
    { label: "Fundraise", href: "#" },
  ],
};

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="relative bg-foreground text-background overflow-hidden">
      {/* CTA Strip */}
      <div className="border-b border-background/10">
        <div className="container mx-auto px-6 lg:px-12 py-6 md:py-16">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-lg md:text-3xl font-light text-background">
                Ready to make a difference?
              </h3>
              <p
                className="text-background/60 mt-0.5 text-xs md:text-base hidden sm:block"
                style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
              >
                Every gift, no matter the size, changes a life.
              </p>
            </div>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 px-5 py-2.5 md:px-8 md:py-4 bg-primary text-primary-foreground rounded-full text-xs md:text-sm font-medium tracking-wide uppercase hover:bg-primary/90 transition-all duration-500 group flex-shrink-0"
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              <Heart className="w-3.5 h-3.5 md:w-4 md:h-4 group-hover:scale-110 transition-transform duration-300" />
              Give Now
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer - compact horizontal on mobile, grid on desktop */}
      <div className="container mx-auto px-6 lg:px-12 py-6 md:py-16">
        {/* Desktop: multi-column grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10 rounded-full overflow-hidden">
                <Image
                  src="/logo.jpg"
                  alt="Unity in Action Foundation"
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <span className="font-serif text-xl font-medium text-background leading-tight">
                Unity in Action
              </span>
            </Link>
            <p
              className="text-background/60 leading-relaxed mb-4 max-w-sm text-sm"
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              Empowering children, supporting girls, and building communities across Africa.
              Starting in Nigeria.
            </p>
            <div className="space-y-1.5">
              <a
                href="mailto:contact@unityinactionfoundation.org"
                className="flex items-center gap-2 text-background/60 hover:text-background transition-colors duration-300"
                style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
              >
                <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="text-sm">contact@unityinactionfoundation.org</span>
              </a>
              <div
                className="flex items-center gap-2 text-background/60"
                style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
              >
                <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="text-sm">Nigeria</span>
              </div>
            </div>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-background/40 font-medium mb-6" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>Programs</h4>
            <ul className="space-y-2">
              {footerLinks.programs.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/60 hover:text-background transition-colors duration-300" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Organization */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-background/40 font-medium mb-6" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>Organization</h4>
            <ul className="space-y-2">
              {footerLinks.organization.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/60 hover:text-background transition-colors duration-300" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-background/40 font-medium mb-6" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>Support Us</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/60 hover:text-background transition-colors duration-300" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile: compact horizontal layout */}
        <div className="md:hidden space-y-5">
          {/* Brand row */}
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-full overflow-hidden">
                <Image
                  src="/logo.jpg"
                  alt="Unity in Action Foundation"
                  fill
                  className="object-cover"
                  sizes="32px"
                />
              </div>
              <span className="font-serif text-base font-medium text-background">
                Unity in Action
              </span>
            </Link>
            <div className="flex items-center gap-1.5">
              <a href="mailto:contact@unityinactionfoundation.org" className="w-8 h-8 rounded-full border border-background/20 flex items-center justify-center hover:border-primary transition-colors" aria-label="Email">
                <Mail className="w-3.5 h-3.5 text-background/60" />
              </a>
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a key={social.label} href={social.href} className="w-8 h-8 rounded-full border border-background/20 flex items-center justify-center hover:border-primary hover:bg-primary transition-all duration-300 group" aria-label={social.label}>
                    <Icon className="w-3.5 h-3.5 text-background/60 group-hover:text-primary-foreground transition-colors duration-300" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Horizontal link rows */}
          <div className="space-y-3 border-t border-background/10 pt-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-[10px] tracking-[0.2em] uppercase text-background/30 font-medium w-full mb-0.5" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>Programs</span>
              {footerLinks.programs.map((link, i) => (
                <span key={link.label} className="flex items-center gap-4">
                  <Link href={link.href} className="text-xs text-background/60 hover:text-background transition-colors" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>{link.label}</Link>
                  {i < footerLinks.programs.length - 1 && <span className="text-background/20">·</span>}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-[10px] tracking-[0.2em] uppercase text-background/30 font-medium w-full mb-0.5" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>Organization</span>
              {footerLinks.organization.map((link, i) => (
                <span key={link.label} className="flex items-center gap-4">
                  <Link href={link.href} className="text-xs text-background/60 hover:text-background transition-colors" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>{link.label}</Link>
                  {i < footerLinks.organization.length - 1 && <span className="text-background/20">·</span>}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-[10px] tracking-[0.2em] uppercase text-background/30 font-medium w-full mb-0.5" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>Support</span>
              {footerLinks.support.map((link, i) => (
                <span key={link.label} className="flex items-center gap-4">
                  <Link href={link.href} className="text-xs text-background/60 hover:text-background transition-colors" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>{link.label}</Link>
                  {i < footerLinks.support.length - 1 && <span className="text-background/20">·</span>}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-6 lg:px-12 py-4 md:py-6">
          <div className="flex items-center justify-between">
            <p className="text-[10px] md:text-xs text-background/40" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>
              © 2026 Unity in Action Foundation
            </p>

            {/* Social - desktop only */}
            <div className="hidden md:flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a key={social.label} href={social.href} className="w-9 h-9 rounded-full border border-background/20 flex items-center justify-center hover:border-primary hover:bg-primary transition-all duration-300 group" aria-label={social.label}>
                    <Icon className="w-3.5 h-3.5 text-background/60 group-hover:text-primary-foreground transition-colors duration-300" />
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-3 md:gap-4">
              <Link href="#" className="text-[10px] md:text-xs text-background/40 hover:text-background transition-colors duration-300" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>Privacy</Link>
              <Link href="#" className="text-[10px] md:text-xs text-background/40 hover:text-background transition-colors duration-300" style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}>Terms</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Large Watermark */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none">
        <p className="font-serif text-[20vw] font-light text-background/[0.02] leading-none text-center -mb-[5vw]">
          Unity
        </p>
      </div>
    </footer>
  );
}

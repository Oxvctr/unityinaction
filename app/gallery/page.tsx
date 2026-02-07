"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Play, X } from "lucide-react";
import { Navigation } from "@/components/ngo/navigation";
import { Footer } from "@/components/ngo/footer";

const galleryImages = [
  {
    src: "/images/gallery/photo_2_2026-02-07_05-14-36.jpg",
    alt: "Food and supply packages prepared for distribution",
    caption: "Packages of rice, noodles, and essential supplies ready for community distribution",
  },
  {
    src: "/images/gallery/photo_3_2026-02-07_05-14-36.jpg",
    alt: "Community outreach - distributing supplies to women",
    caption: "Distributing food supplies to community members at a local school in Nigeria",
  },
  {
    src: "/images/gallery/photo_4_2026-02-07_05-14-36.jpg",
    alt: "Volunteer distributing supplies in rural community",
    caption: "Our volunteers on the ground, bringing supplies directly to families in need",
  },
  {
    src: "/images/gallery/photo_5_2026-02-07_05-14-36.jpg",
    alt: "Unity in Action Foundation branded supply bag",
    caption: "Supply bags branded with the Unity in Action Foundation logo, ready for delivery",
  },
  {
    src: "/images/gallery/photo_6_2026-02-07_05-14-36.jpg",
    alt: "Community members receiving food packages",
    caption: "Women and families receiving food and essential supply packages during an outreach event",
  },
  {
    src: "/images/gallery/photo_7_2026-02-07_05-14-36.jpg",
    alt: "Stacked food supplies for distribution",
    caption: "Large-scale food supply preparation: rice, noodles, and essentials for hundreds of families",
  },
];

const galleryVideos = [
  { src: "/videos/video_2026-02-07_05-14-36.mp4", title: "Community Outreach Highlights" },
  { src: "/videos/video_2026-02-07_05-14-36 (2).mp4", title: "Supply Distribution" },
  { src: "/videos/video_2026-02-07_05-14-36 (3).mp4", title: "Volunteer Stories" },
  { src: "/videos/video_2026-02-07_05-14-36 (4).mp4", title: "On the Ground" },
  { src: "/videos/video_2026-02-07_05-14-36 (5).mp4", title: "Community Voices" },
  { src: "/videos/video_2026-02-07_05-14-36 (6).mp4", title: "Building Together" },
  { src: "/videos/video_2026-02-07_05-14-36 (7).mp4", title: "Hope in Action" },
  { src: "/videos/video_2026-02-07_05-14-36 (8).mp4", title: "Making a Difference" },
  { src: "/videos/video_2026-02-07_05-14-36 (9).mp4", title: "Hearts United" },
  { src: "/videos/video_2026-02-07_05-14-36 (10).mp4", title: "Field Report" },
  { src: "/videos/video_2026-02-07_05-14-36 (11).mp4", title: "Empowering Communities" },
  { src: "/videos/video_2026-02-07_05-14-36 (12).mp4", title: "Love in Action" },
  { src: "/videos/video_2026-02-07_05-14-36 (13).mp4", title: "Our Journey Continues" },
];

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState<"photos" | "videos">("photos");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Banner */}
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
              Our Outreach
            </span>
          </div>

          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] text-foreground mb-6">
            Seeing our{" "}
            <span className="text-primary italic font-medium">impact</span>
          </h1>

          <p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
            style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
          >
            Photos and videos from our community outreach events across Nigeria.
            Every image tells a story of love, unity, and hope in action.
          </p>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="sticky top-[72px] z-40 bg-background/90 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-8 py-4">
            <button
              type="button"
              onClick={() => setActiveTab("photos")}
              className={`text-sm tracking-wide uppercase font-medium transition-all duration-300 pb-2 border-b-2 ${
                activeTab === "photos"
                  ? "text-primary border-primary"
                  : "text-muted-foreground border-transparent hover:text-foreground"
              }`}
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              Photos ({galleryImages.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("videos")}
              className={`text-sm tracking-wide uppercase font-medium transition-all duration-300 pb-2 border-b-2 ${
                activeTab === "videos"
                  ? "text-primary border-primary"
                  : "text-muted-foreground border-transparent hover:text-foreground"
              }`}
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              Videos ({galleryVideos.length})
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          {activeTab === "photos" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <button
                  type="button"
                  key={image.src}
                  onClick={() => setLightboxImage(image.src)}
                  className="group relative rounded-3xl overflow-hidden bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 text-left"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <div className="p-5">
                    <p
                      className="text-sm text-muted-foreground leading-relaxed"
                      style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                    >
                      {image.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {galleryVideos.map((video) => (
                <div
                  key={video.src}
                  className="group relative rounded-3xl overflow-hidden bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="relative aspect-video overflow-hidden bg-foreground/5">
                    <video
                      className="w-full h-full object-cover"
                      controls
                      preload="metadata"
                      playsInline
                    >
                      <source src={video.src} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Play className="w-4 h-4 text-primary" />
                      </div>
                      <p className="font-serif text-lg font-medium text-foreground">
                        {video.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[100] bg-foreground/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors duration-300"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6 text-background" />
          </button>
          <div className="relative max-w-5xl max-h-[85vh] w-full h-full" onClick={(e) => e.stopPropagation()}>
            <Image
              src={lightboxImage}
              alt="Gallery image enlarged"
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}

import { Navigation } from "@/components/ngo/navigation";
import { HeroSection } from "@/components/ngo/hero-section";
import { StorySection } from "@/components/ngo/story-section";
import { ImpactSection } from "@/components/ngo/impact-section";
import { ProgramsSection } from "@/components/ngo/programs-section";
import { TestimonialsSection } from "@/components/ngo/testimonials-section";
import { VolunteersSection } from "@/components/ngo/volunteers-section";
import { Footer } from "@/components/ngo/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <StorySection />
      <ImpactSection />
      <ProgramsSection />
      <TestimonialsSection />
      <VolunteersSection />
      <Footer />
    </main>
  );
}

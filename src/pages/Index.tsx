import { Suspense, lazy } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TechStrip } from "@/components/TechStrip";
import { ProjectsPreview } from "@/components/previews/ProjectsPreview";
import { ExperiencePreview } from "@/components/previews/ExperiencePreview";
import { AboutPreview } from "@/components/previews/AboutPreview";
import { SkillsPreview } from "@/components/previews/SkillsPreview";
import { ImpactSection } from "@/components/ImpactSection";
import { BookingSection } from "@/components/BookingSection";
import { ContactPreview } from "@/components/previews/ContactPreview";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { SEO } from "@/components/SEO";

const ParticleBackground = lazy(() =>
  import("@/components/3d/ParticleBackground").then((m) => ({
    default: m.ParticleBackground,
  }))
);

const Index = () => {
  return (
    <PageTransition>
      <SEO
        title="Gideon Otuedor – Software Developer & CTO"
        description="Software Developer & CTO with 5+ years building scalable 3D & web apps in React, Next.js, Vue, and TypeScript. Explore projects and get in touch."
        path="/"
      />
      <div className="min-h-screen bg-background text-foreground relative">
        <Suspense fallback={null}>
          <ParticleBackground />
        </Suspense>
        <Navbar />
        <main className="relative z-10">
          <HeroSection />
          <TechStrip />
          <ProjectsPreview />
          <ExperiencePreview />
          <AboutPreview />
          <SkillsPreview />
          <ImpactSection />
          <BookingSection />
          <ContactPreview />
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default Index;

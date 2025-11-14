'use client';

import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { FeaturesSection } from '@/components/FeaturesSection';
import { AIFeaturesSection } from '@/components/AIFeaturesSection';
import { RoadmapSection } from '@/components/RoadmapSection';
import { TeamSection } from '@/components/TeamSection';
import { ProductSection } from '@/components/ProductSection';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { LoadingScreen } from '@/components/LoadingScreen';

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main className="relative overflow-hidden">
        <HeroSection />
        <FeaturesSection />
        <AIFeaturesSection />
        <RoadmapSection />
        <TeamSection />
        <ProductSection />
        <AboutSection />
        <CTASection />
        <Footer />
      </main>
    </>
  );
}

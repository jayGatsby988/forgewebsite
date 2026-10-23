import { Curtain } from '@/components/Curtain';
import { ScrollProgress } from '@/components/ScrollProgress';
import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { Product } from '@/components/Product';
import { Features } from '@/components/Features';
import { Roadmap } from '@/components/Roadmap';
import { Team } from '@/components/Team';
import { Waitlist } from '@/components/Waitlist';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Curtain />
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Product />
        <Features />
        <Roadmap />
        <Team />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}

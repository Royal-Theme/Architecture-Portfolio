import { Hero } from '../components/home/Hero';
import { FeaturedWork } from '../components/home/FeaturedWork';
import { StatsSection } from '../components/home/StatsSection';
import { ServicesPreview } from '../components/home/ServicesPreview';
import { Testimonials } from '../components/home/Testimonials';
import { AboutTeaser } from '../components/home/AboutTeaser';
import { CTASection } from '../components/home/CTASection';
import type { Page } from '../types';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <main>
      <Hero onNavigate={onNavigate} />
      <FeaturedWork onNavigate={onNavigate} />
      <StatsSection />
      <AboutTeaser onNavigate={onNavigate} />
      <Testimonials />
      <ServicesPreview onNavigate={onNavigate} />
      <CTASection onNavigate={onNavigate} />
    </main>
  );
}

import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionLabel } from '../ui/SectionLabel';
import type { Page } from '../../types';

interface AboutTeaserProps {
  onNavigate: (page: Page) => void;
}

export function AboutTeaser({ onNavigate }: AboutTeaserProps) {
  return (
    <section className="py-20 px-6 lg:px-10 bg-cream-100 dark:bg-stone-900 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/2959192/pexels-photo-2959192.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Photographer at work"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 lg:-right-10 w-40 h-40 lg:w-52 lg:h-52 overflow-hidden border-4 border-cream-50 dark:border-stone-900">
                <img
                  src="https://images.pexels.com/photos/1488318/pexels-photo-1488318.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Wedding detail"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-gold-600/15 dark:bg-gold-600/10" />
            </div>
          </ScrollReveal>

          <div className="lg:pl-8">
            <ScrollReveal direction="right">
              <SectionLabel>Our Story</SectionLabel>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={100}>
              <h2 className="heading-display text-4xl md:text-5xl lg:text-6xl text-stone-900 dark:text-stone-50 mt-5 mb-8">
                We Believe in{' '}
                <em className="italic font-extralight text-gold-600 dark:text-gold-400">
                  Honest Beauty
                </em>
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={200}>
              <p className="text-stone-500 dark:text-stone-400 font-light leading-relaxed mb-6 text-base md:text-lg">
                We're not documentary photographers who simply click and hope for the
                best. Nor are we directors who turn your day into a production.
                We are artists who disappear into your celebration — quietly watching,
                patiently waiting, and instinctively capturing the moments that matter
                most.
              </p>
              <p className="text-stone-500 dark:text-stone-400 font-light leading-relaxed mb-10 text-base md:text-lg">
                Twelve years and 500+ weddings across 28 countries have taught us that
                the most powerful photographs aren't posed. They happen when you
                forget we're there.
              </p>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={300}>
              <button
                onClick={() => {
                  onNavigate('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase font-medium text-stone-900 dark:text-stone-100 border-b border-stone-900 dark:border-stone-100 pb-px hover:text-gold-600 hover:border-gold-600 dark:hover:text-gold-400 dark:hover:border-gold-400 transition-colors duration-200"
              >
                Our Philosophy
                <span className="text-base leading-none">&#8594;</span>
              </button>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

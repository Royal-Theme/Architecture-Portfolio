import { ScrollReveal } from '../ui/ScrollReveal';
import type { Page } from '../../types';

interface CTASectionProps {
  onNavigate: (page: Page) => void;
}

export function CTASection({ onNavigate }: CTASectionProps) {
  return (
    <section className="relative py-36 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/2253843/pexels-photo-2253843.jpeg?auto=compress&cs=tinysrgb&w=2000"
          alt="Wedding celebration"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-stone-950/75" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center px-6">
        <ScrollReveal>
          <span className="inline-flex items-center gap-3 text-xs tracking-[0.3em] uppercase text-gold-300 font-sans font-light mb-6">
            <span className="w-8 h-px bg-gold-400" />
            Limited Availability
            <span className="w-8 h-px bg-gold-400" />
          </span>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h2 className="heading-display text-4xl md:text-5xl lg:text-6xl text-stone-50 mb-6">
            Your Date May Still Be Available
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <p className="text-stone-300 font-light leading-relaxed text-base md:text-lg mb-12 max-w-xl mx-auto">
            We only take on a select number of weddings each year to ensure every
            couple receives our complete, undivided creative attention. Reach out
            today — we'd love to hear your story.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={300}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                onNavigate('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-10 py-4 bg-gold-600 hover:bg-gold-700 text-white text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 hover:-translate-y-0.5"
            >
              Check Your Date
            </button>
            <button
              onClick={() => {
                onNavigate('portfolio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-10 py-4 border border-stone-400/50 text-stone-200 text-xs tracking-[0.2em] uppercase font-medium hover:bg-stone-50/10 transition-all duration-300"
            >
              See the Portfolio
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

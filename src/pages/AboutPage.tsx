import { ScrollReveal } from '../components/ui/ScrollReveal';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Heart, Globe, Award, Camera } from 'lucide-react';
import type { Page } from '../types';

interface AboutPageProps {
  onNavigate: (page: Page) => void;
}

const values = [
  {
    icon: Heart,
    title: 'Emotional Honesty',
    description: 'We photograph what is real — the nervous laughter, the happy tears, the stolen glances. Authenticity is everything.',
  },
  {
    icon: Camera,
    title: 'Technical Mastery',
    description: 'Beautiful light doesn\'t happen by accident. Years of study, thousands of hours shooting in every condition imaginable.',
  },
  {
    icon: Globe,
    title: 'World-Class Storytelling',
    description: 'Each gallery we deliver is curated as a narrative — a beginning, a middle, and an end that moves you to tears.',
  },
  {
    icon: Award,
    title: 'Uncompromising Standards',
    description: 'Every image is individually retouched. We don\'t batch-edit. We don\'t cut corners. We take pride in every single frame.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <main className="min-h-screen pt-20">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/2866019/pexels-photo-2866019.jpeg?auto=compress&cs=tinysrgb&w=2000"
            alt="Wedding reception"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-stone-950/75" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <ScrollReveal>
            <SectionLabel>About Lumière</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className="heading-display text-5xl md:text-7xl text-stone-50 mt-6 mb-8">
              We Are Light Chasers
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="text-stone-300 font-light text-lg leading-relaxed max-w-2xl mx-auto">
              Founded in 2012, Lumière Studios was born from a simple belief: that
              wedding photographs should be as extraordinary as the love they document.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-28 px-6 lg:px-10 bg-cream-50 dark:bg-stone-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/2959192/pexels-photo-2959192.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Lead photographer"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-6 sm:-right-6 -right-2 bg-gold-600 text-white p-6 max-w-xs">
                  <p className="font-serif text-lg italic font-light">
                    "The best wedding photographs don't just show what happened.
                    They make you feel it again."
                  </p>
                  <p className="text-xs tracking-widest uppercase mt-3 text-gold-200 font-medium">
                    — Élise Laurent, Lead Photographer
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <div>
              <ScrollReveal direction="right">
                <SectionLabel>Our Story</SectionLabel>
              </ScrollReveal>
              <ScrollReveal direction="right" delay={100}>
                <h2 className="heading-display text-4xl md:text-5xl text-stone-900 dark:text-stone-50 mt-5 mb-6">
                  A Decade of Chasing{' '}
                  <em className="italic font-extralight text-gold-600 dark:text-gold-400">
                    Perfect Light
                  </em>
                </h2>
              </ScrollReveal>
              <ScrollReveal direction="right" delay={200}>
                <p className="text-stone-500 dark:text-stone-400 font-light leading-relaxed text-base mb-5">
                  Élise Laurent photographed her first wedding on a whim in 2012 for a
                  college friend. She delivered 600 images. The couple cried. She
                  found her calling.
                </p>
                <p className="text-stone-500 dark:text-stone-400 font-light leading-relaxed text-base mb-5">
                  Over the years, Lumière grew from a one-person operation into a
                  small, carefully curated team of four photographers who share a
                  singular obsession: creating images that stop time.
                </p>
                <p className="text-stone-500 dark:text-stone-400 font-light leading-relaxed text-base mb-10">
                  We've photographed weddings in Tuscany and Tulum, on snowy
                  mountain peaks and windswept Scottish hillsides. We have packed
                  cameras into handlebars and hot air balloons. We will go wherever
                  your love takes you.
                </p>
              </ScrollReveal>
              <ScrollReveal direction="right" delay={300}>
                <button
                  onClick={() => {
                    onNavigate('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-10 py-4 bg-stone-900 dark:bg-stone-100 text-cream-50 dark:text-stone-900 text-xs tracking-[0.2em] uppercase font-medium hover:bg-stone-800 dark:hover:bg-stone-200 transition-all duration-300"
                >
                  Work With Us
                </button>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 px-6 lg:px-10 bg-cream-100 dark:bg-stone-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <ScrollReveal>
              <SectionLabel>Our Philosophy</SectionLabel>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h2 className="heading-display text-4xl md:text-5xl text-stone-900 dark:text-stone-50 mt-5">
                What We Stand For
              </h2>
            </ScrollReveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={(i * 100) as 0 | 100 | 200 | 300}>
                <div className="p-8 bg-cream-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 h-full">
                  <div className="w-10 h-10 flex items-center justify-center bg-gold-100 dark:bg-gold-900/30 mb-6">
                    <v.icon size={18} className="text-gold-600 dark:text-gold-400" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-xl font-light text-stone-900 dark:text-stone-50 mb-3">
                    {v.title}
                  </h3>
                  <p className="text-stone-500 dark:text-stone-400 font-light text-sm leading-relaxed">
                    {v.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 px-6 lg:px-10 bg-cream-50 dark:bg-stone-950">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <SectionLabel>Awards & Recognition</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 className="heading-display text-4xl md:text-5xl text-stone-900 dark:text-stone-50 mt-5 mb-8">
              Recognized by the Industry
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { award: 'Best of the Best', org: 'ISPWP', year: '2023' },
              { award: 'Top 10 Wedding Photographers', org: 'Junebug Weddings', year: '2024' },
              { award: 'Gold Award', org: 'Fearless Photography', year: '2023' },
              { award: 'Top Rated Studio', org: 'Brides Magazine', year: '2024' },
            ].map((award, i) => (
              <ScrollReveal key={award.org} delay={(i * 100) as 0 | 100 | 200 | 300}>
                <div className="h-full flex flex-col justify-between p-6 border border-stone-200 dark:border-stone-800 text-center">
        
        <div>
          <div className="font-serif text-[15px] text-gold-600 dark:text-gold-400 uppercase tracking-widest mb-1">
            {award.year}
          </div>

          <div className="font-serif text-lg tracking-wide text-stone-900 dark:text-stone-50 font-light mb-1">
            {award.award}
          </div>

          <div className="text-stone-400 text-xs tracking-wide font-light">
            {award.org}
          </div>
        </div>

      </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

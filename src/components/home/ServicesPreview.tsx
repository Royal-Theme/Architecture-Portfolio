import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionLabel } from '../ui/SectionLabel';
import { servicePackages } from '../../data/content';
import { Check } from 'lucide-react';
import type { Page } from '../../types';

interface ServicesPreviewProps {
  onNavigate: (page: Page) => void;
}

export function ServicesPreview({ onNavigate }: ServicesPreviewProps) {
  return (
    <section className="py-32 px-6 lg:px-10 bg-cream-100 dark:bg-stone-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionLabel>Investment</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 className="heading-display text-4xl md:text-5xl lg:text-6xl text-stone-900 dark:text-stone-50 mt-5 mb-6">
              Collections Crafted for You
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="text-stone-500 dark:text-stone-400 font-light text-base max-w-xl mx-auto leading-relaxed">
              Every collection is a full creative collaboration — from the first call
              to the final delivered album. No hidden fees. No surprises.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {servicePackages.map((pkg, i) => (
            <ScrollReveal
              key={pkg.id}
              delay={(i * 100) as 0 | 100 | 200}
              direction="up"
            >
              <div
                className={`relative flex flex-col h-full p-8 lg:p-10 border transition-all duration-300 hover:-translate-y-1 ${
                  pkg.featured
                    ? 'bg-stone-900 dark:bg-stone-950 border-gold-600 text-stone-50'
                    : 'bg-cream-50 dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-900 dark:text-stone-50'
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-px left-0 right-0 h-0.5 bg-gold-600" />
                )}
                {pkg.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold-600 text-white text-xs tracking-[0.15em] uppercase px-4 py-1 font-medium">
                    Most Popular
                  </span>
                )}

                <div className="mb-6">
                  <h3 className="font-serif text-2xl font-light mb-1">{pkg.name}</h3>
                  <p className={`text-xs font-light ${pkg.featured ? 'text-stone-400' : 'text-stone-500 dark:text-stone-400'}`}>
                    {pkg.tagline}
                  </p>
                </div>

                <div className="mb-8">
                  <span className="font-serif text-5xl font-light">{pkg.priceLabel}</span>
                  <span className={`text-xs ml-2 ${pkg.featured ? 'text-stone-400' : 'text-stone-500 dark:text-stone-400'}`}>
                    starting price
                  </span>
                </div>

                <ul className="space-y-3 mb-10 flex-1">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-light">
                      <Check
                        size={14}
                        className={`mt-0.5 shrink-0 ${pkg.featured ? 'text-gold-400' : 'text-gold-600'}`}
                        strokeWidth={2}
                      />
                      <span className={pkg.featured ? 'text-stone-300' : 'text-stone-700 dark:text-stone-300'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => {
                    onNavigate('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`text-xs tracking-[0.2em] uppercase font-medium py-3.5 border transition-all duration-300 ${
                    pkg.featured
                      ? 'border-gold-500 text-gold-400 hover:bg-gold-600 hover:text-white hover:border-gold-600'
                      : 'border-stone-900 dark:border-stone-400 text-stone-900 dark:text-stone-100 hover:bg-stone-900 hover:text-cream-50 dark:hover:bg-stone-100 dark:hover:text-stone-900'
                  }`}
                >
                  Inquire About This Collection
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="text-center mt-10">
          <ScrollReveal delay={200}>
            <p className="text-stone-400 text-sm font-light">
              Custom packages available for destination weddings and multi-day events.{' '}
              <button
                onClick={() => {
                  onNavigate('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-gold-600 dark:text-gold-400 underline underline-offset-2 hover:text-gold-700 transition-colors"
              >
                Let's talk.
              </button>
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

import { Check, Clock, Globe, Image, BookOpen } from 'lucide-react';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { SectionLabel } from '../components/ui/SectionLabel';
import { servicePackages } from '../data/content';
import type { Page } from '../types';

interface ServicesPageProps {
  onNavigate: (page: Page) => void;
}

const process = [
  {
    step: '01',
    title: 'Consultation',
    description: 'We start with a relaxed video call to learn about you, your venue, and your vision. No pressure — just a conversation.',
  },
  {
    step: '02',
    title: 'Planning',
    description: 'We review your timeline, do a venue walkthrough (when possible), and craft a photography plan that captures everything that matters.',
  },
  {
    step: '03',
    title: 'Your Wedding Day',
    description: 'We arrive early, stay present, and fade into the background — capturing every genuine moment with intention and care.',
  },
  {
    step: '04',
    title: 'Delivery',
    description: 'Your gallery is delivered within 6–8 weeks in a beautiful private online space. Your album arrives within 12 weeks.',
  },
];

const addons = [
  { icon: Clock, label: 'Extra Hours', description: 'Additional coverage at $350/hr' },
  { icon: Globe, label: 'Destination Travel', description: 'Available worldwide (travel fees apply)' },
  { icon: Image, label: 'Fine Art Prints', description: 'Museum-quality prints from your gallery' },
  { icon: BookOpen, label: 'Parent Albums', description: 'Matching 8x8 albums for loved ones' },
];

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <main className="min-h-screen pt-20">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/1128783/pexels-photo-1128783.jpeg?auto=compress&cs=tinysrgb&w=2000"
            alt="Engagement at sunset"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-stone-950/70" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <ScrollReveal>
            <SectionLabel>Collections</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className="heading-display text-5xl md:text-7xl text-stone-50 mt-6 mb-8">
              Your Perfect Package
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="text-stone-300 font-light text-lg leading-relaxed max-w-2xl mx-auto">
              Every collection is thoughtfully designed to deliver a complete,
              luxurious experience — from first conversation to final album.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-28 px-6 lg:px-10 bg-cream-50 dark:bg-stone-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {servicePackages.map((pkg, i) => (
              <ScrollReveal key={pkg.id} delay={(i * 100) as 0 | 100 | 200}>
                <div
                  className={`relative flex flex-col h-full p-8 lg:p-10 border transition-all duration-300 hover:-translate-y-1 ${
                    pkg.featured
                      ? 'bg-stone-900 dark:bg-stone-950 border-gold-600 text-stone-50 shadow-xl'
                      : 'bg-cream-50 dark:bg-stone-900 border-stone-200 dark:border-stone-700'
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
                      {pkg.hours} hours of coverage
                    </p>
                  </div>
                  <div className="mb-8">
                    <span className="font-serif text-5xl font-light text-stone-900 dark:text-stone-50">
                      {pkg.priceLabel}
                    </span>
                    <span className={`text-xs ml-2 ${pkg.featured ? 'text-stone-400' : 'text-stone-400'}`}>
                      USD
                    </span>
                  </div>
                  <p className={`text-sm font-light mb-8 italic font-serif ${pkg.featured ? 'text-stone-300' : 'text-stone-500 dark:text-stone-400'}`}>
                    "{pkg.tagline}"
                  </p>
                  <ul className="space-y-3 mb-10 flex-1">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm font-light">
                        <Check
                          size={14}
                          className={`mt-0.5 shrink-0 ${pkg.featured ? 'text-gold-400' : 'text-gold-600'}`}
                          strokeWidth={2}
                        />
                        <span className={pkg.featured ? 'text-stone-300' : 'text-stone-600 dark:text-stone-300'}>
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
                    className={`text-xs tracking-[0.2em] uppercase font-medium py-4 border transition-all duration-300 ${
                      pkg.featured
                        ? 'bg-gold-600 border-gold-600 text-white hover:bg-gold-700 hover:border-gold-700'
                        : 'border-stone-900 dark:border-stone-400 text-stone-900 dark:text-stone-100 hover:bg-stone-900 hover:text-cream-50 dark:hover:bg-stone-100 dark:hover:text-stone-900'
                    }`}
                  >
                    Reserve This Collection
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={300}>
            <p className="text-center text-stone-400 text-sm font-light mt-10">
              All collections require a 25% retainer to reserve your date. Remaining balance due 30 days prior to the wedding.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-28 px-6 lg:px-10 bg-cream-100 dark:bg-stone-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <ScrollReveal>
              <SectionLabel>Add-Ons</SectionLabel>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h2 className="heading-display text-4xl md:text-5xl text-stone-900 dark:text-stone-50 mt-5 mb-5">
                Enhance Your Collection
              </h2>
            </ScrollReveal>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {addons.map((addon, i) => (
              <ScrollReveal key={addon.label} delay={(i * 100) as 0 | 100 | 200 | 300}>
                <div className="p-8 bg-cream-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-center h-full">
                  <div className="w-12 h-12 flex items-center justify-center bg-gold-100 dark:bg-gold-900/20 mx-auto mb-5">
                    <addon.icon size={20} className="text-gold-600 dark:text-gold-400" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-xl font-light text-stone-900 dark:text-stone-50 mb-2">
                    {addon.label}
                  </h3>
                  <p className="text-stone-500 dark:text-stone-400 text-sm font-light">
                    {addon.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 px-6 lg:px-10 bg-cream-50 dark:bg-stone-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <ScrollReveal>
              <SectionLabel>Process</SectionLabel>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h2 className="heading-display text-4xl md:text-5xl text-stone-900 dark:text-stone-50 mt-5">
                How We Work Together
              </h2>
            </ScrollReveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, i) => (
              <ScrollReveal key={step.step} delay={(i * 100) as 0 | 100 | 200 | 300}>
                <div className="relative">
                  {i < process.length - 1 && (
                    <div className="hidden lg:block absolute top-5 left-full w-full h-px border-t border-dashed border-stone-300 dark:border-stone-700 -ml-4 z-0" style={{ width: 'calc(100% - 2.5rem)' }} />
                  )}
                  <div className="relative z-10 ">
                    {/* <div className="font-serif text-5xl font-light text-gold-200 dark:text-gold-900 mb-3 leading-none">
                      {step.step}
                    </div> */}
                    <h3 className="font-serif text-xl font-light text-stone-900 dark:text-stone-50 mb-3 pt-12">
                      {step.title}
                    </h3>
                    <p className="text-stone-500 dark:text-stone-400 text-sm font-light leading-relaxed">
                      {step.description}
                    </p>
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

import { useState } from 'react';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { SectionLabel } from '../components/ui/SectionLabel';
import { galleryImages } from '../data/content';
import type { PortfolioCategory } from '../types';
import type { Page } from '../types';

interface PortfolioPageProps {
  onNavigate: (page: Page) => void;
}

const categories: { value: PortfolioCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'weddings', label: 'Weddings' },
  { value: 'engagements', label: 'Engagements' },
  { value: 'elopements', label: 'Elopements' },
  { value: 'details', label: 'Details' },
];

export function PortfolioPage({ onNavigate }: PortfolioPageProps) {
  const [active, setActive] = useState<PortfolioCategory>('all');
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = active === 'all'
    ? galleryImages
    : galleryImages.filter((img) => img.category === active);

  return (
    <main className="min-h-screen pt-20">
      <section className="py-24 px-6 lg:px-10 bg-cream-50 dark:bg-stone-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <ScrollReveal>
              <SectionLabel>Portfolio</SectionLabel>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h1 className="heading-display text-4xl md:text-6xl text-stone-900 dark:text-stone-50 mt-5 mb-6">
                Captured Moments
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-stone-500 dark:text-stone-400 font-light text-base max-w-xl mx-auto leading-relaxed">
                A curated selection of our most cherished work. Every image
                is a story. Every story, a life fully lived.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={300}>
            <div className="flex items-center justify-center flex-wrap gap-2 mb-14">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setActive(cat.value)}
                  className={`px-6 py-2 text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 ${
                    active === cat.value
                      ? 'bg-stone-900 dark:bg-stone-100 text-cream-50 dark:text-stone-900'
                      : 'border border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:border-stone-600 dark:hover:border-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((img, i) => (
              <ScrollReveal
                key={img.id}
                delay={((i % 3) * 100) as 0 | 100 | 200}
              >
                <div
                  className="group relative overflow-hidden cursor-pointer break-inside-avoid"
                  onClick={() => setLightbox(img.src)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/50 transition-all duration-500 flex items-end p-5">
                    <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                      {img.couple && (
                        <p className="text-stone-100 font-serif text-lg font-light">
                          {img.couple}
                        </p>
                      )}
                      {img.location && (
                        <p className="text-stone-400 text-xs tracking-wider font-light mt-0.5">
                          {img.location}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-20">
            <ScrollReveal>
              <p className="text-stone-500 dark:text-stone-400 font-light mb-6">
                Love what you see? Let's create something this beautiful together.
              </p>
              <button
                onClick={() => {
                  onNavigate('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-10 py-4 bg-stone-900 dark:bg-stone-100 text-cream-50 dark:text-stone-900 text-xs tracking-[0.2em] uppercase font-medium hover:bg-stone-800 dark:hover:bg-stone-200 transition-all duration-300"
              >
                Start a Conversation
              </button>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/95 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-stone-400 hover:text-stone-100 transition-colors"
            onClick={() => setLightbox(null)}
          >
            <span className="text-2xl font-light">&times;</span>
          </button>
          <img
            src={lightbox.replace('w=1200', 'w=2000')}
            alt="Full size view"
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}

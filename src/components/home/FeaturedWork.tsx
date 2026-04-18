import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionLabel } from '../ui/SectionLabel';
import { galleryImages } from '../../data/content';
import type { Page } from '../../types';

interface FeaturedWorkProps {
  onNavigate: (page: Page) => void;
}

const featured = galleryImages.slice(0, 6);

export function FeaturedWork({ onNavigate }: FeaturedWorkProps) {
  return (
    <section id="featured" className="py-24 px-6 lg:px-10 bg-cream-50 dark:bg-stone-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionLabel>Our Work</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 className="heading-display text-4xl md:text-5xl lg:text-6xl text-stone-900 dark:text-stone-50 mt-5 mb-6">
              Stories Told in Every Frame
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="text-stone-500 dark:text-stone-400 font-light text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              A glimpse into the moments we've had the privilege of preserving.
              Each image a chapter. Each collection an heirloom.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {featured.map((img, i) => (
            <ScrollReveal
              key={img.id}
              delay={((i % 3) * 100) as 0 | 100 | 200}
              className={i === 0 || i === 3 ? 'col-span-2 md:col-span-1' : ''}
            >
              <div className="group relative overflow-hidden bg-stone-100 dark:bg-stone-900 cursor-pointer"
                style={{ aspectRatio: i === 0 ? '12/16' : i % 3 === 0 ? '3/4' : '3/4' }}
                onClick={() => {
                  onNavigate('portfolio');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/40 transition-all duration-500 flex items-end p-5">
                  <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                    <p className="text-stone-200 text-xs tracking-[0.15em] uppercase font-medium">
                      {img.couple}
                    </p>
                    <p className="text-stone-400 text-xs font-light mt-0.5">{img.location}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="text-center mt-14">
          <ScrollReveal>
            <button
              onClick={() => {
                onNavigate('portfolio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase font-medium text-stone-900 dark:text-stone-100 border-b border-stone-900 dark:border-stone-100 pb-px hover:text-gold-600 hover:border-gold-600 dark:hover:text-gold-400 dark:hover:border-gold-400 transition-colors duration-200"
            >
              View Full Portfolio
              <span className="text-base leading-none">&#8594;</span>
            </button>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionLabel } from '../ui/SectionLabel';
import { testimonials } from '../../data/content';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = testimonials[activeIndex];

  const prev = () => setActiveIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <section className="py-20 px-6 lg:px-10 bg-cream-50 dark:bg-stone-950 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionLabel>Kind Words</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 className="heading-display text-4xl md:text-5xl lg:text-6xl text-stone-900 dark:text-stone-50 mt-5">
              What Our Couples Say
            </h2>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="left" className="hidden lg:block">
            <div className="relative aspect-portrait max-w-sm mx-auto overflow-hidden">
              <img
                src={active.image}
                alt={active.name}
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 to-transparent" />
            </div>
          </ScrollReveal>

          <div>
            <ScrollReveal direction="right">
              <div className="relative">
                <span className="font-serif text-[8rem] leading-none text-gold-200 dark:text-gold-900/60 absolute -top-8 -left-4 select-none">
                  "
                </span>
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: active.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-gold-500 fill-gold-500" />
                  ))}
                </div>
                <blockquote className="relative z-10 font-serif text-xl md:text-2xl font-light leading-relaxed text-stone-700 dark:text-stone-200 mb-8 italic">
                  {active.quote}
                </blockquote>
                <div>
                  <div className="font-medium text-stone-900 dark:text-stone-50 text-sm tracking-wide">
                    {active.name}
                  </div>
                  <div className="text-stone-400 text-xs mt-1 font-light">
                    {active.date} &middot; {active.location}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <div className="flex items-center gap-4 mt-10">
              <button
                onClick={prev}
                className="w-11 h-11 border border-stone-300 dark:border-stone-700 flex items-center justify-center text-stone-600 dark:text-stone-400 hover:bg-stone-900 hover:text-white hover:border-stone-900 dark:hover:bg-stone-100 dark:hover:text-stone-900 dark:hover:border-stone-100 transition-all duration-200"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} strokeWidth={1.5} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`transition-all duration-300 ${
                      i === activeIndex
                        ? 'w-6 h-1.5 bg-gold-600'
                        : 'w-1.5 h-1.5 rounded-full bg-stone-300 dark:bg-stone-700 hover:bg-stone-500'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-11 h-11 border border-stone-300 dark:border-stone-700 flex items-center justify-center text-stone-600 dark:text-stone-400 hover:bg-stone-900 hover:text-white hover:border-stone-900 dark:hover:bg-stone-100 dark:hover:text-stone-900 dark:hover:border-stone-100 transition-all duration-200"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

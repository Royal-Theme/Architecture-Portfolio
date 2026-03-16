import { ScrollReveal } from '../ui/ScrollReveal';
import { stats } from '../../data/content';

export function StatsSection() {
  return (
    <section className="py-24 bg-stone-900 dark:bg-stone-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-0 md:divide-x divide-stone-700">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={(i * 100) as 0 | 100 | 200 | 300}>
              <div className="text-center px-4 md:px-8">
                <div className="font-serif text-5xl lg:text-6xl font-light text-gold-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-stone-400 text-xs tracking-[0.2em] uppercase font-medium">
                  {stat.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

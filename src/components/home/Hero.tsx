import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import type { Page } from '../../types';

interface HeroProps {
  onNavigate: (page: Page) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=2000"
          alt="Wedding couple at golden hour"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-950/40 to-stone-950/80" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div
          className="overflow-hidden mb-4"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'none' : 'translateY(16px)',
            transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
          }}
        >
          <span className="inline-flex items-center gap-3 text-xs tracking-[0.3em] uppercase text-gold-300 font-sans font-light">
            <span className="w-8 h-px bg-gold-400" />
            Award-Winning Photography
            <span className="w-8 h-px bg-gold-400" />
          </span>
        </div>

        <div
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'none' : 'translateY(24px)',
            transition: 'opacity 0.9s ease 0.4s, transform 0.9s ease 0.4s',
          }}
        >
          <h1 className="heading-display text-5xl md:text-7xl lg:text-8xl text-stone-50 mb-6">
            Your Love Story,
            <br />
            <em className="italic font-extralight text-cream-300">Immortalized</em>
            <br />
            in Light
          </h1>
        </div>

        <div
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.8s ease 0.65s, transform 0.8s ease 0.65s',
          }}
        >
          <p className="text-stone-300 text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto mb-12 tracking-wide">
            From the quiet glances to the joyful tears — we capture every detail
            of your wedding day with artistry and soul, preserving memories that
            will move you for a lifetime.
          </p>
        </div>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.8s ease 0.85s, transform 0.8s ease 0.85s',
          }}
        >
          <button
            onClick={() => onNavigate('portfolio')}
            className="group relative overflow-hidden px-10 py-4 bg-cream-50 text-stone-900 text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 hover:bg-white"
          >
            <span className="relative z-10">View Our Work</span>
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className="px-10 py-4 border border-stone-300/50 text-stone-100 text-xs tracking-[0.2em] uppercase font-medium hover:bg-stone-50/10 transition-all duration-300"
          >
            Book a Consultation
          </button>
        </div>
      </div>

      <button
        onClick={() => {
          document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-stone-400 hover:text-stone-200 transition-colors duration-200"
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.8s ease 1.2s',
          animation: loaded ? 'bounce 2s ease-in-out 2s infinite' : 'none',
        }}
      >
        <span className="text-xs tracking-[0.2em] uppercase font-sans">Discover</span>
        <ArrowDown size={16} strokeWidth={1.5} />
      </button>
    </section>
  );
}

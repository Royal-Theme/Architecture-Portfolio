import { Instagram, Mail, Phone, MapPin, Camera } from 'lucide-react';
import type { Page } from '../../types';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (page: Page) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 text-stone-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <button
              onClick={() => handleNav('home')}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-9 h-9 bg-gold-600 flex items-center justify-center">
                <Camera size={15} className="text-white" strokeWidth={1.5} />
              </div>
              <span className="font-serif text-2xl font-light tracking-widest text-stone-50">
                Lumière
              </span>
            </button>
            <p className="text-stone-400 text-sm leading-relaxed max-w-xs font-light mb-8">
              We travel the world to document love stories with artistry,
              intention, and soul. Based in New York — available everywhere.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 border border-stone-700 flex items-center justify-center text-stone-400 hover:text-stone-50 hover:border-stone-400 transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram size={16} strokeWidth={1.5} />
              </a>
              <a
                href="mailto:hello@lumierestudios.com"
                className="w-10 h-10 border border-stone-700 flex items-center justify-center text-stone-400 hover:text-stone-50 hover:border-stone-400 transition-all duration-200"
                aria-label="Email"
              >
                <Mail size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-stone-50 text-xs tracking-[0.2em] uppercase font-medium mb-6">
              Navigate
            </h4>
            <ul className="space-y-3">
              {(['portfolio', 'about', 'services', 'contact'] as Page[]).map((page) => (
                <li key={page}>
                  <button
                    onClick={() => handleNav(page)}
                    className="text-stone-400 hover:text-stone-50 text-sm font-light capitalize transition-colors duration-200"
                  >
                    {page}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-stone-50 text-xs tracking-[0.2em] uppercase font-medium mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-stone-400 font-light">
                <Mail size={14} className="mt-0.5 shrink-0 text-gold-500" strokeWidth={1.5} />
                hello@lumierestudios.com
              </li>
              <li className="flex items-start gap-3 text-sm text-stone-400 font-light">
                <Phone size={14} className="mt-0.5 shrink-0 text-gold-500" strokeWidth={1.5} />
                +1 (212) 555 0190
              </li>
              <li className="flex items-start gap-3 text-sm text-stone-400 font-light">
                <MapPin size={14} className="mt-0.5 shrink-0 text-gold-500" strokeWidth={1.5} />
                New York, NY — Worldwide
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-stone-600 text-xs font-light tracking-wide">
            &copy; {new Date().getFullYear()} Lumière Studios. All rights reserved.
          </p>
          <p className="text-stone-600 text-xs font-light">
            Wedding Photography &middot; Engagements &middot; Elopements
          </p>
        </div>
      </div>
    </footer>
  );
}

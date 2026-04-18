import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Camera } from 'lucide-react';
import { navLinks } from '../../data/content';
import type { Page } from '../../types';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  isDark: boolean;
  toggleTheme: () => void;
}

export function Header({ currentPage, onNavigate, isDark, toggleTheme }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNav = (page: Page) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'bg-cream-50/95 dark:bg-stone-950/95 glass border-b border-stone-200/60 dark:border-stone-800/60 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 bg-gold-600 dark:bg-gold-500 flex items-center justify-center">
              <Camera size={14} className="text-white" strokeWidth={1.5} />
            </div>
            <span
              className={`font-serif text-xl font-light tracking-widest ${
                scrolled
                  ? 'text-stone-900 dark:text-stone-50'
                  : 'text-gold-600 dark:text-white'
              }`}
            >
              Lumière
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => handleNav(link.page)}
                className={`relative text-xs tracking-[0.2em] uppercase font-sans font-medium pb-0.5 ${
                  currentPage === link.page
                    ? 'text-gold-600 dark:text-gold-400'
                    : scrolled
                    ? 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                    : 'text-gold-600 dark:text-white'
                }`}
              >
                {link.label}
                {currentPage === link.page && (
                  <span className="absolute -bottom-px left-0 right-0 h-px bg-gold-600 dark:bg-gold-400" />
                )}
              </button>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`w-9 h-9 flex items-center justify-center transition-colors ${
                scrolled
                  ? 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                  : 'text-gold-600 dark:text-white'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
            </button>

            {/* Book Now */}
            <button
              onClick={() => handleNav('contact')}
              className={`hidden md:inline-flex items-center text-xs tracking-[0.2em] uppercase font-medium px-6 py-2.5 border transition-all duration-300 ${
                scrolled
                  ? 'border-stone-900 dark:border-stone-300 text-stone-900 dark:text-stone-100 hover:bg-stone-900 hover:text-cream-50 dark:hover:bg-stone-100 dark:hover:text-stone-900'
                  : 'border-gold-600 dark:border-white text-gold-600 dark:text-white'
              }`}
            >
              Book Now
            </button>

            {/* Mobile Menu Button */}
            <button
              className={`md:hidden w-9 h-9 flex items-center justify-center ${
                scrolled
                  ? 'text-stone-700 dark:text-stone-300'
                  : 'text-gold-600 dark:text-white'
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-stone-200 dark:border-stone-800 bg-cream-50 dark:bg-stone-950 px-6 py-8 flex flex-col gap-6">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => handleNav(link.page)}
              className={`text-left text-sm tracking-[0.2em] uppercase font-medium ${
                currentPage === link.page
                  ? 'text-gold-600 dark:text-gold-400'
                  : 'text-stone-700 dark:text-stone-300'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav('contact')}
            className="mt-2 text-xs tracking-[0.2em] uppercase font-medium px-6 py-3 border-2 border-stone-900 dark:border-stone-300 text-stone-900 dark:text-stone-100 hover:bg-stone-900 hover:text-cream-50 transition-all duration-300 text-center"
          >
            Book Now
          </button>
        </div>
      )}
    </header>
  );
}
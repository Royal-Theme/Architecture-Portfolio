export type Page = 'home' | 'portfolio' | 'about' | 'services' | 'contact';

export interface NavLink {
  label: string;
  page: Page;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: PortfolioCategory;
  location?: string;
  couple?: string;
}

export type PortfolioCategory = 'all' | 'weddings' | 'engagements' | 'elopements' | 'details';

export interface Testimonial {
  id: string;
  name: string;
  date: string;
  location: string;
  quote: string;
  image: string;
  rating: number;
}

export interface ServicePackage {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  tagline: string;
  hours: number;
  includes: string[];
  featured?: boolean;
}

export interface Stat {
  value: string;
  label: string;
}

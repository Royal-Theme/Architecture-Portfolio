import { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Send, CheckCircle } from 'lucide-react';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { SectionLabel } from '../components/ui/SectionLabel';

const weddingStyles = [
  'Classic & Elegant',
  'Bohemian & Relaxed',
  'Romantic & Intimate',
  'Modern & Editorial',
  'Garden & Outdoor',
  'Destination',
  'Other',
];

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    partnerName: '',
    email: '',
    phone: '',
    weddingDate: '',
    venue: '',
    guestCount: '',
    style: '',
    budget: '',
    message: '',
    hearAboutUs: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
const [loading, setLoading] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  setLoading(true);

  setTimeout(() => {
    setLoading(false);
    setSubmitted(true);
  }, 1500); 
};

const inputBase =
  'w-full bg-transparent border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 px-4 py-3.5 text-sm font-light placeholder-stone-400 dark:placeholder-stone-400 focus:outline-none focus:border-gold-500 dark:focus:border-gold-500 transition-colors duration-200';
  const selectFix =
  'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100';
  return (
    <main className="min-h-screen pt-20">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=2000"
            alt="Outdoor wedding ceremony"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-stone-950/70" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <ScrollReveal>
            <SectionLabel>Get in Touch</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className="heading-display text-5xl md:text-7xl text-stone-50 mt-6 mb-8">
              Let's Plan Something Beautiful
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="text-stone-300 font-light text-lg leading-relaxed max-w-2xl mx-auto">
              Tell us about your wedding and we'll get back to you within 24 hours
              to discuss availability and how we can collaborate.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-28 px-6 lg:px-10 bg-cream-50 dark:bg-stone-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div>
              <ScrollReveal direction="left">
                <h2 className="heading-display text-3xl text-stone-900 dark:text-stone-50 mb-8">
                  How to Reach Us
                </h2>
              </ScrollReveal>
              <div className="space-y-6 mb-12">
                {[
                  { icon: Mail, label: 'Email', value: 'hello@lumierestudios.com' },
                  { icon: Phone, label: 'Phone', value: '+1 (212) 555 0190' },
                  { icon: MapPin, label: 'Based In', value: 'New York, NY — Available Worldwide' },
                  { icon: Instagram, label: 'Instagram', value: '@lumierestudios' },
                ].map(({ icon: Icon, label, value }, i) => (
                  <ScrollReveal key={label} direction="left" delay={(i * 100) as 0 | 100 | 200 | 300}>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-gold-100 dark:bg-gold-900/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={16} className="text-gold-600 dark:text-gold-400" strokeWidth={1.5} />
                      </div>
                      <div>
                        <div className="text-xs tracking-[0.15em] uppercase text-stone-400 font-medium mb-0.5">
                          {label}
                        </div>
                        <div className="text-stone-700 dark:text-stone-300 text-sm font-light">
                          {value}
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal direction="left" delay={400}>
                <div className="p-6 bg-cream-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                  <h3 className="font-serif text-lg font-light text-stone-900 dark:text-stone-50 mb-2">
                    Response Time
                  </h3>
                  <p className="text-stone-500 dark:text-stone-400 text-sm font-light leading-relaxed">
                    We respond to all inquiries within 24 hours, Monday through Friday.
                    For urgent requests, please call directly.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-2">
             {loading ? (
  <div className="flex flex-col items-center justify-center py-20 text-center">
    <div className="w-10 h-10 border-2 border-gold-500 border-t-transparent rounded-full animate-spin mb-4"></div>
    <p className="text-stone-500 dark:text-stone-400 text-sm tracking-wide">
      Sending your inquiry...
    </p>
  </div>
) : submitted ? (
  <ScrollReveal>
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-16 h-16 bg-gold-100 dark:bg-gold-900/20 flex items-center justify-center mb-6">
        <CheckCircle size={28} className="text-gold-600 dark:text-gold-400" strokeWidth={1.5} />
      </div>
      <h3 className="heading-display text-3xl text-stone-900 dark:text-stone-50 mb-4">
        Thank You, {form.name ? form.name.split(' ')[0] : 'Guest'}
      </h3>
      <p className="text-stone-500 dark:text-stone-400 font-light text-base max-w-md leading-relaxed">
        We're so excited to hear about your wedding! We'll be in touch within 24 hours.
      </p>
    </div>
  </ScrollReveal>
): (
                <ScrollReveal direction="right">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase text-stone-500 dark:text-stone-400 font-medium mb-2">
                          Your Name *
                        </label>
                        <input
                          required
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className={inputBase}
                        />
                      </div>
                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase text-stone-500 dark:text-stone-400 font-medium mb-2">
                          Partner's Name *
                        </label>
                        <input
                          required
                          name="partnerName"
                          value={form.partnerName}
                          onChange={handleChange}
                          placeholder="Partner's full name"
                          className={inputBase}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase text-stone-500 dark:text-stone-400 font-medium mb-2">
                          Email Address *
                        </label>
                        <input
                          required
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className={inputBase}
                        />
                      </div>
                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase text-stone-500 dark:text-stone-400 font-medium mb-2">
                          Phone Number
                        </label>
                        <input
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 000 0000"
                          className={inputBase}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase text-stone-500 dark:text-stone-400 font-medium mb-2">
                          Wedding Date *
                        </label>
                        <input
                          required
                          type="date"
                          name="weddingDate"
                          value={form.weddingDate}
                          onChange={handleChange}
                          className={inputBase}
                        />
                      </div>
                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase text-stone-500 dark:text-stone-400 font-medium mb-2">
                          Guest Count
                        </label>
                        <select
                          name="guestCount"
                          value={form.guestCount}
                          onChange={handleChange}
                          className={`${inputBase} ${selectFix} cursor-pointer`}
                        >
                          <option value="">Select guest count</option>
                          <option>Under 50</option>
                          <option>50 – 100</option>
                          <option>100 – 150</option>
                          <option>150 – 200</option>
                          <option>200+</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs tracking-[0.15em] uppercase text-stone-500 dark:text-stone-400 font-medium mb-2">
                        Venue / Location *
                      </label>
                      <input
                        required
                        name="venue"
                        value={form.venue}
                        onChange={handleChange}
                        placeholder="Venue name, city, country"
                        className={inputBase}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase text-stone-500 dark:text-stone-400 font-medium mb-2">
                          Wedding Style
                        </label>
                        <select
                          name="style"
                          value={form.style}
                          onChange={handleChange}
                          className={`${inputBase} ${selectFix} cursor-pointer`}
                        >
                          <option value="">Select a style</option>
                          {weddingStyles.map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs tracking-[0.15em] uppercase text-stone-500 dark:text-stone-400 font-medium mb-2">
                          Budget Range
                        </label>
                        <select
                          name="budget"
                          value={form.budget}
                          onChange={handleChange}
                          className={`${inputBase} ${selectFix} cursor-pointer`}
                        >
                          <option value="">Select a range</option>
                          <option>Under $3,000</option>
                          <option>$3,000 – $5,000</option>
                          <option>$5,000 – $8,000</option>
                          <option>$8,000+</option>
                          <option>Flexible</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs tracking-[0.15em] uppercase text-stone-500 dark:text-stone-400 font-medium mb-2">
                        Tell Us About Your Day *
                      </label>
                      <textarea
                        required
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Share your vision, what's important to you, and anything that makes your story unique..."
                        className={`${inputBase} resize-none`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs tracking-[0.15em] uppercase text-stone-500 dark:text-stone-400 font-medium mb-2">
                        How Did You Hear About Us?
                      </label>
                      <select
                        name="hearAboutUs"
                        value={form.hearAboutUs}
                        onChange={handleChange}
                        className={`${inputBase} ${selectFix} cursor-pointer`}
                      >
                        <option value="">Select an option</option>
                        <option>Instagram</option>
                        <option>Google Search</option>
                        <option>Wedding Blog</option>
                        <option>Referral from Friend</option>
                        <option>Venue Recommendation</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-12 py-4 bg-stone-900 dark:bg-stone-100 text-cream-50 dark:text-stone-900 text-xs tracking-[0.2em] uppercase font-medium hover:bg-gold-600 dark:hover:bg-gold-500 dark:hover:text-white transition-all duration-300"
                    >
                      Send Inquiry
                      <Send size={14} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform duration-200" />
                    </button>
                  </form>
                </ScrollReveal>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-10 bg-cream-100 dark:bg-stone-900">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h2 className="heading-display text-3xl md:text-4xl text-stone-900 dark:text-stone-50 text-center mb-12">
              Frequently Asked Questions
            </h2>
          </ScrollReveal>
          <div className="space-y-0">
            {[
              {
                q: 'How far in advance should we book?',
                a: 'We recommend booking 12–18 months in advance for peak season dates (May–October). That said, we occasionally have last-minute openings — always worth reaching out.',
              },
              {
                q: 'Do you travel for destination weddings?',
                a: 'Absolutely. We\'ve photographed weddings in over 28 countries. Travel fees apply and vary by destination — we\'ll include a transparent quote in your proposal.',
              },
              {
                q: 'How long until we receive our photos?',
                a: 'Standard delivery is 6–8 weeks after your wedding. Luxury package clients receive a preview gallery within one week and the full gallery within two weeks.',
              },
              {
                q: 'Can we request specific shots or poses?',
                a: 'Of course. We encourage you to share inspiration images and any must-have moments. We\'ll weave your preferences into our approach while remaining free to capture spontaneous magic.',
              },
              {
                q: 'What happens if you\'re ill on our wedding day?',
                a: 'We maintain a network of equally qualified second shooters. In the extremely rare event of an emergency, you will always have an experienced Lumière photographer at your wedding.',
              },
            ].map((faq, i) => (
              <ScrollReveal key={faq.q} delay={((i % 3) * 100) as 0 | 100 | 200}>
                <div className="border-b border-stone-200 dark:border-stone-800 py-8">
                  <h3 className="font-serif text-xl font-light text-stone-900 dark:text-stone-50 mb-3">
                    {faq.q}
                  </h3>
                  <p className="text-stone-500 dark:text-stone-400 font-light leading-relaxed text-sm">
                    {faq.a}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

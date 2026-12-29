import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  BarChart3,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Footer({ onBookClick }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-brand-charcoal text-white">
      <div className="pointer-events-none absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-brand-emerald via-brand-gold to-brand-burgundy" />

      <div className="mx-auto max-w-7xl px-4 pt-14 pb-10 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Contact */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-emerald text-brand-gold">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div className="leading-tight">
                <span className="block text-xl font-extrabold text-white">
                  {siteData.brand.name}
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.18em] text-brand-gold">
                  {siteData.brand.tagline}
                </span>
              </div>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Empowering ambitious organizations with clear strategy,
              operational excellence, and measurable long-term growth.
            </p>

            <div className="mt-5 space-y-2.5 text-sm text-white/80">
              <a
                href={`tel:${siteData.brand.phone}`}
                className="flex items-center gap-2.5 transition-colors hover:text-brand-gold"
              >
                <Phone className="h-4 w-4 text-brand-gold" />
                {siteData.brand.phone}
              </a>
              <a
                href={`mailto:${siteData.brand.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-brand-gold"
              >
                <Mail className="h-4 w-4 text-brand-gold" />
                {siteData.brand.email}
              </a>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-brand-gold" />
                {siteData.brand.location}
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold tracking-wider text-brand-gold uppercase">
              Company
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {siteData.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold tracking-wider text-brand-gold uppercase">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {siteData.services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter + CTA */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold tracking-wider text-brand-gold uppercase">
              Insights Newsletter
            </h4>
            <p className="mt-4 text-sm text-white/70">
              Get monthly business growth playbooks straight to your inbox.
            </p>

            {subscribed ? (
              <p className="mt-4 rounded-xl border border-brand-emerald bg-brand-emerald/20 px-4 py-2.5 text-xs font-medium text-brand-gold">
                Thanks for subscribing!
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-sm text-white placeholder-white/45 outline-none transition-colors focus:border-brand-gold"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex shrink-0 items-center justify-center rounded-lg bg-brand-gold px-3.5 text-brand-charcoal transition-colors hover:bg-[#e3b754]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}

            <button
              type="button"
              onClick={onBookClick}
              className="mt-5 w-full rounded-lg border border-brand-burgundy bg-brand-burgundy/90 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-burgundy"
            >
              Book a Consultation
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteData.brand.name}. All rights
            reserved.
          </p>

          <div className="flex items-center gap-5">
            <a href="#contact" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#contact" className="hover:text-white">
              Terms of Service
            </a>

            {/* Custom Social Icons */}
            <div className="flex items-center gap-2.5 pl-1">
              <a
                href="#contact"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-brand-gold hover:text-brand-gold"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="X"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-brand-gold hover:text-brand-gold"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>

            <motion.button
              type="button"
              onClick={scrollTop}
              aria-label="Back to top"
              whileHover={{ scale: 1.12, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-emerald bg-brand-emerald/20 text-brand-gold transition-colors hover:bg-brand-emerald hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
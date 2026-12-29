import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Menu, X } from 'lucide-react';
import { siteData } from '../data/siteData';
import { MagneticButton, ScrollProgress } from './MotionHelpers';

export default function Navbar({ onBookClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <ScrollProgress />
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-brand-charcoal/10 bg-brand-cream/95 shadow-sm backdrop-blur-md'
            : 'bg-brand-cream/85 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4">
          <motion.a
            href="#home"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-emerald text-brand-gold shadow-sm">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <span className="block text-xl font-extrabold tracking-tight text-brand-emerald">
                {siteData.brand.name}
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.18em] text-brand-charcoal/70">
                {siteData.brand.tagline}
              </span>
            </div>
          </motion.a>

          <nav className="hidden items-center gap-8 md:flex">
            {siteData.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link-underline text-sm font-medium text-brand-charcoal/85 transition-colors hover:text-brand-emerald"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <MagneticButton
              onClick={onBookClick}
              className="inline-flex items-center gap-2 rounded-full bg-brand-burgundy px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#560d27]"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-lg p-2 text-brand-charcoal md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-brand-charcoal/10 bg-brand-cream px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {siteData.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-1.5 text-sm font-medium text-brand-charcoal"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookClick();
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand-burgundy px-5 py-2.5 text-sm font-semibold text-white"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Testimonials() {
  const items = siteData.testimonials || [];
  const [index, setIndex] = useState(0);

  if (!items.length) return null;

  const current = items[index];
  const prev = () => setIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === items.length - 1 ? 0 : i + 1));

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-brand-emerald py-8 text-white sm:py-9 lg:py-10"
    >
      <div
        style={{ backgroundImage: `url('${current.bgImage}')` }}
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-15"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-3">
            <p className="text-[11px] font-bold tracking-[0.22em] text-brand-gold">
              CLIENT INSIGHTS
            </p>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Trusted by Leaders
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative mt-4 min-h-[130px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.author}
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -28 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="rounded-2xl border border-white/15 bg-brand-charcoal/45 p-5 backdrop-blur-md sm:px-7 sm:py-5"
            >
              <div className="flex items-center justify-between gap-4">
                <Quote className="h-6 w-6 text-brand-gold/80" />
                <div className="flex items-center gap-1 text-brand-gold">
                  {Array.from({ length: current.rating || 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed font-medium text-white/95 sm:text-base">
                “{current.quote}”
              </p>

              <div className="mt-4 flex items-center gap-3">
                <img
                  src={current.avatar}
                  alt={current.author}
                  className="h-9 w-9 rounded-full border-2 border-brand-gold object-cover"
                />
                <div>
                  <p className="text-sm font-bold text-white">
                    {current.author}
                  </p>
                  <p className="text-xs text-white/75">
                    {current.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-3 flex justify-center gap-2">
          {items.map((item, idx) => (
            <button
              key={item.author}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Show testimonial ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === index ? 'w-6 bg-brand-gold' : 'w-2 bg-white/35'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
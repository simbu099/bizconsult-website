import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MagneticButton } from './MotionHelpers';

export default function CtaSection({ onBookClick }) {
  return (
    <section id="contact" className="bg-brand-cream py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-3xl bg-brand-burgundy px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-brand-gold/15 blur-2xl" />
          <p className="text-xs font-bold tracking-[0.22em] text-brand-gold">
            START A CONVERSATION
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold sm:text-4xl">
            Ready to Transform Your Business?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 sm:text-base">
            Schedule a discovery call with our senior consultants and map out
            your next growth phase.
          </p>
          <div className="mt-8 flex justify-center">
            <MagneticButton
              onClick={onBookClick}
              className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-7 py-3.5 text-sm font-bold text-brand-charcoal shadow-md transition-colors hover:bg-[#e3b754]"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
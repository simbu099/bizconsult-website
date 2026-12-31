import { motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Lightbulb,
  Megaphone,
  Settings,
  Users,
} from 'lucide-react';
import { siteData } from '../data/siteData';
import { TiltCard } from './MotionHelpers';

const serviceIcons = {
  Compass,
  Settings,
  Users,
  Megaphone,
  Lightbulb,
};

export default function Services({ onSelectService }) {
  return (
    <section
      id="services"
      className="bg-brand-cream pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold tracking-[0.22em] text-brand-burgundy"
          >
            OUR SERVICES
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-2 text-3xl font-extrabold text-brand-charcoal sm:text-4xl"
          >
            Tailored Business Solutions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-3 text-sm text-brand-charcoal/75 sm:text-base"
          >
            Strategic advisory built to scale operations, teams, and revenue.
          </motion.p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteData.services.map((service, idx) => {
            const Icon = serviceIcons[service.icon] || Compass;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
              >
                <TiltCard className="rounded-2xl border border-brand-charcoal/10 bg-white p-6 shadow-sm transition-shadow duration-300 hover:border-brand-gold/50 hover:shadow-xl">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-emerald/10 text-brand-emerald">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-brand-charcoal">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/70">
                    Practical roadmaps, measurable KPIs, and hands-on execution
                    aligned with your leadership goals.
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectService?.(service)}
                    className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-burgundy transition-colors hover:text-brand-emerald"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </button>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
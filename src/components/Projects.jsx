import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import { TiltCard } from './MotionHelpers';

export default function Projects({ onSelectProject }) {
  return (
    <section id="projects" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5 }}
              className="text-xs font-bold tracking-[0.22em] text-brand-emerald"
            >
              CASE STUDIES
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="mt-2 text-3xl font-extrabold text-brand-charcoal sm:text-4xl"
            >
              Featured Projects
            </motion.h2>
          </div>
          <p className="max-w-md text-sm text-brand-charcoal/70">
            Selected engagements across manufacturing, retail expansion, and
            supply chain resilience.
          </p>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {siteData.projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <TiltCard className="group rounded-2xl border border-brand-charcoal/10 bg-brand-cream shadow-md">
                <button
                  type="button"
                  onClick={() => onSelectProject?.(project)}
                  className="block h-full w-full text-left"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-brand-emerald/10">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-charcoal/55 via-transparent to-transparent" />
                    <span className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-charcoal shadow-sm transition-colors group-hover:bg-brand-gold group-hover:text-brand-charcoal">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="p-5">
                    <span className="text-[11px] font-bold tracking-[0.16em] text-brand-burgundy uppercase">
                      Case Study 0{idx + 1}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold text-brand-charcoal">
                      {project.title}
                    </h3>
                  </div>
                </button>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
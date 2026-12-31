import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Layers, Leaf, Target } from 'lucide-react';
import { siteData } from '../data/siteData';
import { MagneticButton } from './MotionHelpers';

const benefitIcons = {
  Target,
  Leaf,
  Layers,
};

const base = import.meta.env.BASE_URL;

export default function About({ onLearnMore }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="overflow-hidden bg-brand-cream pt-16 pb-8 sm:pt-20 sm:pb-10 lg:pt-24 lg:pb-12"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <motion.div
          style={{ y: imageY }}
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="relative lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-[28px] border-4 border-white bg-brand-cream shadow-xl">
            <img
              src={`${base}images/about-meeting.png`}
              alt="BizConsult strategy team presentation"
              className="block h-[320px] w-full object-cover sm:h-[420px]"
            />
            <div className="pointer-events-none absolute -top-6 -left-6 h-24 w-24 rounded-br-[36px] bg-brand-burgundy/90" />
          </div>
        </motion.div>

        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold tracking-[0.2em] text-brand-burgundy"
          >
            ABOUT US
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-2 text-3xl font-extrabold leading-tight text-brand-charcoal sm:text-4xl"
          >
            Your Growth Partner in{' '}
            <span className="text-brand-emerald">Business Success</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base leading-relaxed text-brand-charcoal/80"
          >
            A results-driven consulting firm dedicated to empowering businesses
            with strategic, practical and sustainable solutions.
          </motion.p>

          <div className="mt-7 space-y-4">
            {siteData.aboutBenefits.map((benefit, idx) => {
              const Icon = benefitIcons[benefit.icon] || Target;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, delay: 0.25 + idx * 0.12 }}
                  className="flex items-center gap-4 rounded-xl border border-brand-charcoal/10 bg-white px-4 py-3.5 shadow-sm"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-burgundy/10 text-brand-burgundy">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-semibold text-brand-charcoal sm:text-base">
                    {benefit.title}
                  </span>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-8">
            <MagneticButton
              onClick={onLearnMore}
              className="group inline-flex items-center gap-2 rounded-lg bg-brand-burgundy px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#560d27]"
            >
              <span>Learn More</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
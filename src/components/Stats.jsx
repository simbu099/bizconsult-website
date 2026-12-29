import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { BarChart3, Handshake, Trophy, Users } from 'lucide-react';
import { siteData } from '../data/siteData';

const statIcons = {
  Users,
  BarChart3,
  Handshake,
  Trophy,
};

function Counter({ target, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frameId;
    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="border-y border-brand-gold/25 bg-brand-emerald py-10 text-white sm:py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4">
        {siteData.stats.map((item, idx) => {
          const Icon = statIcons[item.icon] || Users;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gold/15 text-brand-gold">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  <Counter target={item.number} suffix={item.suffix} />
                </p>
                <p className="text-xs font-medium text-white/80 sm:text-sm">
                  {item.label}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { MagneticButton } from './MotionHelpers';

const chartBars = [28, 42, 58, 76, 96];
const base = import.meta.env.BASE_URL;

export default function Hero({ onWatchStory }) {
  const sectionRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const consultantY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const curveScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const handleMouseMove = (e) => {
    if (window.matchMedia('(hover: none)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 12, y: -ny * 8 });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative overflow-hidden bg-brand-cream"
    >
      {/* Parallax blur-to-clear corporate office backdrop */}
      <motion.div
        style={{
          y: bgY,
          backgroundImage: `url('${base}images/hero-office-bg.png')`,
        }}
        initial={{ opacity: 0, filter: 'blur(14px)', scale: 1.06 }}
        animate={{ opacity: 0.22, filter: 'blur(2px)', scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pt-10 pb-14 sm:px-6 lg:grid-cols-12 lg:py-16">
        <div className="z-10 lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold tracking-[0.22em] text-brand-emerald"
          >
            STRATEGY • GROWTH • TRANSFORMATION
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-brand-charcoal sm:text-5xl lg:text-[56px]"
          >
            Expert Consulting for Sustainable{' '}
            <motion.span
              initial={{ color: '#14221F' }}
              animate={{ color: '#6D1232' }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="inline-block"
            >
              Business Growth
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-brand-charcoal/80 sm:text-lg"
          >
            We help businesses build strong strategies, improve performance and
            achieve long-term success.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => {
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-burgundy px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#560d27]"
            >
              <span>Our Services</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={onWatchStory}
              className="inline-flex items-center gap-2.5 rounded-lg border border-brand-charcoal/25 bg-white/90 px-5 py-3.5 text-sm font-semibold text-brand-charcoal transition-colors hover:border-brand-emerald hover:text-brand-emerald"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-burgundy/10 text-brand-burgundy">
                <Play className="h-3.5 w-3.5 fill-current" />
              </span>
              <span>Watch Our Story</span>
            </button>
          </motion.div>
        </div>

        {/* Right 3D parallax visual */}
        <motion.div
          style={{ y: consultantY }}
          className="relative flex min-h-[360px] items-end justify-center lg:col-span-6 lg:min-h-[500px]"
        >
          <motion.svg
            style={{ scale: curveScale }}
            viewBox="0 0 600 520"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <motion.path
              d="M 155 510 C 175 290, 310 120, 560 25"
              stroke="#D5A640"
              strokeWidth="18"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 0.85 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />

            {chartBars.map((height, idx) => (
              <motion.rect
                key={height}
                x={395 + idx * 34}
                y={490 - height * 2.2}
                width="20"
                rx="4"
                fill="#064B3B"
                fillOpacity={0.18 + idx * 0.12}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.65, delay: 0.4 + idx * 0.1 }}
                style={{ transformOrigin: 'bottom' }}
              />
            ))}

            <motion.path
              d="M 385 375 L 555 215 M 555 215 L 520 215 M 555 215 L 555 250"
              stroke="#064B3B"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.7 }}
              transition={{ duration: 1.1, delay: 0.85 }}
            />
          </motion.svg>

          <motion.img
            src={`${base}images/hero-consultant.png`}
            alt="BizConsult lead business consultant"
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              rotateY: tilt.x,
              rotateX: tilt.y,
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.2 },
              scale: { duration: 0.8, delay: 0.2 },
              rotateX: { type: 'spring', stiffness: 120, damping: 18 },
              rotateY: { type: 'spring', stiffness: 120, damping: 18 },
            }}
            style={{ transformPerspective: 900 }}
            className="relative z-10 max-h-[380px] w-auto object-contain drop-shadow-[0_20px_35px_rgba(20,34,31,0.18)] sm:max-h-[470px]"
          />
        </motion.div>
      </div>
    </section>
  );
}
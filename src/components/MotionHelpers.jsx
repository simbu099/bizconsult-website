import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 right-0 left-0 z-[60] h-[3px] bg-gradient-to-r from-brand-emerald via-brand-gold to-brand-burgundy"
    />
  );
}

export function TiltCard({ children, className = '' }) {
  const ref = useRef(null);
  const [style, setStyle] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });

  const handleMove = (e) => {
    if (window.matchMedia('(hover: none)').matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setStyle({
      rotateX: (0.5 - py) * 10,
      rotateY: (px - 0.5) * 12,
      glareX: px * 100,
      glareY: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setStyle({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        animate={{
          rotateX: style.rotateX,
          rotateY: style.rotateY,
        }}
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`relative h-full overflow-hidden ${className}`}
      >
        {children}
        {/* Subtle gold specular glare on desktop hover */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: style.active ? 0.22 : 0,
            background: `radial-gradient(circle at ${style.glareX}% ${style.glareY}%, rgba(213,166,64,0.85), transparent 60%)`,
          }}
        />
      </motion.div>
    </div>
  );
}

export function MagneticButton({ children, className = '', onClick, type = 'button' }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    if (window.matchMedia('(hover: none)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    setPos({ x, y });
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}
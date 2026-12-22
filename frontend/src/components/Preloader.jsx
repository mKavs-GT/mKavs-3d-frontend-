import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Three-stage cinematic wolf zoom preloader:
// 'enter' (fade & settle in) -> 'zoom' (zoom through wolf & fade curtain) -> 'done' (unmount)
export function Preloader() {
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return 'done';
    return 'enter';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer =
      phase === 'enter'
        ? window.setTimeout(() => setPhase('zoom'), 1400)
        : window.setTimeout(() => setPhase('done'), 1400);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [phase]);

  if (phase === 'done') return null;

  const isZooming = phase === 'zoom';

  return (
    <motion.div
      role="status"
      aria-label="Loading mKavs Global Tech"
      onClick={() => setPhase('zoom')}
      initial={{ opacity: 1 }}
      animate={{ opacity: isZooming ? 0 : 1 }}
      transition={{
        duration: isZooming ? 1.15 : 0.25,
        delay: isZooming ? 0.2 : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-white select-none ${
        isZooming ? 'pointer-events-none' : 'cursor-pointer'
      }`}
    >
      {/* Pure seamless white canvas so the red wolf blends with zero visible edge or circle */}
      {/* Wolf Emblem — slow cinematic zoom through the mark */}
      <motion.div
        initial={{ opacity: 0, scale: 0.86 }}
        animate={{
          opacity: isZooming ? [1, 1, 0] : 1,
          scale: isZooming ? 18 : 1.04,
        }}
        transition={
          isZooming
            ? {
                duration: 1.35,
                ease: [0.66, 0, 0.24, 1],
                opacity: { duration: 1.28, times: [0, 0.56, 1] },
              }
            : { duration: 0.95, ease: [0.22, 1, 0.36, 1] }
        }
        style={{ transformOrigin: '50% 58%' }}
        className="relative z-10 flex items-center justify-center"
      >
        <img
          src="/images/brand/preloader-wolf.png"
          alt="mKavs emblem"
          draggable="false"
          className="h-[260px] w-[260px] object-contain mix-blend-multiply sm:h-[340px] sm:w-[340px]"
        />
      </motion.div>

      {/* Subtle hairline progress bar & tagline */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{
          opacity: isZooming ? 0 : 1,
          y: isZooming ? 16 : 0,
        }}
        transition={{ duration: isZooming ? 0.22 : 0.4, delay: isZooming ? 0 : 0.18 }}
        className="relative z-10 mt-6 flex w-[210px] flex-col items-center gap-3 sm:w-[260px]"
      >
        <div className="h-[2px] w-full overflow-hidden bg-[#11122E]/12">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            className="h-full origin-left bg-[#D90D29]"
          />
        </div>
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#11122E]">
          From Vision To Visibility
        </span>
      </motion.div>
    </motion.div>
  );
}

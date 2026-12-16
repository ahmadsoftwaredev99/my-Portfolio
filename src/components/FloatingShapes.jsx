import { motion, useScroll, useTransform } from 'framer-motion';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export default function FloatingShapes() {
  const prefersReduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll();

  const ySlow = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const yMedium = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const rotateSlow = useTransform(scrollYProgress, [0, 1], [0, 45]);

  if (prefersReduced) {
    return (
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="ambient-crimson-glow absolute -top-28 -right-28 h-[420px] w-[420px] rounded-full blur-2xl" />
        <div className="ambient-crimson-glow absolute top-[42%] -left-24 h-80 w-80 rounded-full blur-2xl" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        style={{ y: ySlow }}
        className="ambient-crimson-glow absolute -top-28 -right-24 h-[460px] w-[460px] rounded-full blur-2xl"
      />
      <motion.div
        style={{ y: yMedium }}
        className="ambient-crimson-glow absolute top-[38%] -left-32 h-[380px] w-[380px] rounded-full blur-2xl"
      />
      <motion.div
        style={{ y: ySlow, rotate: rotateSlow }}
        className="hidden md:block absolute top-[24%] right-[8%] h-14 w-14 rounded-2xl border border-white/[0.08] bg-[#141820]/60 backdrop-blur-sm"
      />
      <motion.div
        style={{ y: yMedium }}
        className="hidden md:block absolute bottom-[18%] right-[12%] h-6 w-6 rounded-full bg-[#EB3B4E]/25"
      />
    </div>
  );
}

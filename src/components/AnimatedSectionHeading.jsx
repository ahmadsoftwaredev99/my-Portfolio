import { motion } from 'framer-motion';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export default function AnimatedSectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  id,
}) {
  const prefersReduced = useReducedMotionSafe();
  const isCentered = align === 'center';

  return (
    <div className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <motion.span
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 rounded-full border border-[#EB3B4E]/30 bg-[#EB3B4E]/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-[#F25C54]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#EB3B4E]" aria-hidden="true" />
          {eyebrow}
        </motion.span>
      )}

      <motion.h2
        id={id}
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.06, ease: 'easeOut' }}
        className="mt-4 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl"
      >
        {title}
      </motion.h2>

      {/* Animated gradient underline */}
      <motion.div
        aria-hidden="true"
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className={`mt-3 h-1 w-20 rounded-full gradient-primary ${
          isCentered ? 'mx-auto origin-center' : 'origin-left'
        }`}
      />

      {subtitle && (
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.16, ease: 'easeOut' }}
          className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export default function AnimatedCounter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotionSafe();
  const [displayValue, setDisplayValue] = useState((0).toFixed(decimals));

  useEffect(() => {
    if (prefersReduced || !isInView) return;

    const controls = animate(0, value, {
      duration: 1.25,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayValue(latest.toFixed(decimals));
      },
    });

    return () => controls.stop();
  }, [isInView, value, decimals, prefersReduced]);

  const shownValue = prefersReduced ? value.toFixed(decimals) : displayValue;

  return (
    <span ref={ref} className="tabular-nums">
      {shownValue}
      {suffix}
    </span>
  );
}

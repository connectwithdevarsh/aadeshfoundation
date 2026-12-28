import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface AnimatedCounterProps {
  value: string;
  durationMs?: number;
}

/**
 * Smoothly animates a numeric statistic from 0 to its target value once on
 * viewport entry while respecting prefers-reduced-motion.
 */
export function AnimatedCounter({
  value,
  durationMs = 1400,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();

  const numericTarget = /^\d+$/.test(value.trim())
    ? Number.parseInt(value.trim(), 10)
    : null;

  const [displayCount, setDisplayCount] = useState<number>(
    shouldReduceMotion || numericTarget === null ? numericTarget ?? 0 : 0
  );

  useEffect(() => {
    if (numericTarget === null) return;
    if (shouldReduceMotion) {
      setDisplayCount(numericTarget);
      return;
    }
    if (!isInView) return;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Smooth cubic ease-out deceleration so final digits settle cleanly
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * numericTarget);
      setDisplayCount(current);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setDisplayCount(numericTarget);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, numericTarget, durationMs, shouldReduceMotion]);

  if (numericTarget === null) {
    return <span ref={ref}>{value}</span>;
  }

  return (
    <span ref={ref} aria-label={value}>
      {displayCount}
    </span>
  );
}

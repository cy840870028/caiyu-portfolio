import { useState, useEffect, useRef, useCallback } from 'react';

interface AnimatedCounterProps {
  target: string;
  duration?: number;
  className?: string;
  trigger?: boolean;
}

function parseNumericValue(val: string): { prefix: string; numeric: number; suffix: string } {
  const match = val.match(/^([^0-9]*)([0-9.]+)([^0-9]*)$/);
  if (!match) return { prefix: '', numeric: 0, suffix: val };
  return { prefix: match[1], numeric: parseFloat(match[2]), suffix: match[3] };
}

export default function AnimatedCounter({
  target,
  duration = 1500,
  className = '',
  trigger = true,
}: AnimatedCounterProps) {
  const [display, setDisplay] = useState('0');
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const parsed = useRef(parseNumericValue(target));

  const animate = useCallback(
    (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = parsed.current.numeric * eased;

      if (parsed.current.numeric >= 100 || Number.isInteger(parsed.current.numeric)) {
        setDisplay(Math.round(current).toString());
      } else {
        setDisplay(current.toFixed(1));
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setDisplay(parsed.current.numeric.toString());
      }
    },
    [duration]
  );

  useEffect(() => {
    if (trigger) {
      startTimeRef.current = 0;
      rafRef.current = requestAnimationFrame(animate);
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [trigger, animate]);

  const { prefix, suffix } = parsed.current;

  return (
    <span className={className}>
      {prefix}{display}{suffix}
    </span>
  );
}

import { useState, useEffect, useRef, useCallback } from 'react';

interface TypingTextProps {
  text: string;
  speed?: number;
  className?: string;
  trigger?: boolean;
  onComplete?: () => void;
  showCursor?: boolean;
}

export default function TypingText({
  text,
  speed = 8,
  className = '',
  trigger = true,
  onComplete,
  showCursor = true,
}: TypingTextProps) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);
  const indexRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const animate = useCallback(
    (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const elapsed = timestamp - lastTimeRef.current;

      if (elapsed >= speed) {
        lastTimeRef.current = timestamp;
        indexRef.current += 1;
        setDisplayed(text.slice(0, indexRef.current));

        if (indexRef.current >= text.length) {
          setDone(true);
          onComplete?.();
          return;
        }
      }
      rafRef.current = requestAnimationFrame(animate);
    },
    [text, speed, onComplete]
  );

  useEffect(() => {
    if (trigger) {
      indexRef.current = 0;
      lastTimeRef.current = 0;
      setDisplayed('');
      setDone(false);
      rafRef.current = requestAnimationFrame(animate);
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [trigger, animate]);

  return (
    <span className={className}>
      {displayed}
      {showCursor && !done && trigger && (
        <span className="animate-cursor-blink">_</span>
      )}
    </span>
  );
}

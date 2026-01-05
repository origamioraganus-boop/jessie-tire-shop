'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

type RevealOnScrollProps = {
  children: React.ReactNode;
  className?: string;
  /**
   * Delay in ms (stagger animations in a list).
   */
  delayMs?: number;
  /**
   * IntersectionObserver threshold (0..1).
   */
  threshold?: number;
};

export default function RevealOnScroll({
  children,
  className = '',
  delayMs = 0,
  threshold = 0.15,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const transitionStyle = useMemo(() => ({ transitionDelay: `${delayMs}ms` }), [delayMs]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect reduced motion.
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={transitionStyle}
      className={[
        'transition-all duration-700 ease-out',
        'motion-reduce:transition-none motion-reduce:transform-none',
        isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-6 blur-[2px]',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
}





'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface LazyRevealProps {
  children: ReactNode;
  /** Tailwind class applied before element enters viewport */
  hiddenClass?: string;
  /** Tailwind class applied after element enters viewport */
  visibleClass?: string;
  /** Threshold 0–1 (default 0.1) */
  threshold?: number;
  /** Root margin (default '0px 0px -50px 0px') */
  rootMargin?: string;
  className?: string;
}

/**
 * LazyReveal — wraps children in an Intersection Observer.
 * Children are rendered immediately (SSR-friendly) but transition
 * from hidden→visible only when they scroll into view.
 *
 * Example:
 *   <LazyReveal>
 *     <HeavySection />
 *   </LazyReveal>
 */
export function LazyReveal({
  children,
  hiddenClass = 'opacity-0 translate-y-4',
  visibleClass = 'opacity-100 translate-y-0',
  threshold = 0.1,
  rootMargin = '0px 0px -50px 0px',
  className = '',
}: LazyRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ease-out ${visible ? visibleClass : hiddenClass} ${className}`}
    >
      {children}
    </div>
  );
}

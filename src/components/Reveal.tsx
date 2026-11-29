import type { CSSProperties, ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Delay in milliseconds, handy for staggering a row of cards. */
  delay?: number;
}

/** Fades its children in once, when they first scroll into view. */
export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const style = delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined;

  return (
    <div
      ref={ref}
      style={style}
      className={`reveal ${inView ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

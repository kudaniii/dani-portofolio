import { useEffect, useRef, useState, type ReactNode } from 'react';
import { gsap } from '../lib/gsap';

interface MagneticButtonProps {
  label: string;
  onClick?: () => void;
  icon?: ReactNode;
  variant?: 'primary' | 'ghost';
  className?: string;
}

/** Magnetic CTA — drifts toward the cursor on desktop, springs back on leave. */
export default function MagneticButton({
  label,
  onClick,
  icon,
  variant = 'primary',
  className = '',
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnabled(fine);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.32);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.32);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  const base =
    'magnetic group inline-flex items-center gap-3 rounded-full px-7 py-3.5 font-display text-sm font-medium transition-colors duration-300';
  const styles =
    variant === 'primary'
      ? 'bg-violet text-[#0b0716] hover:bg-orchid'
      : 'border border-line text-fog hover:border-violet/60 hover:text-lavender';

  return (
    <button ref={ref} type="button" onClick={onClick} className={`${base} ${styles} ${className}`}>
      <span>{label}</span>
      {icon && (
        <span className="transition-transform duration-300 group-hover:translate-x-1">{icon}</span>
      )}
    </button>
  );
}
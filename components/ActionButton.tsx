'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

type ButtonVariant = 'copper' | 'espresso' | 'outline-ivory' | 'outline-dark' | 'ghost-link';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  className?: string;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  onClick?: never;
  type?: never;
  disabled?: never;
}

interface ActionButtonElementProps extends BaseProps {
  href?: never;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export type ActionButtonProps = LinkButtonProps | ActionButtonElementProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  copper:
    'bg-[#B85D32] text-[#F5EFE6] hover:bg-[#9E4B24] border border-[#B85D32] hover:border-[#9E4B24]',
  espresso:
    'bg-[#17120F] text-[#F5EFE6] hover:bg-[#2C221C] border border-[#17120F]',
  'outline-ivory':
    'bg-transparent text-[#F5EFE6] border border-[#F5EFE6]/35 hover:border-[#F5EFE6] hover:bg-[#F5EFE6]/10',
  'outline-dark':
    'bg-transparent text-[#1A1512] border border-[#1A1512]/25 hover:border-[#1A1512] hover:bg-[#1A1512]/5',
  'ghost-link':
    'bg-transparent text-current border-b border-current/30 hover:border-current rounded-none px-0',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-xs tracking-wide',
  md: 'min-h-[44px] px-6 py-2.5 text-sm',
  lg: 'min-h-[48px] px-7 py-3 text-sm',
};

export function ActionButton(props: ActionButtonProps) {
  const {
    children,
    variant = 'copper',
    size = 'md',
    withArrow = false,
    className = '',
  } = props;

  const wrapperRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handlePointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !wrapperRef.current) {
      return;
    }
    const rect = wrapperRef.current.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / rect.width) * 10;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / rect.height) * 8;
    x.set(dx);
    y.set(dy);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isGhost = variant === 'ghost-link';
  const baseClasses = [
    'group relative inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap shrink-0 overflow-hidden',
    'transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.985]',
    isGhost ? 'min-h-[36px] py-1 text-sm' : `${SIZE_CLASSES[size]} rounded-sm`,
    VARIANT_CLASSES[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span className="relative inline-flex overflow-hidden">
        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[120%]">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-y-[120%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
      {withArrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  return (
    <motion.span
      ref={wrapperRef}
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="inline-block will-change-transform"
    >
      {typeof props.href === 'string' ? (
        <Link href={props.href} className={baseClasses}>
          {content}
        </Link>
      ) : (
        <button
          type={props.type ?? 'button'}
          onClick={props.onClick}
          disabled={props.disabled}
          className={`${baseClasses} disabled:opacity-45 disabled:pointer-events-none cursor-pointer`}
        >
          {content}
        </button>
      )}
    </motion.span>
  );
}

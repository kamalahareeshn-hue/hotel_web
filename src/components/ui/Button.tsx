import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'gold' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  gold: 'bg-[#C9A24D] text-[#121212] font-semibold hover:bg-[#D8B461] active:bg-[#B8903D] shadow-[0_8px_28px_-6px_rgba(201,162,77,0.45)]',
  outline:
    'border border-[#C9A24D]/55 text-[#F5EFE6] hover:border-[#C9A24D] hover:bg-[#C9A24D]/12',
  ghost: 'text-[#E7DCCB] hover:text-[#C9A24D] hover:bg-white/5',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs tracking-wider uppercase',
  md: 'px-6 py-3 text-sm tracking-wide',
  lg: 'px-8 py-3.5 text-sm sm:text-base tracking-wide',
};

export function Button({
  variant = 'gold',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-full transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

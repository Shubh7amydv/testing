import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '../utils/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-brand-primary text-white hover:bg-blue-600 shadow-lg shadow-blue-500/20',
      secondary: 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 shadow-sm',
      danger: 'bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/20',
      ghost: 'bg-transparent hover:bg-gray-100 text-gray-700 font-medium',
      outline: 'bg-transparent border border-brand-primary text-brand-primary hover:bg-blue-50 shadow-sm',
    };
    const sizes = {
      sm: 'px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide',
      md: 'px-6 py-2.5 text-sm font-semibold',
      lg: 'px-8 py-3.5 text-base font-bold',
    };
    return (
      <button ref={ref} className={cn('inline-flex items-center justify-center rounded-lg transition-all disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] cursor-pointer', variants[variant], sizes[size], className)} {...props} />
    );
  }
);
Button.displayName = 'Button';
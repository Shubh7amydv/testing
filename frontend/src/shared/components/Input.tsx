import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '../utils/cn';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, type, ...props }, ref) => (
    <div className="w-full space-y-1.5">
      {label && <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-0.5">{label}</label>}
      <input ref={ref} type={type} className={cn('flex h-10 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm shadow-sm transition-all focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 focus:bg-white disabled:cursor-not-allowed disabled:opacity-50 font-medium', error && 'border-red-500', className)} {...props} />
    </div>
  )
);
Input.displayName = 'Input';
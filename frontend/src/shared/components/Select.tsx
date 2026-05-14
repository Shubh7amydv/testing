import { SelectHTMLAttributes, forwardRef } from 'react';
import { cn } from '../utils/cn';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, options, ...props }, ref) => (
    <div className="w-full space-y-1.5">
      {label && <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-0.5">{label}</label>}
      <div className="relative">
        <select ref={ref} className={cn('flex h-10 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm shadow-sm transition-all appearance-none cursor-pointer focus:border-brand-primary focus:bg-white', className)} {...props}>
          {options.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
        </div>
      </div>
    </div>
  )
);
Select.displayName = 'Select';
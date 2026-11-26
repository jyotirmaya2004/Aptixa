'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface FloatingInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'placeholder'> {
  id: string;
  label: string;
  requiredMark?: boolean;
  optionalTag?: string;
  icon: React.ReactNode;
  rightAdornment?: React.ReactNode;
}

/** Input control with an inline label that smoothly floats onto the top border on focus or fill. */
export function FloatingInput({
  id,
  label,
  requiredMark = false,
  optionalTag,
  icon,
  rightAdornment,
  className,
  ...inputProps
}: FloatingInputProps) {
  return (
    <div className="relative">
      <input
        id={id}
        placeholder=" "
        className={cn(
          'peer block w-full h-12 rounded-xl border border-slate-200 bg-white pl-10 text-sm text-[#181E4B] placeholder-transparent focus:border-[#DF6951] outline-none transition-colors duration-150',
          rightAdornment ? 'pr-11' : 'pr-3.5',
          className
        )}
        {...inputProps}
      />

      <div
        className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 peer-focus:text-[#DF6951] transition-colors duration-150"
        aria-hidden="true"
      >
        {icon}
      </div>

      <label
        htmlFor={id}
        className={cn(
          'pointer-events-none absolute left-3.5 -top-2 px-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600 transition-all duration-150',
          'bg-gradient-to-b from-[#F8F9FF] from-50% to-white to-50%',
          'peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:left-9 peer-placeholder-shown:bg-none peer-placeholder-shown:px-1 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-slate-400',
          'peer-focus:-top-2 peer-focus:translate-y-0 peer-focus:left-3.5 peer-focus:px-1.5 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-[#DF6951] peer-focus:bg-gradient-to-b peer-focus:from-[#F8F9FF] peer-focus:from-50% peer-focus:to-white peer-focus:to-50%'
        )}
      >
        <span>{label}</span>
        {requiredMark && <span className="text-[#DF6951] ml-0.5">*</span>}
        {optionalTag && (
          <span className="ml-1.5 font-normal lowercase tracking-normal text-slate-400">
            ({optionalTag})
          </span>
        )}
      </label>

      {rightAdornment}
    </div>
  );
}

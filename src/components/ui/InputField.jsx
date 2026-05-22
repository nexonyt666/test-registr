import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion, AnimatePresence } from 'framer-motion';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const InputField = ({ 
  labelKr, 
  labelRu, 
  type = "text", 
  placeholderKr = "", 
  placeholderRu = "", 
  value, 
  onChange, 
  className,
  options = []
}) => {
  const isSelect = type === "select";

  return (
    <div className={cn("flex flex-col gap-1.5 group w-full", className)}>
      <div className="flex flex-col gap-0.5 mb-1 ml-1 px-1 border-l-2 border-transparent group-focus-within:border-primary-500 transition-all duration-300">
        {labelKr && <span className="text-[13px] font-bold dynamic-text tracking-tight group-focus-within:text-primary-600 transition-colors uppercase leading-none">{labelKr}</span>}
        {labelRu && <span className="text-[10px] font-medium dynamic-text-muted italic uppercase tracking-wider leading-none mt-1 opacity-80">{labelRu}</span>}
      </div>
      
      <div className="relative">
        <AnimatePresence>
          {isSelect ? (
            <select
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className={cn(
                "premium-input w-full min-h-12 py-3 pr-10 appearance-none cursor-pointer text-sm leading-snug option-theme"
              )}
            >
              <option value="" className="bg-[var(--theme-card-bg)] text-[var(--theme-text-main)]">{`-- Тандоо / Выбор --`}</option>
              {options.map((opt, idx) => (
                <option key={idx} value={opt.value} className="bg-[var(--theme-card-bg)] text-[var(--theme-text-main)]">
                  {opt.labelKr}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={type}
              value={value || ''}
              onChange={(e) => onChange(e.target.value)}
              placeholder={`${placeholderKr} ${placeholderRu ? `[${placeholderRu}]` : ''}`}
              className={cn(
                "premium-input w-full h-12 placeholder:text-slate-400/60 text-sm font-medium"
              )}
            />
          )}
        </AnimatePresence>
        
        {isSelect && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--theme-text-muted)] opacity-70">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M7.247 11.14 2.451 5.658C2.185 5.355 2.401 5 2.737 5h9.526c.336 0 .552.355.286.658L7.753 11.14a.61.61 0 0 1-.506.223z"/>
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

export default InputField;

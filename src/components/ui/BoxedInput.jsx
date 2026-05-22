import React, { useRef } from 'react';
import { motion } from 'framer-motion';

const BoxedInput = ({ 
  length = 1, 
  onChange, 
  value = '', 
  labelKr, 
  labelRu, 
  className 
}) => {
  const inputRefs = useRef([]);

  // Always work with a fixed-length array of characters
  const chars = Array.from({ length }, (_, i) => value[i] || '');

  const handleChange = (e, index) => {
    const val = e.target.value.slice(-1); // only last char
    const newChars = [...chars];
    newChars[index] = val;
    onChange(newChars.join(''));

    // Auto-advance to next box
    if (val && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace') {
      if (chars[index]) {
        // Clear current box
        const newChars = [...chars];
        newChars[index] = '';
        onChange(newChars.join(''));
      } else if (index > 0) {
        // Move to previous
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  return (
    <div className={`flex flex-col gap-2 group ${className || ''}`}>
      {(labelKr || labelRu) && (
        <div className="flex flex-col gap-0.5 mb-2 ml-1 px-1 border-l-2 border-transparent group-focus-within:border-primary-500 transition-all duration-300">
          {labelKr && <span className="text-sm font-bold dynamic-text tracking-tight group-focus-within:text-primary-600 transition-colors uppercase leading-none">{labelKr}</span>}
          {labelRu && <span className="text-[10px] font-medium dynamic-text-muted italic uppercase tracking-wider leading-none mt-1 opacity-80">{labelRu}</span>}
        </div>
      )}
      <div className="flex gap-2 flex-wrap">
        {chars.map((char, i) => (
          <motion.input
            key={i}
            whileFocus={{ scale: 1.08, y: -2 }}
            ref={(el) => (inputRefs.current[i] = el)}
            type="text"
            maxLength={1}
            value={char}
            onChange={(e) => handleChange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            className="w-11 h-13 bg-[var(--theme-input-bg)] border-2 rounded-xl text-center text-xl font-bold outline-none transition-all duration-200"
            style={{
              borderColor: 'var(--theme-border-color)',
              color: 'var(--theme-primary-600)',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'var(--theme-primary-500)';
              e.target.style.boxShadow = '0 0 0 4px var(--theme-primary-100)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'var(--theme-border-color)';
              e.target.style.boxShadow = 'none';
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default BoxedInput;

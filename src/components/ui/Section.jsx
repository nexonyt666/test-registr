import React from 'react';
import { motion } from 'framer-motion';

const Section = ({ icon: Icon, titleKr, titleRu, children, delay = 0, id }) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="mb-16 scroll-mt-32"
    >
      <div className="flex items-center gap-4 mb-8 relative">
        <div className="absolute -left-4 w-1.5 h-12 bg-primary-500 rounded-full shadow-lg shadow-primary-500/30" />
        <div className="p-3 dynamic-card shadow-premium rounded-2xl text-primary-500 border border-[var(--theme-border-color)] flex items-center justify-center">
          <Icon size={26} strokeWidth={2.2} />
        </div>
        <div className="flex flex-col">
          <h2 className="text-2xl font-display font-black dynamic-text tracking-tight leading-none uppercase">{titleKr}</h2>
          <span className="text-xs font-bold dynamic-text-muted italic mt-1 tracking-widest uppercase opacity-85">{titleRu}</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 dynamic-nested-bg p-8 rounded-[2rem] shadow-inner-soft">
        {children}
      </div>
    </motion.section>
  );
};

export default Section;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Check, Sparkles } from 'lucide-react';

const THEMES = [
  {
    id: 'indigo',
    nameKr: 'Индиго шамалы',
    nameRu: 'Индиго бриз',
    colors: ['#3b82f6', '#cbd5e1'],
    class: 'theme-indigo',
  },
  {
    id: 'sunset',
    nameKr: 'Күн батышы',
    nameRu: 'Закат',
    colors: ['#f43f5e', '#fae8ff'],
    class: 'theme-sunset',
  },
  {
    id: 'emerald',
    nameKr: 'Зымырыт',
    nameRu: 'Изумруд',
    colors: ['#10b981', '#ecfdf5'],
    class: 'theme-emerald',
  },
  {
    id: 'midnight',
    nameKr: 'Түн жарымы',
    nameRu: 'Полуночный',
    colors: ['#a855f7', '#0f172a'],
    class: 'theme-midnight',
  },
];

const ThemeSwitcher = ({ currentTheme, onThemeChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 no-print">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-3 p-4 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/50 dark:border-slate-800/50 shadow-2xl w-64 text-slate-800 dark:text-slate-100"
          >
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100 dark:border-slate-800">
              <Sparkles size={16} className="text-primary-500 animate-pulse" />
              <div className="flex flex-col">
                <span className="text-xs font-black uppercase tracking-wider">Тема тандоо</span>
                <span className="text-[9px] text-slate-400 italic">Выбор оформления</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {THEMES.map((theme) => {
                const isActive = currentTheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    onClick={() => {
                      onThemeChange(theme.id);
                    }}
                    className={`w-full flex items-center justify-between p-2.5 rounded-2xl text-left transition-all duration-300 ${
                      isActive
                        ? 'bg-primary-500/10 border border-primary-500/20 text-primary-700 font-bold'
                        : 'hover:bg-slate-100/50 dark:hover:bg-slate-800/50 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-1.5">
                        <div
                          className="w-4 h-4 rounded-full border border-white"
                          style={{ backgroundColor: theme.colors[0] }}
                        />
                        <div
                          className="w-4 h-4 rounded-full border border-white"
                          style={{ backgroundColor: theme.colors[1] }}
                        />
                      </div>
                      <div className="flex flex-col leading-tight">
                        <span className="text-xs font-semibold">{theme.nameKr}</span>
                        <span className="text-[9px] text-slate-400 font-medium italic">{theme.nameRu}</span>
                      </div>
                    </div>
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-5 h-5 rounded-full bg-primary-500 flex items-center justify-center text-white"
                      >
                        <Check size={12} strokeWidth={3} />
                      </motion.div>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-primary-600 to-primary-500 text-white flex items-center justify-center shadow-lg shadow-primary-500/30 border border-white/20 hover:shadow-xl hover:shadow-primary-500/40 transition-all cursor-pointer"
        title="Теманы өзгөртүү / Изменить тему"
      >
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <Palette size={24} />
        </motion.div>
      </motion.button>
    </div>
  );
};

export default ThemeSwitcher;

import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  compact?: boolean;
  forceDarkSurface?: boolean;
}

export function ThemeToggle({ compact = false, forceDarkSurface = false }: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();
  const darkStyle = isDark || forceDarkSurface;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={`group relative inline-flex items-center gap-2 rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden ${
        compact ? 'px-2.5 py-2' : 'px-3 py-2'
      } ${
        darkStyle
          ? 'bg-white/8 border-[#D6B46A]/45 text-[#FAF9F6] hover:bg-white/14 hover:border-[#D6B46A]'
          : 'bg-[#101B35]/[0.06] border-[#101B35]/15 text-[#101B35] hover:bg-[#101B35]/10 hover:border-[#244B91]/40'
      }`}
    >
      <span className="relative h-4 w-4 flex items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="moon"
              initial={{ rotate: -60, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 60, scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center text-[#D6B46A]"
            >
              <Moon className="w-4 h-4" />
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={{ rotate: 60, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -60, scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center text-[#C49A45]"
            >
              <Sun className="w-4 h-4" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>

      {!compact && (
        <span className="text-xs font-semibold tracking-wide hidden xl:inline">
          {isDark ? 'Dark' : 'Light'}
        </span>
      )}
    </button>
  );
}

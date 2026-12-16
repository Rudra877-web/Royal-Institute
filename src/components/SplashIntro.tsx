import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL } from '../motion/variants';

const SESSION_KEY = 'royal_intro_seen_v2';

export function SplashIntro() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }
    if (!visible) return;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    const timer = setTimeout(() => setVisible(false), 760);
    return () => clearTimeout(timer);
  }, [prefersReduced, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.62, ease: EASE_EDITORIAL },
          }}
          className="fixed inset-0 z-[100] bg-[#091124] flex flex-col items-center justify-center px-6 text-center pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {/* Subtle Gold Sweep */}
          <motion.div
            initial={{ x: '-120%', opacity: 0 }}
            animate={{ x: '130%', opacity: [0, 0.5, 0] }}
            transition={{ duration: 0.85, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#D6B46A]/25 to-transparent"
          />

          <div className="relative z-10 space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
              className="mx-auto h-14 w-14 rounded-2xl bg-white/95 p-1.5 shadow-[0_0_40px_rgba(214,180,106,0.28)] ring-1 ring-[#D6B46A]/50"
            >
              <img
                src="/assets/LOGO/logo_transparent.png"
                alt=""
                className="h-full w-full object-contain"
              />
            </motion.div>

            <div className="overflow-hidden">
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.45, delay: 0.08, ease: EASE_EDITORIAL }}
                className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-wide text-[#FAF9F6]"
              >
                ROYAL INSTITUTE
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.35 }}
              className="text-[11px] uppercase tracking-[0.28em] text-[#D6B46A] font-semibold"
            >
              Parikh Sir • Est. 2000 • Ahmedabad
            </motion.div>

            <div className="mx-auto h-[2px] w-44 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-gradient-to-r from-[#244B91] via-[#D6B46A] to-[#FAF9F6]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

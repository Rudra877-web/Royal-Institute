import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL } from '../motion/variants';

const SESSION_KEY = 'royal_academy_intro_seen_v1';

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
    const timer = setTimeout(() => setVisible(false), 900);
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
          {/* Subtle Gold & Crimson Sweep */}
          <motion.div
            initial={{ x: '-120%', opacity: 0 }}
            animate={{ x: '130%', opacity: [0, 0.55, 0] }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#D6B46A]/25 to-transparent"
          />

          {/* Sequential Animated Royal Academy Logo Reveal */}
          <div className="relative z-10 flex flex-col items-center space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              className="rounded-3xl bg-white px-7 py-5 shadow-[0_0_55px_rgba(43,47,143,0.45)] ring-1 ring-[#D6B46A]/65 flex flex-col items-center"
            >
              {/* 1. Geometric R Monogram draws in first */}
              <svg viewBox="10 4 80 90" className="h-14 w-14 sm:h-16 sm:w-16" fill="none">
                <motion.path
                  fill="#2B2F8F"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M16 10 H63 L27 46 V55 H16 V10 Z M26.5 20 V36 L43 20 H26.5 Z"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                />
                <motion.path
                  fill="#E0262F"
                  d="M27 56 L65 18 V30 L27 68 V56 Z"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.28, delay: 0.08, ease: EASE_EDITORIAL }}
                />
                <motion.path
                  fill="#2B2F8F"
                  d="M44 58 L53 49 C60 60 63 73 64 88 H52 C51 74 48 65 44 58 Z"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: 0.14, ease: EASE_EDITORIAL }}
                />
                <motion.path
                  fill="#E0262F"
                  d="M72 10 H83 V88 H71 C69 72 64 59 56 47 L64 39 C68 45 71 51 72 56 V10 Z"
                  initial={{ opacity: 0, x: 6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.28, delay: 0.18, ease: EASE_EDITORIAL }}
                />
              </svg>

              {/* 2. "ROYAL" in bold red serif capitals */}
              <div className="overflow-hidden mt-1.5">
                <motion.div
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.34, delay: 0.24, ease: EASE_EDITORIAL }}
                  className="font-serif-display text-2xl sm:text-3xl font-extrabold tracking-[0.14em] text-[#E0262F] leading-none"
                >
                  ROYAL
                </motion.div>
              </div>

              {/* 3. Dark-blue "ACADEMY" banner slides in underneath */}
              <div className="overflow-hidden mt-1.5">
                <motion.div
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.32, delay: 0.36, ease: EASE_EDITORIAL }}
                  className="rounded-sm bg-[#2B2F8F] px-5 py-1 text-[11px] font-bold uppercase tracking-[0.34em] text-white"
                >
                  ACADEMY
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.44, duration: 0.35 }}
              className="text-[11px] uppercase tracking-[0.26em] text-[#D6B46A] font-semibold"
            >
              Parikh Sir • Est. 2000 • Ahmedabad
            </motion.div>

            <div className="mx-auto h-[2px] w-48 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.78, ease: EASE_EDITORIAL }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-gradient-to-r from-[#2B2F8F] via-[#E0262F] to-[#D6B46A]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

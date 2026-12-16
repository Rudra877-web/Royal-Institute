import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export function SplashIntro() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }
    const timer = setTimeout(() => setVisible(false), 680);
    return () => clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] bg-[#101B35] flex flex-col items-center justify-center px-6 text-center pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-3"
          >
            <div className="text-[11px] uppercase tracking-[0.28em] text-[#D6B46A] font-semibold">
              Parikh Sir • Since 2000
            </div>
            <div className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-wide text-[#FAF9F6]">
              ROYAL INSTITUTE
            </div>
            <div className="mx-auto h-[2px] w-40 bg-white/15 rounded-full overflow-hidden mt-3">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="h-full w-full bg-gradient-to-r from-[#D6B46A] to-[#FAF9F6]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

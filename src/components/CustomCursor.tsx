import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

type CursorVariant = 'default' | 'interactive' | 'view' | 'zoom' | 'profile';

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 450, damping: 32, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 450, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced) {
      setEnabled(false);
      return;
    }

    const checkCapability = () => {
      const fine =
        window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
        window.innerWidth >= 1024;
      setEnabled(fine);
    };
    checkCapability();
    window.addEventListener('resize', checkCapability, { passive: true });
    return () => window.removeEventListener('resize', checkCapability);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        setVisible(false);
        return;
      }
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setVariant('default');
        return;
      }

      const cursorTag = target.closest('[data-cursor]')?.getAttribute('data-cursor');
      if (cursorTag === 'profile') {
        setVariant('profile');
      } else if (cursorTag === 'zoom') {
        setVariant('zoom');
      } else if (cursorTag === 'view') {
        setVariant('view');
      } else if (target.closest('a, button, summary, input, select, [role="button"]')) {
        setVariant('interactive');
      } else {
        setVariant('default');
      }
    };

    const onLeave = () => setVisible(false);
    const onTouch = () => setVisible(false);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('touchstart', onTouch, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('touchstart', onTouch);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const isPill = variant === 'view' || variant === 'zoom' || variant === 'profile';
  const isInteractive = variant === 'interactive';
  const pillWidth = variant === 'profile' ? 114 : 74;
  const pillLabel =
    variant === 'profile' ? 'View Profile' : variant === 'zoom' ? 'INSPECT' : 'VIEW';

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{
          x: rawX,
          y: rawY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && !isPill ? 1 : 0,
          scale: isInteractive ? 0.55 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="pointer-events-none fixed top-0 left-0 z-[91] h-2 w-2 rounded-full bg-gradient-to-br from-[#F5D77A] to-[#D4AF37]"
      />
      <motion.div
        aria-hidden="true"
        style={{
          x,
          y,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isPill ? pillWidth : isInteractive ? 44 : 28,
          height: isPill ? 34 : isInteractive ? 44 : 28,
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-none fixed top-0 left-0 z-[90] flex items-center justify-center rounded-full border transition-colors duration-200 ${
          isPill
            ? 'bg-[#101B35]/92 dark:bg-[#D6B46A] border-[#D6B46A] text-[#FAF9F6] dark:text-[#101B35] shadow-lg backdrop-blur-md'
            : isInteractive
              ? 'border-[#F5D77A] bg-[#D6B46A]/14'
              : 'border-[#D6B46A]/65 bg-transparent'
        }`}
      >
        {isPill && (
          <span className="text-[10px] font-bold tracking-[0.14em] uppercase whitespace-nowrap">
            {pillLabel}
          </span>
        )}
      </motion.div>
    </>
  );
}

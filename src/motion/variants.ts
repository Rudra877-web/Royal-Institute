import { useEffect, useState, useRef } from 'react';
import { Variants, useMotionValue, useSpring } from 'framer-motion';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const sectionHeaderVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: EASE_EDITORIAL },
  },
};

export const maskedLineVariants: Variants = {
  hidden: { y: '105%', opacity: 0 },
  visible: (i = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.78,
      delay: 0.08 + i * 0.09,
      ease: EASE_EDITORIAL,
    },
  }),
};

export const imageMaskRevealVariants: Variants = {
  hidden: { clipPath: 'inset(12% 0% 12% 0% round 24px)', opacity: 0, scale: 1.04 },
  visible: {
    clipPath: 'inset(0% 0% 0% 0% round 24px)',
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: EASE_EDITORIAL },
  },
};

export const staggerGridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.06,
    },
  },
};

export const staggerCardVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: EASE_EDITORIAL },
  },
};

/**
 * Detects fine-pointer desktop capability & viewport size for responsive motion.
 */
export function useResponsiveMotion() {
  const [state, setState] = useState({
    isDesktopFinePointer: false,
    isMobile: true,
  });

  useEffect(() => {
    const update = () => {
      const fine =
        typeof window !== 'undefined' &&
        window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
        window.innerWidth >= 1024;
      const mobile = typeof window !== 'undefined' && window.innerWidth < 768;
      setState({ isDesktopFinePointer: fine, isMobile: mobile });
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  return state;
}

/**
 * Subtle magnetic hover motion for desktop primary CTAs (disabled on touch/mobile).
 */
export function useMagnetic(strength = 0.22) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 22, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 280, damping: 22, mass: 0.5 });

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-10, Math.min(10, dx * strength)));
    y.set(Math.max(-8, Math.min(8, dy * strength)));
  };

  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { ref, springX, springY, onMouseMove, onMouseLeave };
}

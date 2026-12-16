import { ReactNode, MouseEvent, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { EASE_EDITORIAL, useResponsiveMotion } from '../motion/variants';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  tilt?: boolean;
  delay?: number;
}

/**
 * Reusable glassmorphic card with cursor-following gold spotlight border and optional subtle 3D tilt on desktop.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(212, 175, 55, 0.22)',
  tilt = true,
  delay = 0,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { isDesktopFinePointer } = useResponsiveMotion();
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const [rot, setRot] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDesktopFinePointer || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x: px, y: py, active: true });

    if (tilt) {
      const nx = (px / 100 - 0.5) * 2;
      const ny = (py / 100 - 0.5) * 2;
      setRot({ rx: -ny * 3.5, ry: nx * 4 });
    }
  };

  const handleMouseLeave = () => {
    setSpot((prev) => ({ ...prev, active: false }));
    setRot({ rx: 0, ry: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      animate={
        isDesktopFinePointer && tilt
          ? { rotateX: rot.rx, rotateY: rot.ry }
          : undefined
      }
      transition={{
        opacity: { duration: 0.65, delay, ease: EASE_EDITORIAL },
        y: { duration: 0.65, delay, ease: EASE_EDITORIAL },
        rotateX: { type: 'spring', stiffness: 260, damping: 24 },
        rotateY: { type: 'spring', stiffness: 260, damping: 24 },
      }}
      style={isDesktopFinePointer && tilt ? { transformPerspective: 1000 } : undefined}
      className={`relative overflow-hidden ${className}`}
    >
      {isDesktopFinePointer && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, ${spotlightColor}, transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

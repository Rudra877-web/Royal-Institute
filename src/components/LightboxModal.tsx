import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { LightboxSlide } from './ResultsShowcase';

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  slides,
  activeIndex,
  isOpen,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const hasMultiple = slides.length > 1;
  const current = slides[activeIndex];

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && hasMultiple) {
        onChangeIndex((activeIndex + 1) % slides.length);
      }
      if (e.key === 'ArrowLeft' && hasMultiple) {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, hasMultiple, slides.length, onClose, onChangeIndex]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-[#0A1124]/92 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Image Lightbox"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Lightbox"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 h-11 w-11 rounded-full bg-white/10 border border-white/20 text-white hover:bg-[#D6B46A] hover:text-[#101B35] transition-colors flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Navigation Arrows */}
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
                }}
                aria-label="Previous Image"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-white/10 border border-white/20 text-white hover:bg-[#D6B46A] hover:text-[#101B35] transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex + 1) % slides.length);
                }}
                aria-label="Next Image"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-white/10 border border-white/20 text-white hover:bg-[#D6B46A] hover:text-[#101B35] transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Active Image Container */}
          <motion.div
            key={current.src}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full flex flex-col items-center gap-4"
          >
            <img
              src={current.src}
              alt={current.caption}
              className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-white/15"
            />
            <div className="text-center max-w-2xl px-4">
              <div className="font-serif-display text-lg sm:text-xl font-semibold text-white">
                {current.caption}
              </div>
              {current.subtitle && (
                <p className="text-xs sm:text-sm text-white/75 mt-1">{current.subtitle}</p>
              )}
              {hasMultiple && (
                <div className="mt-2 inline-block rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-[#D6B46A]">
                  {activeIndex + 1} / {slides.length}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

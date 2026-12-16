import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';
import { RoyalAcademyLogo } from './RoyalAcademyLogo';
import { PARIKH_CONTACT } from '../data/instituteData';

interface AdmissionModalProps {
  open: boolean;
  mode: 'demo' | 'admission';
  initialStream?: 'science' | 'foundation' | '';
  onClose: () => void;
}

export function AdmissionModal({
  open,
  mode,
  initialStream = '',
  onClose,
}: AdmissionModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.16 } }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091124]/75 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="admission-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8, transition: { duration: 0.16 } }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-3xl bg-white dark:bg-[#121F3D] text-[#202633] dark:text-[#FAF9F6] p-6 sm:p-8 shadow-2xl border border-[#D6B46A]/45 my-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Enquiry Modal"
              className="absolute top-4 right-4 h-9 w-9 rounded-full bg-[#FAF9F6] dark:bg-white/10 border border-[#101B35]/15 dark:border-white/15 flex items-center justify-center text-[#101B35] dark:text-white hover:bg-[#101B35] dark:hover:bg-[#D6B46A] hover:text-white dark:hover:text-[#101B35] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mb-5 pr-8">
              <div className="flex items-center gap-3 mb-2">
                <RoyalAcademyLogo size="sm" variant="mark" />
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D6B46A]/20 border border-[#D6B46A]/50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#101B35] dark:text-[#D6B46A]">
                  <Sparkles className="w-3.5 h-3.5 text-[#9E7827] dark:text-[#D6B46A]" />
                  <span>
                    {mode === 'demo' ? 'Royal Academy • 2 Free Demo Classes' : 'Royal Academy Admissions'}
                  </span>
                </span>
              </div>
              <h3
                id="admission-modal-title"
                className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#101B35] dark:text-white mt-2.5"
              >
                {mode === 'demo'
                  ? 'Book Your 2 Free Demo Classes'
                  : 'Admission Enquiry — Parikh Sir'}
              </h3>
              <p className="text-xs sm:text-sm text-[#202633]/75 dark:text-white/75 mt-1">
                Direct WhatsApp submission to Parikh Sir ({PARIKH_CONTACT.phoneDisplay}) • Chandkheda
                &amp; Motera.
              </p>
            </div>

            <AdmissionForm mode={mode} initialStream={initialStream} compact />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

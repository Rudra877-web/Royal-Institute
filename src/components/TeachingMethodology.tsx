import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { METHODOLOGY_STEPS } from '../data/instituteData';
import { EASE_EDITORIAL, sectionHeaderVariants } from '../motion/variants';

export function TeachingMethodology() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const current = METHODOLOGY_STEPS[activeStep];

  const handlePrev = () => {
    setActiveStep((prev) => (prev - 1 + METHODOLOGY_STEPS.length) % METHODOLOGY_STEPS.length);
  };

  const handleNext = () => {
    setActiveStep((prev) => (prev + 1) % METHODOLOGY_STEPS.length);
  };

  return (
    <section
      id="methodology"
      ref={containerRef}
      className="theme-surface relative py-20 sm:py-28 bg-[#FAF9F6] dark:bg-[#0D1730] text-[#202633] dark:text-[#E4E7F0] border-t border-[#101B35]/10 dark:border-white/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <motion.div
          variants={sectionHeaderVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-[#9E7827] dark:text-[#D6B46A] mb-3">
              <span className="h-[1px] w-8 bg-[#B99A59]" />
              <span>Teaching Methodology</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101B35] dark:text-[#FAF9F6] leading-[1.08]">
              A Four-Step{' '}
              <span className="italic font-normal text-[#9E7827] dark:text-[#D6B46A]">
                Learning
              </span>{' '}
              Architecture
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#202633]/80 dark:text-white/75 leading-relaxed">
            Refined over 26+ years to turn fundamental clarity into calm, disciplined exam-day
            performance across Boards, NEET, JEE, and GUJCET.
          </p>
        </motion.div>

        {/* Scroll-Linked Connected Stage Selector */}
        <div className="relative mb-10">
          <div className="hidden lg:block h-[2px] w-full bg-[#101B35]/10 dark:bg-white/10 mb-5 overflow-hidden">
            <motion.div
              style={{ scaleX: lineScaleX, transformOrigin: 'left' }}
              className="h-full bg-gradient-to-r from-[#244B91] via-[#B99A59] to-[#D6B46A]"
            />
          </div>

          <div
            className="grid grid-cols-2 lg:grid-cols-4 border border-[#101B35]/12 dark:border-white/12 divide-x divide-y lg:divide-y-0 divide-[#101B35]/12 dark:divide-white/12"
            role="tablist"
            aria-label="Teaching methodology stages"
          >
            {METHODOLOGY_STEPS.map((item, idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStep(idx)}
                  className={`relative text-left p-5 sm:p-6 transition-colors duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-[#101B35] dark:bg-[#152447] text-white'
                      : 'bg-white/70 dark:bg-[#091124]/45 text-[#202633] dark:text-white/80 hover:bg-white dark:hover:bg-[#121F3D]/75'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="methodologyActiveRule"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#B99A59] to-[#D6B46A]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`font-serif-display text-2xl font-bold ${
                        isSelected
                          ? 'text-[#D6B46A]'
                          : 'text-[#101B35]/40 dark:text-[#D6B46A]/55'
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
                        isSelected ? 'text-white/70' : 'text-[#244B91] dark:text-white/50'
                      }`}
                    >
                      Stage
                    </span>
                  </div>
                  <div
                    className={`font-serif-display text-base sm:text-lg font-semibold leading-snug ${
                      isSelected ? 'text-white' : 'text-[#101B35] dark:text-white'
                    }`}
                  >
                    {item.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Focused Stage Editorial Dossier */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="grid grid-cols-1 lg:grid-cols-12 border border-[#101B35]/12 dark:border-white/12 bg-white dark:bg-[#111D3B]"
          >
            {/* Left Stage Narrative */}
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-[#101B35]/10 dark:border-white/10 relative overflow-hidden flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none select-none font-serif-display text-[110px] sm:text-[150px] font-bold leading-none text-[#101B35]/[0.04] dark:text-white/[0.04] absolute -bottom-5 right-4"
              >
                {current.step}
              </div>

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#244B91] dark:text-[#D6B46A]">
                  <span>Stage {current.step}</span>
                  <span>•</span>
                  <span>{current.tagline}</span>
                </div>

                <h3 className="mt-3 font-serif-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#101B35] dark:text-[#FAF9F6]">
                  {current.title}
                </h3>

                <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#202633]/85 dark:text-white/80 max-w-2xl">
                  {current.description}
                </p>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-[#101B35]/10 dark:border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous methodology stage"
                    className="h-10 w-10 border border-[#101B35]/15 dark:border-white/15 flex items-center justify-center text-[#101B35] dark:text-white hover:border-[#B99A59] hover:text-[#9E7827] dark:hover:text-[#D6B46A] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next methodology stage"
                    className="h-10 w-10 border border-[#101B35]/15 dark:border-white/15 flex items-center justify-center text-[#101B35] dark:text-white hover:border-[#B99A59] hover:text-[#9E7827] dark:hover:text-[#D6B46A] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#101B35] dark:text-[#D6B46A] cursor-pointer"
                >
                  <span>Next Stage</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Right Deliverables Ledger */}
            <div className="lg:col-span-5 p-7 sm:p-10 bg-[#FAF9F6]/65 dark:bg-[#0D1730]/70 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E7827] dark:text-[#D6B46A] mb-5">
                  Classroom Execution
                </div>

                <ul className="divide-y divide-[#101B35]/10 dark:divide-white/10">
                  {current.deliverables.map((del, i) => (
                    <motion.li
                      key={del}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: i * 0.06, ease: EASE_EDITORIAL }}
                      className="py-4 first:pt-0 last:pb-0 flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#244B91] dark:text-[#D6B46A] shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base font-medium text-[#101B35] dark:text-white/90">
                        {del}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-[#101B35]/10 dark:border-white/10 flex items-center justify-between text-xs text-[#202633]/65 dark:text-white/55">
                <span>English &amp; Gujarati Medium</span>
                <span className="font-semibold text-[#101B35] dark:text-[#D6B46A]">
                  {activeStep + 1} / {METHODOLOGY_STEPS.length}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { METHODOLOGY_STEPS } from '../data/instituteData';

export function TeachingMethodology() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="methodology"
      ref={containerRef}
      className="relative py-20 sm:py-28 bg-[#FAF9F6] text-[#202633] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#244B91] mb-3">
            Teaching Methodology
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101B35]">
            A Four-Step Learning Journey
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#202633]/80">
            Designed over 26+ years to transform classroom understanding into consistent exam-day
            confidence.
          </p>
        </motion.div>

        {/* Connected Timeline Spine (Desktop) */}
        <div className="relative">
          <div className="hidden lg:block absolute top-11 left-[12.5%] right-[12.5%] h-[2px] bg-[#101B35]/10">
            <motion.div
              style={{ scaleX: lineScaleX, transformOrigin: 'left' }}
              className="h-full bg-gradient-to-r from-[#244B91] via-[#D6B46A] to-[#101B35]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {METHODOLOGY_STEPS.map((item, idx) => {
              const isSelected = activeStep === idx;
              return (
                <motion.button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.1 }}
                  className={`text-left relative rounded-3xl p-6 sm:p-7 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#101B35] text-white shadow-[0_24px_60px_rgba(16,27,53,0.18)] border border-[#D6B46A]/50 -translate-y-1'
                      : 'bg-white text-[#202633] border border-[#101B35]/10 shadow-[0_10px_30px_rgba(16,27,53,0.05)] hover:border-[#244B91]/40'
                  }`}
                >
                  <div>
                    {/* Step Node */}
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl font-serif-display text-lg font-bold transition-colors ${
                          isSelected
                            ? 'bg-[#D6B46A] text-[#101B35]'
                            : 'bg-[#FAF9F6] text-[#101B35] border border-[#101B35]/15'
                        }`}
                      >
                        {item.step}
                      </div>
                      <span
                        className={`text-[11px] font-bold uppercase tracking-[0.16em] ${
                          isSelected ? 'text-[#D6B46A]' : 'text-[#244B91]'
                        }`}
                      >
                        Step {item.step}
                      </span>
                    </div>

                    <h3
                      className={`font-serif-display text-xl sm:text-2xl font-semibold ${
                        isSelected ? 'text-white' : 'text-[#101B35]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`text-xs font-semibold uppercase tracking-wider mt-1 ${
                        isSelected ? 'text-[#D6B46A]' : 'text-[#244B91]'
                      }`}
                    >
                      {item.tagline}
                    </p>
                    <p
                      className={`mt-3.5 text-sm leading-relaxed ${
                        isSelected ? 'text-white/80' : 'text-[#202633]/80'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-current/10 space-y-2">
                    {item.deliverables.map((del) => (
                      <div key={del} className="flex items-center gap-2 text-xs font-medium">
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isSelected ? 'text-[#D6B46A]' : 'text-[#244B91]'
                          }`}
                        />
                        <span className={isSelected ? 'text-white/90' : 'text-[#101B35]'}>{del}</span>
                      </div>
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

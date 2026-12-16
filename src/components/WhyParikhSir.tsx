import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WHY_PARIKH_PILLARS } from '../data/instituteData';
import { EASE_EDITORIAL, sectionHeaderVariants } from '../motion/variants';

export function WhyParikhSir() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const current = WHY_PARIKH_PILLARS[activeIdx];

  return (
    <section className="theme-surface relative py-20 sm:py-28 bg-[#0E1832] dark:bg-[#080F20] text-[#FAF9F6] overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-[#D6B46A]/55 to-transparent" />
      <div className="pointer-events-none absolute bottom-0 right-[-100px] h-96 w-96 rounded-full bg-[#244B91]/35 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Editorial Spotlight Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <motion.div
              variants={sectionHeaderVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
            >
              <span className="inline-block text-xs font-bold uppercase tracking-[0.24em] text-[#D6B46A] mb-3">
                The Parikh Sir Standard
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FAF9F6] leading-[1.12]">
                Eight Pillars of Lasting Academic Trust
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
                Select any pillar to inspect how 26+ years of disciplined classroom practice shapes
                student confidence.
              </p>
            </motion.div>

            {/* Live Active Pillar Spotlight */}
            <div className="hidden lg:block rounded-2xl border border-[#D6B46A]/40 bg-[#142244]/85 p-7 min-h-[210px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.num}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif-display text-4xl font-bold text-[#D6B46A]">
                      {current.num}
                    </span>
                    <span className="rounded-full border border-[#D6B46A]/45 bg-[#D6B46A]/15 px-3 py-1 text-xs font-bold text-[#D6B46A]">
                      {current.metric}
                    </span>
                  </div>
                  <h3 className="font-serif-display text-2xl font-semibold text-white">
                    {current.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/80">{current.detail}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Interactive Numbered Editorial Index (No card grid) */}
          <div className="lg:col-span-7 border-t border-white/15 divide-y divide-white/12">
            {WHY_PARIKH_PILLARS.map((pillar, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <motion.button
                  key={pillar.num}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.04, ease: EASE_EDITORIAL }}
                  className={`w-full text-left py-5 px-4 sm:px-6 transition-colors duration-300 cursor-pointer flex flex-col gap-2 ${
                    isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                      <span
                        className={`font-serif-display text-xl sm:text-2xl font-semibold shrink-0 transition-colors ${
                          isSelected ? 'text-[#D6B46A]' : 'text-white/45'
                        }`}
                      >
                        {pillar.num}
                      </span>
                      <span
                        className={`font-serif-display text-lg sm:text-xl font-semibold truncate transition-colors ${
                          isSelected ? 'text-white' : 'text-white/85'
                        }`}
                      >
                        {pillar.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`hidden sm:inline-block text-[11px] uppercase tracking-wider font-semibold ${
                          isSelected ? 'text-[#D6B46A]' : 'text-white/50'
                        }`}
                      >
                        {pillar.metric}
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isSelected
                            ? 'text-[#D6B46A] translate-x-1'
                            : 'text-white/35'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Mobile / Active inline description */}
                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                        className="lg:hidden overflow-hidden pl-9 text-xs sm:text-sm text-white/75 leading-relaxed"
                      >
                        {pillar.detail}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {/* Animated gold progress bar */}
                  <div className="h-[1px] w-full bg-white/5 overflow-hidden mt-1">
                    <motion.div
                      animate={{ scaleX: isSelected ? 1 : 0 }}
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      style={{ transformOrigin: 'left' }}
                      className="h-full bg-[#D6B46A]"
                    />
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

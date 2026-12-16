import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/instituteData';
import { EASE_EDITORIAL, sectionHeaderVariants } from '../motion/variants';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="theme-surface relative py-20 sm:py-28 bg-[#FAF9F6] dark:bg-[#0D1730] text-[#202633] dark:text-[#E4E7F0] border-t border-[#101B35]/10 dark:border-white/10 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Editorial Intro */}
          <motion.div
            variants={sectionHeaderVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-[#9E7827] dark:text-[#D6B46A] mb-3">
              <span className="h-[1px] w-8 bg-[#B99A59]" />
              <span>Parents &amp; Students Guide</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101B35] dark:text-[#FAF9F6] leading-[1.08]">
              Frequently Asked{' '}
              <span className="italic font-normal text-[#9E7827] dark:text-[#D6B46A]">
                Questions
              </span>
            </h2>
            <p className="mt-4 text-base text-[#202633]/80 dark:text-white/75 leading-relaxed">
              Clear answers about standards, English &amp; Gujarati mediums, NEET/JEE/GUJCET
              coaching, weekly tests, and booking your 2 Free Demo Classes.
            </p>
          </motion.div>

          {/* Hairline Editorial Accordion */}
          <div className="lg:col-span-7 border-y border-[#101B35]/12 dark:border-white/12 divide-y divide-[#101B35]/12 dark:divide-white/12">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.48, delay: idx * 0.03, ease: EASE_EDITORIAL }}
                  className="transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-serif-display text-sm font-bold shrink-0 ${
                          isOpen
                            ? 'text-[#B99A59] dark:text-[#D6B46A]'
                            : 'text-[#101B35]/35 dark:text-white/35'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-serif-display text-lg sm:text-xl font-semibold transition-colors ${
                          isOpen
                            ? 'text-[#101B35] dark:text-[#D6B46A]'
                            : 'text-[#101B35] dark:text-[#FAF9F6] group-hover:text-[#244B91] dark:group-hover:text-[#D6B46A]'
                        }`}
                      >
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`h-8 w-8 rounded-full shrink-0 flex items-center justify-center transition-colors ${
                        isOpen
                          ? 'bg-[#101B35] dark:bg-[#D6B46A] text-[#D6B46A] dark:text-[#101B35]'
                          : 'bg-white dark:bg-white/8 text-[#101B35] dark:text-white border border-[#101B35]/15 dark:border-white/15'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <div className="pl-8 sm:pl-10 pr-4 pb-6 text-sm sm:text-base leading-relaxed text-[#202633]/85 dark:text-white/80">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/instituteData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="relative py-20 sm:py-28 bg-[#FAF9F6] text-[#202633] scroll-mt-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#244B91] mb-3">
            Parents &amp; Students Guide
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101B35]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-[#202633]/80">
            Clear answers about standards, mediums, competitive preparation, weekly tests, and
            booking your 2 Free Demo Classes.
          </p>
        </motion.div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.04 }}
                className={`rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? 'bg-white border-[#244B91]/30 shadow-[0_14px_35px_rgba(16,27,53,0.07)]'
                    : 'bg-white/75 border-[#101B35]/10 hover:border-[#101B35]/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-7 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-serif-display text-lg sm:text-xl font-semibold text-[#101B35]">
                    {item.question}
                  </span>
                  <span
                    className={`h-8 w-8 rounded-full shrink-0 flex items-center justify-center transition-colors ${
                      isOpen
                        ? 'bg-[#101B35] text-[#D6B46A]'
                        : 'bg-[#FAF9F6] text-[#101B35] border border-[#101B35]/15'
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
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-7 pb-6 pt-1 text-sm sm:text-base leading-relaxed text-[#202633]/85 border-t border-[#101B35]/6">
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
    </section>
  );
}

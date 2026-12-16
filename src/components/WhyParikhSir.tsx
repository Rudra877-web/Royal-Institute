import { motion } from 'framer-motion';
import { WHY_PARIKH_PILLARS } from '../data/instituteData';

export function WhyParikhSir() {
  return (
    <section className="relative py-20 sm:py-28 bg-[#101B35] text-white overflow-hidden">
      {/* Ambient lighting */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-[#D6B46A]/45 to-transparent" />
      <div className="pointer-events-none absolute top-24 right-[-120px] h-96 w-96 rounded-full bg-[#244B91]/35 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#D6B46A] mb-3">
              The Parikh Sir Advantage
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FAF9F6] leading-[1.14]">
              Why Families Trust Parikh Sir &amp; Royal Institute
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 text-sm sm:text-base text-white/75 leading-relaxed"
          >
            Every batch combines 26+ years of classroom mastery since 2000 with disciplined daily
            practice, Sunday evaluations, and transparent parent communication.
          </motion.p>
        </div>

        {/* Custom Architectural Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {WHY_PARIKH_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              className="group relative rounded-2xl border border-white/12 bg-white/[0.035] p-6 hover:bg-white/[0.07] hover:border-[#D6B46A]/45 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="font-serif-display text-2xl font-semibold text-[#D6B46A]">
                    {pillar.num}
                  </span>
                  <span className="rounded-md bg-[#244B91]/45 border border-white/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#FAF9F6]/90">
                    {pillar.metric}
                  </span>
                </div>
                <h3 className="font-serif-display text-xl font-semibold text-white group-hover:text-[#D6B46A] transition-colors">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">{pillar.detail}</p>
              </div>

              <div className="mt-6 h-[2px] w-10 bg-[#D6B46A]/40 group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

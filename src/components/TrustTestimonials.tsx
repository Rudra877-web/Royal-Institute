import { motion } from 'framer-motion';
import { ShieldCheck, School, MessageSquareHeart, ArrowUpRight } from 'lucide-react';
import { PARIKH_CONTACT, buildWhatsAppUrl } from '../data/instituteData';
import { EASE_EDITORIAL, sectionHeaderVariants } from '../motion/variants';

const VERIFIED_SCHOOLS = [
  'Earth School',
  'N.M. School',
  'Saraswati School',
  'Maniprabhu School',
  'Swastik School',
  'Hiramani School',
  'Manikrupa School',
];

export function TrustTestimonials() {
  const feedbackMessage =
    'Hello Parikh Sir, I would like to share my experience / testimonial as a parent or student of Royal Institute: ';

  return (
    <section className="theme-surface relative py-20 sm:py-24 bg-[#F7F4EC] dark:bg-[#091124] text-[#202633] dark:text-[#E4E7F0] border-t border-[#101B35]/10 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            variants={sectionHeaderVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#244B91] dark:text-[#D6B46A]">
              <ShieldCheck className="w-4 h-4 text-[#D6B46A]" />
              <span>Parent Trust &amp; School Reach</span>
            </span>

            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#101B35] dark:text-[#FAF9F6] leading-tight">
              Trusted Across Chandkheda, Motera &amp; Sabarmati Families Since 2000
            </h2>

            <p className="text-base text-[#202633]/80 dark:text-white/75 leading-relaxed">
              We publish only verified student achievements and authentic marksheets—never
              fabricated testimonials. Families choose Parikh Sir for transparent weekly WhatsApp
              reporting, disciplined small batches, and consistent school-rank performance across
              institutions in North Ahmedabad.
            </p>

            <div className="theme-surface rounded-2xl bg-white dark:bg-[#121F3D] p-5 sm:p-6 border border-[#101B35]/10 dark:border-white/10 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#101B35] dark:text-[#D6B46A] mb-3.5">
                <School className="w-4 h-4 text-[#244B91] dark:text-[#D6B46A]" />
                <span>Schools Represented on Our 2024–2026 Merit Boards</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {VERIFIED_SCHOOLS.map((school) => (
                  <span
                    key={school}
                    className="rounded-lg bg-[#FAF9F6] dark:bg-[#0D1730] border border-[#101B35]/10 dark:border-white/12 px-3 py-1.5 text-xs font-semibold text-[#101B35] dark:text-white"
                  >
                    {school}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_EDITORIAL }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl bg-[#101B35] dark:bg-[#121F3D] text-white p-7 sm:p-8 border border-[#D6B46A]/40 shadow-[0_24px_60px_rgba(16,27,53,0.18)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="h-11 w-11 rounded-2xl bg-[#D6B46A]/15 border border-[#D6B46A]/40 flex items-center justify-center text-[#D6B46A] mb-5">
                <MessageSquareHeart className="w-5 h-5" />
              </div>

              <h3 className="font-serif-display text-2xl font-semibold text-white">
                Parent &amp; Student Voices
              </h3>
              <p className="mt-3 text-sm text-white/80 leading-relaxed">
                Verified parent and alumni testimonials are published directly after confirmation.
                Are you a Royal Institute parent, student, or alumnus from 2000–2026? Share your
                authentic experience directly with Parikh Sir.
              </p>

              <div className="mt-6 rounded-2xl bg-white/[0.05] border border-white/10 p-4 text-xs text-white/75 space-y-1.5">
                <div className="font-semibold text-[#D6B46A]">Our Verification Standard</div>
                <p>
                  Every published result card, mark, and parent note on this platform reflects
                  real classroom outcomes from Royal Institute batches.
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(PARIKH_CONTACT.whatsappRaw, feedbackMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D6B46A] to-[#C29B48] text-[#101B35] px-5 py-3.5 text-sm font-bold hover:brightness-105 transition-all"
              >
                <span>Submit Verified Parent / Student Feedback</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

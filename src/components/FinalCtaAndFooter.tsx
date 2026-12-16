import { motion } from 'framer-motion';
import { Phone, MessageCircle, Sparkles, MapPin, ArrowUp } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';
import {
  BRANCH_LOCATIONS,
  PARIKH_CONTACT,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../data/instituteData';
import { EASE_EDITORIAL, sectionHeaderVariants } from '../motion/variants';

interface FinalCtaAndContactProps {
  onBookDemo: () => void;
}

export function AdmissionAndFinalCta({ onBookDemo }: FinalCtaAndContactProps) {
  return (
    <>
      {/* Embedded Admission Enquiry Section */}
      <section
        id="contact"
        className="theme-surface relative py-20 sm:py-28 bg-[#F7F4EC] dark:bg-[#091124] text-[#202633] dark:text-[#E4E7F0] border-t border-[#101B35]/10 dark:border-white/10 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <motion.div
              variants={sectionHeaderVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="lg:col-span-5 space-y-6"
            >
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#244B91] dark:text-[#D6B46A]">
                Admissions &amp; Free Demo
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#101B35] dark:text-[#FAF9F6] leading-tight">
                Speak Directly With Parikh Sir
              </h2>
              <p className="text-base text-[#202633]/80 dark:text-white/75 leading-relaxed">
                Submit your student details to schedule 2 Free Demo Classes or inquire about batch
                timings at Orange Mall (Chandkheda) and Urja Complex (Motera).
              </p>

              <div className="theme-surface rounded-2xl bg-white dark:bg-[#121F3D] border border-[#101B35]/10 dark:border-white/10 p-5 space-y-4 shadow-xs">
                <div className="flex items-center gap-3.5">
                  <img
                    src="/assets/pic.Ch/Sir/Parikh Sir.png"
                    alt="Parikh Sir"
                    className="h-14 w-14 rounded-xl object-cover object-top border border-[#D6B46A]/55"
                    loading="lazy"
                  />
                  <div>
                    <div className="font-serif-display text-lg font-semibold text-[#101B35] dark:text-white">
                      Parikh Sir ({PARIKH_CONTACT.credentials})
                    </div>
                    <div className="text-xs font-medium text-[#244B91] dark:text-[#D6B46A]">
                      Founder &amp; Senior Teacher • Since 2000
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  <a
                    href={PARIKH_CONTACT.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FAF9F6] dark:bg-white/6 border border-[#101B35]/15 dark:border-white/15 px-4 py-3 text-sm font-semibold text-[#101B35] dark:text-white hover:border-[#244B91] dark:hover:border-[#D6B46A] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#244B91] dark:text-[#D6B46A]" />
                    <span>{PARIKH_CONTACT.phoneDisplay}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(PARIKH_CONTACT.whatsappRaw, WHATSAPP_MESSAGES.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-3 text-sm font-semibold text-white hover:bg-[#166534] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Chat</span>
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.72, delay: 0.08, ease: EASE_EDITORIAL }}
              className="theme-surface lg:col-span-7 rounded-3xl bg-white dark:bg-[#121F3D] border border-[#101B35]/10 dark:border-white/10 p-6 sm:p-9 shadow-[0_20px_55px_rgba(16,27,53,0.08)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
            >
              <div className="mb-6">
                <h3 className="font-serif-display text-2xl font-semibold text-[#101B35] dark:text-white">
                  Admission &amp; Demo Enquiry Form
                </h3>
                <p className="text-xs sm:text-sm text-[#202633]/75 dark:text-white/70 mt-1">
                  All enquiries go straight to Parikh Sir’s verified WhatsApp (
                  {PARIKH_CONTACT.phoneDisplay}).
                </p>
              </div>
              <AdmissionForm mode="admission" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final Cinematic Conversion Section */}
      <section className="relative py-24 sm:py-32 bg-[#101B35] dark:bg-[#070E1F] text-white overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="animate-ambient-drift absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-[#244B91]/45 blur-[130px]" />
          <div className="absolute -bottom-28 right-1/4 h-80 w-80 rounded-full bg-[#D6B46A]/20 blur-[130px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D6B46A]/45 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B46A] mb-6">
              Admissions Open • English &amp; Gujarati Medium
            </span>

            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FAF9F6] leading-[1.1]">
              Your Academic Journey Starts Here.
            </h2>

            <p className="mt-5 text-base sm:text-xl text-white/80 font-light max-w-2xl mx-auto">
              Experience the difference of conceptual learning and personal mentorship.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
              <button
                type="button"
                onClick={onBookDemo}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#D6B46A] to-[#C29B48] px-8 py-4 text-sm sm:text-base font-bold text-[#101B35] shadow-[0_14px_40px_rgba(214,180,106,0.4)] hover:brightness-105 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Book 2 Free Demo Classes</span>
              </button>

              <a
                href={buildWhatsAppUrl(PARIKH_CONTACT.whatsappRaw, WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/8 px-8 py-4 text-sm sm:text-base font-semibold text-white hover:bg-white/15 hover:border-[#D6B46A]/65 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#D6B46A]" />
                <span>Contact Parikh Sir</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Premium Footer */}
      <footer className="bg-[#091124] dark:bg-[#050A17] text-white/80 border-t border-white/10 pt-16 pb-24 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-white p-1">
                  <img
                    src="/assets/LOGO/logo_transparent.png"
                    alt="Royal Institute Logo"
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div>
                  <div className="font-serif-display text-xl font-bold text-white">
                    ROYAL INSTITUTE
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#D6B46A]">
                    Parikh Sir • Since 2000
                  </div>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-white/70">
                Founded in 2000 by Parikh Sir ({PARIKH_CONTACT.credentials}), empowering Science
                Stream (Std. 11th–12th) and Foundation (Std. 6th–10th) students across Chandkheda
                &amp; Motera, Ahmedabad.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={PARIKH_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#D6B46A] transition-colors"
                >
                  Instagram {PARIKH_CONTACT.instagramHandle}
                </a>
                <a
                  href={PARIKH_CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#D6B46A] transition-colors"
                >
                  Facebook
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D6B46A]">
                Explore
              </h4>
              <ul className="space-y-2 text-sm">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'About Parikh Sir', href: '#legacy' },
                  { label: 'Courses', href: '#programs' },
                  { label: 'Results', href: '#results' },
                  { label: 'Gallery', href: '#gallery' },
                  { label: 'FAQ', href: '#faq' },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/75 hover:text-[#D6B46A] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D6B46A]">
                Academic Programs
              </h4>
              <ul className="space-y-2 text-sm text-white/75">
                <li>11th–12th Science (NEET • JEE • GUJCET • Board)</li>
                <li>6th–10th Foundation (Maths &amp; Science)</li>
                <li>English Medium &amp; Gujarati Medium</li>
                <li>Daily DPP &amp; Weekly Sunday OMR Tests</li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D6B46A]">
                Campuses &amp; Contact
              </h4>
              <div className="space-y-2.5 text-xs leading-relaxed text-white/75">
                {BRANCH_LOCATIONS.map((b) => (
                  <div key={b.id} className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#D6B46A] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">{b.name}:</strong> {b.addressLines[0]}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-2 flex flex-col gap-1.5 text-sm">
                <a
                  href={PARIKH_CONTACT.phoneHref}
                  className="font-semibold text-white hover:text-[#D6B46A] transition-colors"
                >
                  Call Parikh Sir: {PARIKH_CONTACT.phoneDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl(PARIKH_CONTACT.whatsappRaw, WHATSAPP_MESSAGES.demo)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#4ADE80] hover:underline"
                >
                  WhatsApp for 2 Free Demo Classes →
                </a>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <p>© 2000–2026 Royal Institute • Parikh Sir. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span>Chandkheda &amp; Motera, Ahmedabad, Gujarat</span>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold text-[#F5D77A] hover:bg-[#D4AF37] hover:text-[#101B35] transition-colors cursor-pointer"
                aria-label="Back to top"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mt-8 pt-4 border-t border-white/6 text-center font-serif-display text-[clamp(2rem,7.5vw,5.8rem)] font-bold tracking-[0.12em] leading-none bg-gradient-to-b from-white/[0.12] via-[#D4AF37]/[0.08] to-transparent bg-clip-text text-transparent select-none"
          >
            ROYAL INSTITUTE
          </div>
        </div>
      </footer>
    </>
  );
}

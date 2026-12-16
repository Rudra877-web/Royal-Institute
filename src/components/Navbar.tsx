import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Sparkles } from 'lucide-react';
import { PARIKH_CONTACT } from '../data/instituteData';

interface NavbarProps {
  onBookDemo: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Parikh Sir', href: '#legacy', id: 'legacy' },
  { label: 'Courses', href: '#programs', id: 'programs' },
  { label: 'Results', href: '#results', id: 'results' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function Navbar({ onBookDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: link.id, top: Math.abs(rect.top - 120) };
      });

      const closest = offsets.reduce((prev, curr) => (curr.top < prev.top ? curr : prev));
      if (closest.top < 800) {
        setActiveId(closest.id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-2.5 px-3 sm:px-6' : 'py-4 px-3 sm:px-8'
        }`}
      >
        <div
          className={`mx-auto max-w-7xl flex items-center justify-between rounded-2xl transition-all duration-500 px-4 sm:px-6 py-2.5 ${
            scrolled
              ? 'bg-[#FAF9F6]/92 backdrop-blur-xl shadow-[0_12px_40px_rgba(16,27,53,0.12)] border border-[#101B35]/10 text-[#101B35]'
              : 'bg-[#101B35]/45 backdrop-blur-md border border-white/15 text-white'
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Royal Institute Home"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 p-1 shadow-sm ring-1 ring-[#D6B46A]/40 transition-transform duration-300 group-hover:scale-105">
              <img
                src="/assets/LOGO/logo_transparent.png"
                alt="Royal Institute Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span
                className={`font-serif-display text-sm sm:text-lg font-bold tracking-wide leading-tight whitespace-nowrap ${
                  scrolled ? 'text-[#101B35]' : 'text-white'
                }`}
              >
                ROYAL INSTITUTE
              </span>
              <span
                className={`text-[9.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.2em] font-medium whitespace-nowrap ${
                  scrolled ? 'text-[#244B91]' : 'text-[#D6B46A]'
                }`}
              >
                Parikh Sir • Since 2000
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-xl transition-colors duration-200 ${
                    scrolled
                      ? isActive
                        ? 'text-[#101B35]'
                        : 'text-[#202633]/75 hover:text-[#101B35]'
                      : isActive
                        ? 'text-white'
                        : 'text-white/75 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className={`absolute inset-0 rounded-xl -z-10 ${
                        scrolled
                          ? 'bg-[#101B35]/8 border border-[#D6B46A]/40'
                          : 'bg-white/12 border border-[#D6B46A]/40'
                      }`}
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTAs & Single Responsive Menu Trigger */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href={PARIKH_CONTACT.phoneHref}
              className={`hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                scrolled
                  ? 'text-[#101B35] hover:bg-[#101B35]/5'
                  : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-[#D6B46A]" />
              <span>{PARIKH_CONTACT.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={onBookDemo}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-[#D6B46A] to-[#C29B48] text-[#101B35] text-xs sm:text-sm font-bold sm:font-semibold whitespace-nowrap shadow-[0_6px_24px_rgba(214,180,106,0.35)] hover:shadow-[0_8px_28px_rgba(214,180,106,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 hidden sm:inline" />
              <span className="sm:hidden">Free Demo</span>
              <span className="hidden sm:inline">Book Free Demo</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden p-2 rounded-xl transition-colors cursor-pointer ${
                scrolled ? 'text-[#101B35] hover:bg-[#101B35]/8' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#101B35]/70 backdrop-blur-md"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto h-full w-[84%] max-w-sm bg-[#101B35] text-white border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl"
              aria-label="Mobile Navigation Drawer"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-white p-1">
                      <img
                        src="/assets/LOGO/logo_transparent.png"
                        alt="Royal Institute"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="font-serif-display font-bold text-base">ROYAL INSTITUTE</div>
                      <div className="text-[11px] text-[#D6B46A] tracking-wider uppercase">
                        Parikh Sir • Since 2000
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                    aria-label="Close Navigation Menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1.5">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.a
                      key={link.id}
                      href={link.href}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + idx * 0.04 }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className={`px-4 py-3.5 rounded-xl text-base font-medium transition-colors flex items-center justify-between ${
                        activeId === link.id
                          ? 'bg-white/10 text-[#D6B46A] border border-[#D6B46A]/30'
                          : 'text-white/85 hover:bg-white/5'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-xs text-white/40">0{idx + 1}</span>
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-white/10 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookDemo();
                  }}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#D6B46A] to-[#C29B48] text-[#101B35] font-bold text-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Book 2 Free Demo Classes</span>
                </button>
                <a
                  href={PARIKH_CONTACT.phoneHref}
                  className="w-full py-3 px-4 rounded-xl border border-white/15 bg-white/5 text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D6B46A]" />
                  <span>Call Parikh Sir: {PARIKH_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

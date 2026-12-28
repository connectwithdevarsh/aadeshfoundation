import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Globe,
  HeartPulse,
  Menu,
  Phone,
  ShieldAlert,
  Stethoscope,
  Utensils,
  X,
} from 'lucide-react';
import { FOUNDATION_INFO } from '../../data/foundationData';
import { LANGUAGE_OPTIONS, useTranslation } from '../../i18n';
import type { MissionArea } from '../../types/foundation';
import { BrandLogo } from '../common/BrandLogo';

const MISSION_IDS: MissionArea['id'][] = [
  'hungry-relief',
  'social-welfare',
  'healthcare',
  'kidney-awareness',
];

const missionIcons: Record<MissionArea['id'], typeof Utensils> = {
  'hungry-relief': Utensils,
  'social-welfare': HeartPulse,
  healthcare: Stethoscope,
  'kidney-awareness': ShieldAlert,
};

export function PublicNavbar() {
  const { language, setLanguage, t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileWorkOpen, setMobileWorkOpen] = useState(false);
  const megaContainerRef = useRef<HTMLDivElement | null>(null);
  const langContainerRef = useRef<HTMLDivElement | null>(null);
  const { pathname } = useLocation();

  const navItems = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.about, href: '/about' },
    { label: t.nav.ourWork, href: '/our-work', hasMegaMenu: true },
    { label: t.nav.campaigns, href: '/campaigns' },
    { label: t.nav.ourImpact, href: '/impact' },
    { label: t.nav.getInvolved, href: '/get-involved' },
    { label: t.nav.contact, href: '/contact' },
  ];

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
    setLangMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setLangMenuOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        megaContainerRef.current &&
        !megaContainerRef.current.contains(e.target as Node)
      ) {
        setMegaOpen(false);
      }
      if (
        langContainerRef.current &&
        !langContainerRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isWorkActive = pathname.startsWith('/our-work');
  const currentLangObj =
    LANGUAGE_OPTIONS.find((l) => l.code === language) ?? LANGUAGE_OPTIONS[0];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#0D6E6E]/12 bg-white/95 shadow-sm shadow-[#0D6E6E]/6 backdrop-blur-md'
          : 'border-b border-[#0D6E6E]/8 bg-[#F9FCFB]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-[1260px] items-center justify-between gap-1.5 px-4 py-3 sm:gap-3 sm:px-6 xl:px-8">
        <Link
          to="/"
          aria-label={t.common.brandName}
          className="group shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D6E6E]"
        >
          <BrandLogo variant="on-light" size="md" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {navItems.map((item) => {
            if (item.hasMegaMenu) {
              return (
                <div
                  key={item.href}
                  ref={megaContainerRef}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <div
                    className={`relative flex items-center rounded-full transition-colors ${
                      isWorkActive
                        ? 'text-[#0D6E6E]'
                        : 'text-[#425855] hover:bg-[#E5F6EE]/70 hover:text-[#0D6E6E]'
                    }`}
                  >
                    {isWorkActive && (
                      <motion.span
                        layoutId="desktop-nav-active"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#E5F6EE] ring-1 ring-[#0D6E6E]/18"
                      />
                    )}
                    <Link
                      to={item.href}
                      className="relative z-10 inline-flex items-center rounded-l-full py-2 pl-2.5 pr-1 text-[0.84rem] font-semibold whitespace-nowrap xl:pl-3.5 xl:text-[0.9rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={megaOpen}
                      aria-haspopup="true"
                      aria-label={t.nav.toggleSubmenu}
                      onClick={() => setMegaOpen((prev) => !prev)}
                      className="relative z-10 inline-flex h-8 w-6 cursor-pointer items-center justify-center rounded-r-full pr-1 text-current hover:text-[#0D6E6E] focus-visible:outline-2 focus-visible:outline-[#0D6E6E]"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          megaOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Mega Menu Dropdown */}
                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: shouldReduceMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-full left-1/2 z-50 mt-2.5 w-[610px] -translate-x-1/2 rounded-[24px] border border-[#0D6E6E]/15 bg-white p-5 text-[#0D2622] shadow-2xl"
                      >
                        <div className="mb-3 flex items-center justify-between border-b border-[#0D6E6E]/10 pb-3">
                          <div>
                            <p className="font-display text-xs font-bold tracking-wider text-[#0D6E6E] uppercase">
                              {t.nav.megaEyebrow}
                            </p>
                            <p className="text-xs text-[#526360]">
                              {t.nav.megaSub}
                            </p>
                          </div>
                          <Link
                            to="/our-work"
                            onClick={() => setMegaOpen(false)}
                            className="inline-flex items-center gap-1 rounded-full bg-[#0D6E6E] px-3.5 py-1.5 font-display text-xs font-bold text-white transition-colors hover:bg-[#095555]"
                          >
                            <span>{t.nav.viewAllWork}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          {MISSION_IDS.map((id) => {
                            const Icon = missionIcons[id];
                            const m = t.missions.items[id];
                            const isSubActive = pathname === `/our-work/${id}`;
                            return (
                              <Link
                                key={id}
                                to={`/our-work/${id}`}
                                onClick={() => setMegaOpen(false)}
                                className={`group flex items-start gap-3 rounded-2xl border p-3 transition-all ${
                                  isSubActive
                                    ? 'border-[#0D6E6E] bg-[#E5F6EE]'
                                    : 'border-[#0D6E6E]/10 bg-[#FBFDFC] hover:border-[#0D6E6E]/40 hover:bg-[#E5F6EE]/60'
                                }`}
                              >
                                <span
                                  className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                                    isSubActive
                                      ? 'bg-[#0D6E6E] text-white'
                                      : 'bg-[#E5F6EE] text-[#0D6E6E] group-hover:bg-[#0D6E6E] group-hover:text-white'
                                  }`}
                                >
                                  <Icon className="h-4 w-4" />
                                </span>
                                <div className="min-w-0">
                                  <p className="font-display text-sm font-bold text-[#0D2622]">
                                    {m.title}
                                  </p>
                                  <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-[#526360]">
                                    {m.tagline}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>

                        <div className="mt-3 flex items-center justify-between rounded-xl bg-[#E5F6EE]/75 px-4 py-2.5 text-xs">
                          <span className="font-semibold text-[#0D2622]">
                            {t.nav.megaExplore}
                          </span>
                          <div className="flex items-center gap-3.5 font-display font-bold text-[#0D6E6E]">
                            <Link
                              to="/stories"
                              onClick={() => setMegaOpen(false)}
                              className="hover:text-[#074444]"
                            >
                              {t.nav.stories}
                            </Link>
                            <Link
                              to="/faq"
                              onClick={() => setMegaOpen(false)}
                              className="hover:text-[#074444]"
                            >
                              {t.nav.faq}
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === '/'}
                className={({ isActive }) =>
                  `relative rounded-full px-2.5 py-2 text-[0.84rem] font-semibold whitespace-nowrap transition-colors xl:px-3.5 xl:text-[0.9rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] ${
                    isActive
                      ? 'text-[#0D6E6E] font-bold'
                      : 'text-[#425855] hover:bg-[#E5F6EE]/70 hover:text-[#0D6E6E]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="desktop-nav-active"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#E5F6EE] ring-1 ring-[#0D6E6E]/18"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Controls: Language Switcher + HopeRise Teal Donate CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div ref={langContainerRef} className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-haspopup="menu"
              aria-label={t.nav.langLabel}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#0D6E6E]/20 bg-white px-2.5 py-2 font-display text-xs font-bold text-[#0D2622] transition-all hover:border-[#0D6E6E]/45 hover:bg-[#E5F6EE]/60 active:scale-[0.98] sm:px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
            >
              <Globe className="h-3.5 w-3.5 text-[#0D6E6E]" />
              <span className="hidden sm:inline">{currentLangObj.label}</span>
              <span className="sm:hidden">{currentLangObj.short}</span>
              <ChevronDown
                className={`h-3 w-3 text-[#526360] transition-transform duration-200 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 z-50 mt-2 w-40 overflow-hidden rounded-2xl border border-[#0D6E6E]/15 bg-white p-1.5 text-[#0D2622] shadow-xl"
                >
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const active = opt.code === language;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={active}
                        onClick={() => {
                          setLanguage(opt.code);
                          setLangMenuOpen(false);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left font-display text-xs font-bold transition-colors ${
                          active
                            ? 'bg-[#0D6E6E] text-white'
                            : 'text-[#0D2622] hover:bg-[#E5F6EE]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && <Check className="h-3.5 w-3.5 text-[#F09837]" />}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/donate"
            className="hidden items-center gap-1 rounded-full bg-[#0D6E6E] px-4 py-2.5 font-display text-[0.86rem] font-bold whitespace-nowrap text-white shadow-sm shadow-[#0D6E6E]/20 transition-all hover:-translate-y-0.5 hover:bg-[#095555] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] sm:inline-flex xl:px-5 xl:text-[0.9rem]"
          >
            <span>{t.nav.donateNow}</span>
            <ChevronRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#0D6E6E]/20 bg-white text-[#0D6E6E] transition-colors hover:bg-[#E5F6EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[84vh] overflow-y-auto border-t border-[#0D6E6E]/12 bg-white lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-[1220px] flex-col gap-1 px-4 py-5 sm:px-8"
            >
              <div
                role="group"
                aria-label={t.nav.langLabel}
                className="mb-3 grid grid-cols-3 gap-1.5 rounded-2xl bg-[#E5F6EE] p-1.5"
              >
                {LANGUAGE_OPTIONS.map((opt) => {
                  const active = opt.code === language;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setLanguage(opt.code)}
                      className={`cursor-pointer rounded-xl py-2 font-display text-xs font-bold transition-colors ${
                        active
                          ? 'bg-[#0D6E6E] text-white'
                          : 'text-[#0D2622] hover:bg-white/70'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {navItems.map((item) => {
                if (item.hasMegaMenu) {
                  return (
                    <div key={item.href} className="rounded-xl bg-[#F6FAF8]">
                      <div className="flex items-center justify-between">
                        <NavLink
                          to={item.href}
                          className={({ isActive }) =>
                            `flex-1 px-4 py-3 font-display text-base font-semibold ${
                              isActive ? 'text-[#0D6E6E]' : 'text-[#0D2622]'
                            }`
                          }
                        >
                          {item.label}
                        </NavLink>
                        <button
                          type="button"
                          onClick={() => setMobileWorkOpen((prev) => !prev)}
                          aria-expanded={mobileWorkOpen}
                          aria-label={t.nav.toggleSubmenu}
                          className="mr-2 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#0D6E6E] hover:bg-[#E5F6EE]"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              mobileWorkOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>
                      <AnimatePresence initial={false}>
                        {mobileWorkOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden border-t border-[#0D6E6E]/10"
                          >
                            <div className="flex flex-col gap-1 px-4 py-2.5">
                              {MISSION_IDS.map((id) => (
                                <Link
                                  key={id}
                                  to={`/our-work/${id}`}
                                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#425855] hover:bg-[#E5F6EE] hover:text-[#0D6E6E]"
                                >
                                  {t.missions.items[id].title}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    end={item.href === '/'}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 font-display text-base font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#E5F6EE] text-[#0D6E6E]'
                          : 'text-[#0D2622] hover:bg-[#F6FAF8]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              })}

              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#0D6E6E]/10 pt-3 text-center text-xs font-semibold text-[#0D6E6E]">
                <Link
                  to="/stories"
                  className="rounded-xl bg-[#F6FAF8] py-2.5 hover:bg-[#E5F6EE]"
                >
                  {t.nav.stories}
                </Link>
                <Link
                  to="/faq"
                  className="rounded-xl bg-[#F6FAF8] py-2.5 hover:bg-[#E5F6EE]"
                >
                  {t.nav.faq}
                </Link>
              </div>

              <div className="mt-3 flex flex-col gap-3 border-t border-[#0D6E6E]/10 pt-4">
                <Link
                  to="/donate"
                  className="w-full rounded-full bg-[#0D6E6E] px-5 py-3 text-center font-display text-base font-bold text-white shadow-sm"
                >
                  {t.nav.donateNow}
                </Link>
                <a
                  href={`tel:${FOUNDATION_INFO.founderPhoneRaw}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0D6E6E]/20 bg-[#F6FAF8] px-5 py-2.5 text-sm font-semibold text-[#0D2622]"
                >
                  <Phone className="h-4 w-4 text-[#0D6E6E]" />
                  <span>{FOUNDATION_INFO.founderPhoneDisplay}</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

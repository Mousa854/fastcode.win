import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface NavbarProps {
  onContactClick: () => void;
  onOpenSecretAdmin?: () => void;
}

const NAV_LINKS = [
  { label: 'الرئيسية', href: '#top' },
  { label: 'رسالتنا ورؤيتنا', href: '#mission' },
  { label: 'استعراض المشاريع', href: '#showcase' },
  { label: 'تواصل معي', href: '#contact' },
];

const LOGO_SRC = '/assets/fastcode-logo.webp';
const MAX_LOGO_RETRIES = 2;

export default function Navbar({ onContactClick, onOpenSecretAdmin }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#top');
  const [logoStatus, setLogoStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [logoRetry, setLogoRetry] = useState(0);
  const logoClicksRef = useRef<number[]>([]);
  const logoImgRef = useRef<HTMLImageElement | null>(null);
  const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const logoSrc = logoRetry > 0 ? `${LOGO_SRC}?retry=${logoRetry}` : LOGO_SRC;

  useEffect(() => {
    const img = logoImgRef.current;
    if (!img) return;

    if (img.complete) {
      const raf = requestAnimationFrame(() => {
        if (img.naturalWidth > 0) {
          setLogoStatus('loaded');
        } else {
          setLogoStatus('error');
        }
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [logoSrc]);

  useEffect(() => {
    const handleOnline = () => {
      if (logoStatus === 'error') {
        setLogoStatus('loading');
        setLogoRetry((prev) => prev + 1);
      }
    };
    window.addEventListener('online', handleOnline);
    return () => {
      window.removeEventListener('online', handleOnline);
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
    };
  }, [logoStatus]);

  const handleLogoLoad = () => {
    if (retryTimerRef.current) {
      clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
    setLogoStatus('loaded');
  };

  const handleLogoError = () => {
    if (logoRetry < MAX_LOGO_RETRIES && typeof navigator !== 'undefined' && navigator.onLine !== false) {
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
      const delay = logoRetry === 0 ? 1500 : 4000;
      setLogoStatus('loading');
      retryTimerRef.current = setTimeout(() => {
        setLogoRetry((prev) => prev + 1);
      }, delay);
      return;
    }
    setLogoStatus('error');
  };

  const registerLogoTap = (e: React.SyntheticEvent) => {
    const now = Date.now();
    // Keep clicks/taps within the last 1400ms
    const recent = logoClicksRef.current.filter((t) => now - t < 1400);
    recent.push(now);
    logoClicksRef.current = recent;

    if (recent.length >= 3) {
      e.preventDefault();
      e.stopPropagation();
      logoClicksRef.current = [];
      if (onOpenSecretAdmin) {
        onOpenSecretAdmin();
      }
    }
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    registerLogoTap(e);
  };

  const handleLogoTouch = (e: React.TouchEvent) => {
    registerLogoTap(e);
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLockRef = useRef<{ href: string; targetY: number; until: number } | null>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const getSections = () =>
      NAV_LINKS.map((link) => ({
        href: link.href,
        el: document.getElementById(link.href.slice(1)),
      })).filter((item): item is { href: string; el: HTMLElement } => Boolean(item.el));

    const updateActiveSection = () => {
      rafId = null;
      const sections = getSections();
      if (!sections.length) return;

      const lock = navLockRef.current;
      if (lock) {
        const arrived = Math.abs(window.scrollY - lock.targetY) <= 12;
        if (Date.now() < lock.until && !arrived) {
          setActiveHref((prev) => (prev === lock.href ? prev : lock.href));
          return;
        }
        navLockRef.current = null;
      }

      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      let nextHref = sections[0].href;

      if (scrollY <= 40) {
        nextHref = '#top';
      } else if (scrollY + window.innerHeight >= docHeight - 40) {
        nextHref = sections[sections.length - 1].href;
      } else {
        const scrolledNavHeight = window.innerWidth >= 640 ? 84 : 68;
        const probeY = scrolledNavHeight + Math.min(window.innerHeight * 0.22, 160);

        for (const section of sections) {
          if (section.el.getBoundingClientRect().top <= probeY) {
            nextHref = section.href;
          }
        }
      }

      setActiveHref((prev) => (prev === nextHref ? prev : nextHref));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    const unlockNav = () => {
      navLockRef.current = null;
    };

    const handleHashChange = () => {
      unlockNav();
      scheduleUpdate();
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('wheel', unlockNav, { passive: true });
    window.addEventListener('touchstart', unlockNav, { passive: true });
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('wheel', unlockNav);
      window.removeEventListener('touchstart', unlockNav);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const handleNavClick = (href: string, e?: React.MouseEvent) => {
    setMobileMenuOpen(false);
    if (href.startsWith('#')) {
      const targetId = href.slice(1);
      if (targetId === 'top') {
        e?.preventDefault();
        navLockRef.current = { href: '#top', targetY: 0, until: Date.now() + 900 };
        setActiveHref('#top');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (typeof window !== 'undefined') {
          window.history.pushState(null, '', href);
        }
        return;
      }
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e?.preventDefault();
        const scrolledNavHeight = window.innerWidth >= 640 ? 84 : 68;
        const targetTop = Math.max(
          0,
          Math.round(targetEl.getBoundingClientRect().top + window.scrollY - scrolledNavHeight),
        );
        navLockRef.current = { href, targetY: targetTop, until: Date.now() + 900 };
        setActiveHref(href);
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
        if (typeof window !== 'undefined') {
          window.history.pushState(null, '', href);
        }
      }
    }
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        isScrolled ? 'py-1.5 sm:py-2.5' : 'py-2 sm:py-3.5',
      )}
    >
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8">
        <div
          className={cn(
            'flex h-14 sm:h-16 items-center justify-between rounded-2xl px-3 transition-all duration-300 sm:px-5',
            isScrolled
              ? 'border border-white/10 bg-[#0A0A0A]/90 shadow-lg shadow-black/50 backdrop-blur-xl'
              : 'border border-white/5 bg-[#0A0A0A]/75 shadow-md shadow-black/30 backdrop-blur-lg sm:border-transparent sm:bg-transparent sm:shadow-none sm:backdrop-blur-none',
          )}
        >
          {/* الشعار */}
          <a
            href="#top"
            onClick={(e) => {
              handleLogoClick(e);
              handleNavClick('#top', e);
            }}
            onTouchEnd={handleLogoTouch}
            className="group flex shrink-0 items-center gap-2 select-none cursor-pointer"
            aria-label="Fast-Code"
          >
            <span
              className="relative inline-flex h-11 sm:h-13 aspect-[877/845] shrink-0 items-center justify-center overflow-hidden rounded-xl"
              aria-busy={logoStatus === 'loading'}
            >
              {logoStatus === 'loading' && (
                <span
                  aria-hidden="true"
                  className="skeleton-shimmer-dark pointer-events-none absolute inset-0 rounded-xl"
                />
              )}
              {logoStatus === 'error' && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl border border-white/10 bg-white/[0.04]"
                />
              )}
              <Image
                ref={logoImgRef}
                src={logoSrc}
                alt="شعار Fast-Code"
                width={256}
                height={247}
                priority
                fetchPriority="high"
                decoding="async"
                onLoad={handleLogoLoad}
                onError={handleLogoError}
                className={cn(
                  'relative z-10 h-full w-full object-contain transition-[opacity,transform] duration-200 ease-out group-hover:scale-105',
                  logoStatus === 'error' ? 'opacity-0' : 'opacity-100',
                )}
              />
            </span>
            <span className="flex shrink-0 flex-col leading-none">
              <span className="whitespace-nowrap font-kufi text-sm sm:text-base font-bold tracking-tight text-white">
                Fast-Code
              </span>
              <span className="mt-1 hidden text-[9px] font-medium tracking-wide text-white sm:block">
                استوديو رقمي
              </span>
            </span>
          </a>

          {/* روابط سطح المكتب */}
          <nav className="hidden items-center gap-1.5 md:flex" aria-label="التنقل الرئيسي">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(link.href, e)}
                  className={cn(
                    'relative inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors',
                    isActive
                      ? 'text-white'
                      : 'text-zinc-300 hover:text-white',
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-l from-purple-400 to-cyan-400"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* الإجراءات */}
          <div className="flex items-center gap-2">
            <button
              onClick={onContactClick}
              className="group relative hidden h-9 shrink-0 items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-xl bg-gradient-to-l from-purple-600 to-cyan-500 px-4 font-kufi text-xs font-bold text-white shadow-lg shadow-purple-900/20 transition-transform hover:scale-[1.03] active:scale-[0.97] lg:inline-flex"
            >
              <span className="relative">ابدأ مشروعك الآن</span>
              <ArrowLeft className="relative size-3.5 transition-transform group-hover:-translate-x-0.5" />
            </button>

            <button
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex size-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white transition-colors hover:bg-white/[0.06] hover:text-white md:hidden"
              aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* قائمة الجوال */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="overflow-hidden md:hidden"
            >
              <div className="mt-2.5 rounded-2xl border border-white/10 bg-[#0A0A0A] p-3.5 shadow-2xl shadow-black/50">
                <nav className="flex flex-col gap-1.5" aria-label="قائمة الجوال">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleNavClick(link.href, e)}
                      className={cn(
                        'flex min-h-[46px] items-center justify-between rounded-xl px-4 py-3 text-sm transition-colors',
                        activeHref === link.href
                          ? 'bg-white/[0.06] text-white'
                          : 'text-zinc-200 hover:bg-white/[0.04] hover:text-white',
                      )}
                    >
                      {link.label}
                      <ArrowLeft className="size-4 opacity-50" />
                    </a>
                  ))}
                </nav>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onContactClick();
                  }}
                  className="mt-3 flex h-12 min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-purple-600 to-cyan-500 font-kufi text-xs font-bold text-white"
                >
                  ابدأ مشروعك الآن
                  <ArrowLeft className="size-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

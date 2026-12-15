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

export default function Navbar({ onContactClick, onOpenSecretAdmin }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#top');
  const [logoLoaded, setLogoLoaded] = useState(false);
  const logoClicksRef = useRef<number[]>([]);
  const logoImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = logoImgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setLogoLoaded(true);
    }
  }, []);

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

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.href.slice(1)),
    ).filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActiveHref(`#${visible.target.id}`);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string, e?: React.MouseEvent) => {
    setMobileMenuOpen(false);
    if (href.startsWith('#')) {
      const targetId = href.slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e?.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
            <span className="relative inline-flex h-10 sm:h-12 w-auto aspect-[877/845] shrink-0 items-center justify-center">
              {!logoLoaded && (
                <span
                  aria-hidden="true"
                  className="skeleton-shimmer pointer-events-none absolute inset-0 rounded-xl opacity-20 border border-white/10 transition-opacity duration-300"
                />
              )}
              <Image
                ref={(node) => {
                  logoImgRef.current = node;
                  if (node?.complete && node.naturalWidth > 0 && !logoLoaded) {
                    setLogoLoaded(true);
                  }
                }}
                src="/assets/fastcode-logo.png"
                alt="شعار Fast-Code"
                width={877}
                height={845}
                loading="lazy"
                decoding="async"
                sizes="(min-width: 640px) 48px, 40px"
                quality={90}
                referrerPolicy="no-referrer"
                onLoad={() => setLogoLoaded(true)}
                onError={() => setLogoLoaded(true)}
                className={cn(
                  'h-10 sm:h-12 w-auto shrink-0 object-contain drop-shadow-[0_4px_12px_rgba(30,64,175,0.4)] transition-[transform,opacity] duration-300 group-hover:scale-105',
                  logoLoaded ? 'opacity-100' : 'opacity-90',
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
          <nav className="hidden items-center gap-1 md:flex" aria-label="التنقل الرئيسي">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(link.href, e)}
                  className={cn(
                    'relative whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-colors',
                    isActive
                      ? 'text-white'
                      : 'text-zinc-300 hover:text-white',
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-l from-purple-400 to-cyan-400"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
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
              className="inline-flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white transition-colors hover:bg-white/[0.06] hover:text-white md:hidden"
              aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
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
              <div className="mt-2 rounded-2xl border border-white/10 bg-[#0A0A0A] p-3 shadow-2xl shadow-black/50">
                <nav className="flex flex-col" aria-label="قائمة الجوال">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleNavClick(link.href, e)}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors',
                        activeHref === link.href
                          ? 'bg-white/[0.06] text-white'
                          : 'text-zinc-200 hover:bg-white/[0.04] hover:text-white',
                      )}
                    >
                      {link.label}
                      <ArrowLeft className="size-3.5 opacity-50" />
                    </a>
                  ))}
                </nav>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onContactClick();
                  }}
                  className="mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-purple-600 to-cyan-500 font-kufi text-xs font-bold text-white"
                >
                  ابدأ مشروعك الآن
                  <ArrowLeft className="size-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

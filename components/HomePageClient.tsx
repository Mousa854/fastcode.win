'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import {
  MissionVisionSkeleton,
  PortfolioSectionSkeleton,
  ContactSectionSkeleton,
  AdminModalSkeleton,
} from '@/components/SectionSkeletons';
import { ScrollProgress } from '@/components/magic/scroll-progress';
const PENDING_ADMIN_REDIRECT_KEY = 'fc_pending_admin_redirect';

// =========================================================================
// Progressive Lazy Loading & Code-Splitting Pipeline
// Priority 1: Hero (bundled eagerly for instantaneous First Contentful Paint)
// Priority 2: MissionVisionSection (loaded first right after Hero mount)
// Priority 3: PortfolioShowcase (loaded next on scroll proximity / idle)
// Priority 4: ContactSection (loaded next on scroll proximity / idle / CTA click)
// =========================================================================

const MissionVisionSection = dynamic(() => import('@/components/MissionVisionSection'), {
  ssr: false,
  loading: () => <MissionVisionSkeleton sectionId="mission" />,
});

const PortfolioShowcase = dynamic(() => import('@/components/PortfolioShowcase'), {
  ssr: false,
  loading: () => <PortfolioSectionSkeleton sectionId="showcase" />,
});

const ContactSection = dynamic(() => import('@/components/ContactSection'), {
  ssr: false,
  loading: () => <ContactSectionSkeleton sectionId="contact" />,
});

// Lazy-load SecretAdminModal strictly on demand (never loaded until opened)
const SecretAdminModal = dynamic(() => import('@/components/SecretAdminModal'), {
  ssr: false,
  loading: () => <AdminModalSkeleton />,
});

export default function HomePage() {
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [hasOpenedAdmin, setHasOpenedAdmin] = useState(false);

  // Progressive Priority Loading States
  const [loadMission, setLoadMission] = useState(false);
  const [loadShowcase, setLoadShowcase] = useState(false);
  const [loadContact, setLoadContact] = useState(false);

  const showcaseContainerRef = useRef<HTMLDivElement | null>(null);
  const contactContainerRef = useRef<HTMLDivElement | null>(null);

  // Handle return from Firebase Google Redirect
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(PENDING_ADMIN_REDIRECT_KEY) === '1') {
        window.sessionStorage.removeItem(PENDING_ADMIN_REDIRECT_KEY);
        queueMicrotask(() => {
          setHasOpenedAdmin(true);
          setIsAdminModalOpen(true);
        });
      }
    } catch {
      // ignore storage access issues
    }
  }, []);

  // Priority-Ordered Staged Loading Orchestration
  useEffect(() => {
    // Stage 2 (Priority 2): Trigger Mission & Vision right after Hero mounts
    const timerMission = setTimeout(() => {
      setLoadMission(true);
    }, 40);

    // If IntersectionObserver is unavailable, load all sequentially in timer callbacks
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      const fallbackTimer = setTimeout(() => {
        setLoadMission(true);
        setLoadShowcase(true);
        setLoadContact(true);
      }, 0);
      return () => {
        clearTimeout(timerMission);
        clearTimeout(fallbackTimer);
      };
    }

    // Scroll Proximity Observer (preload section 400px before reaching it)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const sectionName = entry.target.getAttribute('data-lazy-section');
            if (sectionName === 'showcase') {
              setLoadShowcase(true);
            } else if (sectionName === 'contact') {
              setLoadContact(true);
            }
          }
        }
      },
      { rootMargin: '400px 0px 400px 0px' },
    );

    if (showcaseContainerRef.current) observer.observe(showcaseContainerRef.current);
    if (contactContainerRef.current) observer.observe(contactContainerRef.current);

    // Staged Idle Fallback Pipeline: Ensures sections load in strict priority order
    // Priority: Section 1 Hero (0ms) -> Section 2 Mission (40ms) -> Section 3 Showcase (800ms) -> Section 4 Contact (1600ms)
    const timerShowcase = setTimeout(() => {
      setLoadShowcase(true);
    }, 800);

    const timerContact = setTimeout(() => {
      setLoadContact(true);
    }, 1600);

    return () => {
      clearTimeout(timerMission);
      clearTimeout(timerShowcase);
      clearTimeout(timerContact);
      observer.disconnect();
    };
  }, []);

  const handleOpenSecretAdmin = () => {
    setHasOpenedAdmin(true);
    setIsAdminModalOpen(true);
  };

  const scrollToElementOffset = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return false;
    const navOffset = window.innerWidth >= 640 ? 84 : 72;
    const targetTop = Math.max(
      0,
      Math.round(el.getBoundingClientRect().top + window.scrollY - navOffset),
    );
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
    return true;
  }, []);

  const scrollToContact = useCallback(() => {
    setLoadMission(true);
    setLoadShowcase(true);
    setLoadContact(true);
    if (!scrollToElementOffset('contact')) {
      setTimeout(() => {
        scrollToElementOffset('contact');
      }, 60);
    }
  }, [scrollToElementOffset]);

  const scrollToShowcase = useCallback(() => {
    setLoadMission(true);
    setLoadShowcase(true);
    if (!scrollToElementOffset('showcase')) {
      setTimeout(() => {
        scrollToElementOffset('showcase');
      }, 60);
    }
  }, [scrollToElementOffset]);

  const handleNavigateSection = useCallback((href: string) => {
    if (href === '#mission') {
      setLoadMission(true);
    } else if (href === '#showcase') {
      setLoadMission(true);
      setLoadShowcase(true);
    } else if (href === '#contact') {
      setLoadMission(true);
      setLoadShowcase(true);
      setLoadContact(true);
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#0A0A0A] text-[#F3F4F6] selection:bg-purple-500/30 selection:text-white">
      <ScrollProgress />

      {/* Top Bar Navigation */}
      <Navbar
        onContactClick={scrollToContact}
        onNavigateSection={handleNavigateSection}
        onOpenSecretAdmin={handleOpenSecretAdmin}
      />

      <main className="flex w-full flex-1 flex-col overflow-x-clip">
        {/* 1. First Page / Priority 1: Full-Viewport Hero Section (immediate eager render) */}
        <Hero
          onExploreClick={scrollToShowcase}
          onContactClick={scrollToContact}
        />

        {/* 2. Second Page / Priority 2: Mission, Vision & Pricing Section (رسالتنا ورؤيتنا) */}
        {loadMission ? (
          <MissionVisionSection onContactClick={scrollToContact} />
        ) : (
          <MissionVisionSkeleton sectionId="mission" />
        )}

        {/* 3. Third Page / Priority 3: Portfolio Section (استعراض النماذج) */}
        <div ref={showcaseContainerRef} data-lazy-section="showcase">
          {loadShowcase ? (
            <PortfolioShowcase />
          ) : (
            <PortfolioSectionSkeleton sectionId="showcase" />
          )}
        </div>

        {/* 4. Fourth Page / Priority 4: Minimal High-Converting Contact Section */}
        <div ref={contactContainerRef} data-lazy-section="contact">
          {loadContact ? (
            <ContactSection />
          ) : (
            <ContactSectionSkeleton sectionId="contact" />
          )}
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Secret Admin Panel (Lazy-loaded strictly on demand on triple-click in Navbar) */}
      {(hasOpenedAdmin || isAdminModalOpen) && (
        <SecretAdminModal
          isOpen={isAdminModalOpen}
          onClose={() => setIsAdminModalOpen(false)}
        />
      )}
    </div>
  );
}

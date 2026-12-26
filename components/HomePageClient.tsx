'use client';

import React, { useEffect, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import MissionVisionSection from '@/components/MissionVisionSection';
import PortfolioShowcase from '@/components/PortfolioShowcase';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { AdminModalSkeleton } from '@/components/SectionSkeletons';
import { ScrollProgress } from '@/components/magic/scroll-progress';

const PENDING_ADMIN_REDIRECT_KEY = 'fc_pending_admin_redirect';

// Lazy-load SecretAdminModal strictly on demand (never loaded until opened)
const SecretAdminModal = dynamic(() => import('@/components/SecretAdminModal'), {
  ssr: false,
  loading: () => <AdminModalSkeleton />,
});

export default function HomePage() {
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [hasOpenedAdmin, setHasOpenedAdmin] = useState(false);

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

  const handleOpenSecretAdmin = useCallback(() => {
    setHasOpenedAdmin(true);
    setIsAdminModalOpen(true);
  }, []);

  const scrollToElementOffset = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const navOffset = window.innerWidth >= 640 ? 84 : 72;
    const targetTop = Math.max(
      0,
      Math.round(el.getBoundingClientRect().top + window.scrollY - navOffset),
    );
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  }, []);

  const scrollToContact = useCallback(() => {
    scrollToElementOffset('contact');
  }, [scrollToElementOffset]);

  const scrollToShowcase = useCallback(() => {
    scrollToElementOffset('showcase');
  }, [scrollToElementOffset]);

  return (
    <div className="flex min-h-screen flex-col bg-[#0A0A0A] text-[#F3F4F6] selection:bg-purple-500/30 selection:text-white">
      <ScrollProgress />

      {/* Top Bar Navigation */}
      <Navbar
        onContactClick={scrollToContact}
        onOpenSecretAdmin={handleOpenSecretAdmin}
      />

      <main className="flex w-full flex-1 flex-col overflow-x-clip">
        {/* 1. First Page: Full-Viewport Hero Section */}
        <Hero
          onExploreClick={scrollToShowcase}
          onContactClick={scrollToContact}
        />

        {/* 2. Second Page: Mission, Vision & Pricing Section (رسالتنا ورؤيتنا) */}
        <MissionVisionSection onContactClick={scrollToContact} />

        {/* 3. Third Page: Portfolio Section (استعراض النماذج) */}
        <PortfolioShowcase />

        {/* 4. Fourth Page: Minimal High-Converting Contact Section */}
        <ContactSection />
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

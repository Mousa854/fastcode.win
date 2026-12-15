import React from 'react';
import {
  NavbarSkeleton,
  HeroSkeleton,
  MissionVisionSkeleton,
  PortfolioSectionSkeleton,
  ContactSectionSkeleton,
  FooterSkeleton,
} from '@/components/SectionSkeletons';

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0A0A0A] text-[#F3F4F6]">
      <NavbarSkeleton />
      <main className="flex w-full flex-1 flex-col">
        <HeroSkeleton />
        <MissionVisionSkeleton />
        <PortfolioSectionSkeleton />
        <ContactSectionSkeleton />
      </main>
      <FooterSkeleton />
    </div>
  );
}

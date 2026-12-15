'use client';

import React, { useState, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import SplitShowcase from '@/components/SplitShowcase';
import FilterTabs from '@/components/FilterTabs';
import ProjectCard from '@/components/ProjectCard';
import QuickPreviewModal from '@/components/QuickPreviewModal';
import TechCapabilities from '@/components/TechCapabilities';
import StatsBand from '@/components/StatsBand';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { Project, CategoryType, PROJECTS } from '@/data/projects';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Layers } from 'lucide-react';
import { AnimatedShinyText } from '@/components/magic/animated-shiny-text';
import { ScrollProgress } from '@/components/magic/scroll-progress';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('الكل');
  const [selectedProjectForModal, setSelectedProjectForModal] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [prefilledDesign, setPrefilledDesign] = useState<string>('');

  // Calculate project counts per category
  const projectCounts = useMemo(() => {
    const counts: Record<CategoryType, number> = {
      'الكل': PROJECTS.length,
      'مواقع شركات': 0,
      'متاجر إلكترونية': 0,
      'تطبيقات ذكاء اصطناعي': 0,
      'لوحات تحكم': 0,
    };
    PROJECTS.forEach((p) => {
      if (counts[p.category] !== undefined) {
        counts[p.category] += 1;
      }
    });
    return counts;
  }, []);

  // Filter projects dynamically
  const filteredProjects = useMemo(() => {
    if (activeCategory === 'الكل') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Handler for Quick Preview Modal
  const handleOpenQuickPreview = (project: Project) => {
    setSelectedProjectForModal(project);
    setIsModalOpen(true);
  };

  const handleCloseQuickPreview = () => {
    setIsModalOpen(false);
  };

  // Handler for Requesting Similar Design (auto-fills form and scrolls)
  const handleRequestSimilar = (project: Project) => {
    setIsModalOpen(false);
    setPrefilledDesign(project.title);

    // Smooth scroll to contact section
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Navigation handlers
  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToProjects = () => {
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategoryFromShowcase = (category: CategoryType) => {
    setActiveCategory(category);
    scrollToProjects();
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0A0A0A] text-[#F3F4F6] selection:bg-purple-500/30 selection:text-white">
      <ScrollProgress />

      {/* Top Bar Navigation */}
      <Navbar onContactClick={scrollToContact} />

      <main className="flex w-full flex-1 flex-col">
        {/* 1. Full-Viewport Hero Section */}
        <Hero
          onExploreClick={scrollToProjects}
          onContactClick={scrollToContact}
        />

        {/* 2. Editorial SaaS Split Showcase Section */}
        <SplitShowcase
          onExploreTemplates={scrollToProjects}
          onSelectCategory={handleSelectCategoryFromShowcase}
        />

        {/* 3. Interactive Quick-Filter Tabs Section */}
        <section
          id="projects"
          className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          {/* Section Header */}
          <div className="mb-4 space-y-3 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold">
              <Sparkles className="size-3.5 text-cyan-400" />
              <AnimatedShinyText className="text-cyan-300/80">
                معرض الأعمال والتصاميم الجاهزة
              </AnimatedShinyText>
            </div>

            <h2 className="font-kufi text-3xl font-extrabold text-white sm:text-4xl">
              استكشف المشاريع البرمجية وحلول الـ AI
            </h2>

            <p className="mx-auto max-w-xl font-cairo text-sm leading-relaxed text-zinc-400 sm:text-base">
              اختر الفئة لعرض النماذج المتوافقة لحظياً، مع إمكانية المعاينة السريعة
              أو طلب تصميم مطابق ومخصص.
            </p>
          </div>

          {/* Tabfolio Filter Bar */}
          <FilterTabs
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            projectCounts={projectCounts}
          />

          {/* Fast-Preview Projects Grid */}
          <div className="mt-8">
            <motion.div
              layout
              className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    featured={project.id === 'nextstore-ai'}
                    onQuickPreview={handleOpenQuickPreview}
                    onRequestSimilar={handleRequestSimilar}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredProjects.length === 0 && (
              <div className="py-16 text-center text-zinc-500">
                <Layers className="mx-auto mb-3 size-10 text-zinc-600" />
                <p>لا توجد مشاريع مضافة في هذه الفئة حالياً.</p>
              </div>
            )}
          </div>
        </section>

        {/* 4. Social-proof metrics band */}
        <StatsBand />

        {/* 5. Advanced Tech & Quality Capabilities */}
        <TechCapabilities />

        {/* 6. Minimal High-Converting Contact Section */}
        <ContactSection prefilledDesign={prefilledDesign} />
      </main>

      {/* Interactive Quick Preview Modal */}
      <QuickPreviewModal
        project={selectedProjectForModal}
        isOpen={isModalOpen}
        onClose={handleCloseQuickPreview}
        onRequestSimilar={handleRequestSimilar}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}

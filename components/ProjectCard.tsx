'use client';

import React, { useRef } from 'react';
import { Project } from '@/data/projects';
import { Eye, ArrowLeft, Zap, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { BorderBeam } from '@/components/magic/border-beam';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  onQuickPreview: (project: Project) => void;
  onRequestSimilar: (project: Project) => void;
}

export default function ProjectCard({
  project,
  featured = false,
  onQuickPreview,
  onRequestSimilar,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35 }}
      onPointerMove={handlePointerMove}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 shadow-xl shadow-black/40 transition-all duration-300 hover:border-purple-500/40 hover:bg-zinc-900/90 hover:shadow-2xl hover:shadow-purple-900/20"
    >
      {/* توهج يتبع المؤشر */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(340px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(168,85,247,0.14), transparent 72%)',
        }}
      />

      {featured && (
        <BorderBeam
          size={160}
          duration={8}
          colorFrom="#a855f7"
          colorTo="#22d3ee"
        />
      )}

      {/* Visual Mockup Header (Simulated Browser / App Window) */}
      <div
        className="relative z-10 aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-white/10 bg-zinc-950"
        onClick={() => onQuickPreview(project)}
      >
        {/* Background Ambient Glow tailored to project */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.mockupTheme.bgGradient} opacity-60 transition-opacity duration-300 group-hover:opacity-85`}
        />

        {/* Browser Top Bar */}
        <div className="absolute inset-x-0 top-0 z-10 flex h-7 items-center justify-between border-b border-white/5 bg-black/40 px-3 backdrop-blur-sm">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-zinc-700 transition-colors group-hover:bg-rose-500/80" />
            <span className="size-2 rounded-full bg-zinc-700 transition-colors group-hover:bg-amber-500/80" />
            <span className="size-2 rounded-full bg-zinc-700 transition-colors group-hover:bg-emerald-500/80" />
          </div>
          <span className="dir-ltr max-w-[140px] min-w-0 truncate text-left font-mono text-[10px] text-white">
            fastcode.dev/{project.id}
          </span>
          <span className="hidden rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-white min-[360px]:inline-block">
            SSL
          </span>
        </div>

        {/* Lightweight Visual UI Simulation Preview */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 pb-4 pt-8 text-center">
          {/* Card Mockup Graphic */}
          <div className="w-full max-w-[240px] space-y-2 rounded-xl border border-white/10 bg-zinc-900/80 p-3 shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
            <div className="flex items-center justify-between text-right">
              <span className="truncate font-kufi text-[11px] font-bold text-white">
                {project.title.split('—')[0]}
              </span>
              <span
                className="size-2 animate-pulse rounded-full"
                style={{ backgroundColor: project.mockupTheme.accent }}
              />
            </div>

            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-white/15" />
              <div className="h-1.5 w-3/4 rounded-full bg-white/10" />
            </div>

            {/* Quick Micro Metric */}
            <div className="flex items-center justify-between pt-1 text-[10px] text-white">
              <span className="font-mono text-white">{project.deliveryTime}</span>
              <span className="font-semibold text-cyan-400">{project.category}</span>
            </div>
          </div>

          {/* Quick Hover Overlay Badge */}
          <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/60 opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
            <span className="flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/15 px-3.5 py-1.5 text-xs font-bold text-white shadow-lg">
              <Eye className="size-3.5 text-cyan-400" />
              <span>معاينة تفاعلية</span>
            </span>
          </div>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="relative z-10 flex flex-1 flex-col justify-between space-y-4 p-4 sm:p-5">
        <div className="space-y-2.5">
          {/* Category & Performance Indicator */}
          <div className="flex items-center justify-between text-xs text-white">
            <span className="flex items-center gap-2">
              <span className="font-semibold text-purple-400">{project.category}</span>
              {featured && (
                <span className="rounded-full bg-purple-500/15 px-2 py-0.5 text-[10px] font-bold text-purple-300">
                  مميز
                </span>
              )}
            </span>
            <span className="flex items-center gap-1 font-mono text-[11px] text-emerald-400">
              <Zap className="size-3" />
              <span>فائق السرعة</span>
            </span>
          </div>

          {/* Title in Kufi */}
          <h3
            onClick={() => onQuickPreview(project)}
            className="cursor-pointer font-kufi text-lg font-bold leading-snug text-white transition-colors group-hover:text-cyan-300 sm:text-xl"
          >
            {project.title}
          </h3>

          {/* Short description in Cairo */}
          <p className="font-cairo text-xs leading-relaxed text-white sm:text-sm">
            {project.shortDesc}
          </p>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/5 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-white"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Metrics Bar */}
        <div className="flex items-center gap-1.5 border-t border-white/5 pt-2 font-mono text-[11px] text-white">
          <Sparkles className="size-3.5 shrink-0 text-amber-400" />
          <span>{project.metrics}</span>
        </div>

        {/* Card Action Buttons (Two Actions) */}
        <div className="grid grid-cols-1 gap-2 pt-1 min-[380px]:grid-cols-2">
          {/* Button 1: Quick Preview */}
          <button
            onClick={() => onQuickPreview(project)}
            className="flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs font-semibold text-white transition-all hover:border-white/20 hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            <Eye className="size-3.5 text-cyan-400" />
            <span>معاينة سريعة</span>
          </button>

          {/* Button 2: Request Similar */}
          <button
            onClick={() => onRequestSimilar(project)}
            className="flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-3 py-2.5 text-xs font-bold text-white shadow-md shadow-purple-600/20 transition-all hover:from-purple-500 hover:to-indigo-500 active:scale-95 focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <span>اطلب تصميم مشابه</span>
            <ArrowLeft className="size-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

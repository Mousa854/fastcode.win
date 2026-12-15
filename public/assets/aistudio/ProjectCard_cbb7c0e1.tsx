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
      <div className="relative z-10 aspect-[16/10] w-full bg-zinc-950 overflow-hidden border-b border-white/10 cursor-pointer" onClick={() => onQuickPreview(project)}>
        {/* Background Ambient Glow tailored to project */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.mockupTheme.bgGradient} opacity-60 group-hover:opacity-85 transition-opacity duration-300`}
        />

        {/* Browser Top Bar */}
        <div className="absolute top-0 inset-x-0 h-7 bg-black/40 backdrop-blur-sm px-3 flex items-center justify-between border-b border-white/5 z-10">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-zinc-700 group-hover:bg-rose-500/80 transition-colors" />
            <span className="w-2 h-2 rounded-full bg-zinc-700 group-hover:bg-amber-500/80 transition-colors" />
            <span className="w-2 h-2 rounded-full bg-zinc-700 group-hover:bg-emerald-500/80 transition-colors" />
          </div>
          <span className="text-[10px] font-mono text-zinc-400 truncate max-w-[140px] dir-ltr text-left">
            fastcode.dev/{project.id}
          </span>
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">
            SSL
          </span>
        </div>

        {/* Lightweight Visual UI Simulation Preview */}
        <div className="absolute inset-0 pt-8 px-4 pb-4 flex flex-col justify-center items-center text-center">
          {/* Card Mockup Graphic */}
          <div className="w-full max-w-[240px] bg-zinc-900/80 backdrop-blur-md rounded-xl p-3 border border-white/10 shadow-lg group-hover:scale-105 transition-transform duration-300 space-y-2">
            <div className="flex items-center justify-between text-right">
              <span className="text-[11px] font-bold text-white font-kufi truncate">
                {project.title.split('—')[0]}
              </span>
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: project.mockupTheme.accent }}
              />
            </div>

            <div className="space-y-1.5">
              <div className="h-1.5 bg-white/15 rounded-full w-full" />
              <div className="h-1.5 bg-white/10 rounded-full w-3/4" />
            </div>

            {/* Quick Micro Metric */}
            <div className="pt-1 flex items-center justify-between text-[10px] text-zinc-400">
              <span className="font-mono text-zinc-300">{project.deliveryTime}</span>
              <span className="text-cyan-400 font-semibold">{project.category}</span>
            </div>
          </div>

          {/* Quick Hover Overlay Badge */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
            <span className="px-3.5 py-1.5 rounded-lg bg-white/15 border border-white/20 text-xs font-bold text-white flex items-center gap-1.5 shadow-lg">
              <Eye className="w-3.5 h-3.5 text-cyan-400" />
              <span>معاينة تفاعلية</span>
            </span>
          </div>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="relative z-10 flex flex-1 flex-col justify-between space-y-4 p-5">
        <div className="space-y-2.5">
          {/* Category & Performance Indicator (Zero-pill clean discipline) */}
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span className="flex items-center gap-2">
              <span className="font-semibold text-purple-400">{project.category}</span>
              {featured && (
                <span className="rounded-full bg-purple-500/15 px-2 py-0.5 text-[10px] font-bold text-purple-300">
                  مميز
                </span>
              )}
            </span>
            <span className="flex items-center gap-1 text-emerald-400 font-mono text-[11px]">
              <Zap className="w-3 h-3" />
              <span>فائق السرعة</span>
            </span>
          </div>

          {/* Title in Kufi */}
          <h3
            onClick={() => onQuickPreview(project)}
            className="font-kufi text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors cursor-pointer leading-snug"
          >
            {project.title}
          </h3>

          {/* Short description in Cairo */}
          <p className="font-cairo text-xs sm:text-sm text-zinc-400 line-clamp-2 leading-relaxed">
            {project.shortDesc}
          </p>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono text-zinc-300 bg-white/5 border border-white/5 px-2 py-0.5 rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Metrics Bar */}
        <div className="pt-2 border-t border-white/5 text-[11px] text-zinc-400 flex items-center gap-1.5 font-mono">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="truncate">{project.metrics}</span>
        </div>

        {/* Card Action Buttons (Two Actions) */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          {/* Button 1: Quick Preview */}
          <button
            onClick={() => onQuickPreview(project)}
            className="px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-xs font-semibold text-zinc-200 hover:text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            <Eye className="w-3.5 h-3.5 text-cyan-400" />
            <span>معاينة سريعة</span>
          </button>

          {/* Button 2: Request Similar */}
          <button
            onClick={() => onRequestSimilar(project)}
            className="px-3 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-xs font-bold text-white shadow-md shadow-purple-600/20 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <span>اطلب تصميم مشابه</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

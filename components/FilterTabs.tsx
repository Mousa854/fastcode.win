'use client';

import React from 'react';
import { motion } from 'motion/react';
import { CategoryType, CATEGORIES } from '@/data/projects';
import { Sparkles, Layers, Building2, ShoppingBag, Brain, LayoutDashboard } from 'lucide-react';

interface FilterTabsProps {
  activeCategory: CategoryType;
  onSelectCategory: (category: CategoryType) => void;
  projectCounts: Record<CategoryType, number>;
}

export default function FilterTabs({
  activeCategory,
  onSelectCategory,
  projectCounts,
}: FilterTabsProps) {
  const getCategoryIcon = (category: CategoryType) => {
    switch (category) {
      case 'الكل':
        return <Layers className="w-4 h-4" />;
      case 'مواقع شركات':
        return <Building2 className="w-4 h-4" />;
      case 'متاجر إلكترونية':
        return <ShoppingBag className="w-4 h-4" />;
      case 'تطبيقات ذكاء اصطناعي':
        return <Brain className="w-4 h-4" />;
      case 'لوحات تحكم':
        return <LayoutDashboard className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <div className="my-8 flex w-full flex-col items-center justify-center">
      {/* Category Tabs Container */}
      <div className="w-full max-w-4xl px-2 sm:px-4">
        <div className="-mx-4 flex items-center justify-start overflow-x-auto px-4 py-2 scroll-px-4 no-scrollbar snap-x snap-mandatory overscroll-x-contain sm:mx-0 sm:justify-center sm:px-0">
          <div className="inline-flex items-center gap-1.5 rounded-2xl border border-white/10 bg-zinc-900/90 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count = projectCounts[category] || 0;

              return (
                <button
                  key={category}
                  onClick={() => onSelectCategory(category)}
                  className={`relative flex min-h-11 shrink-0 snap-start cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 sm:px-4 sm:text-sm ${
                    isActive
                      ? 'text-white'
                      : 'text-white hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {/* Active Motion Background Pill */}
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 shadow-lg shadow-purple-600/30"
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-1.5">
                    {getCategoryIcon(category)}
                    <span>{category}</span>
                  </span>

                  {/* Clean unboxed count tag */}
                  <span
                    className={`relative z-10 rounded-md px-1.5 py-0.5 font-mono text-[11px] font-bold ${
                      isActive
                        ? 'bg-black/25 text-white'
                        : 'bg-white/5 text-white'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

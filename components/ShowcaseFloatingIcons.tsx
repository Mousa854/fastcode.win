'use client';

import React from 'react';
import { ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

type IconKind = 'code' | 'network' | 'bolt';

interface FloatingIconConfig {
  id: string;
  kind: IconKind;
  initialLeft: string;
  initialTop: string;
  sizeClass: string;
  xPath: number[];
  yPath: number[];
  rotatePath: number[];
  scalePath: number[];
  duration: number;
  delay: number;
}

const FLOATING_ICONS: FloatingIconConfig[] = [
  {
    id: 'code-1',
    kind: 'code',
    initialLeft: '10%',
    initialTop: '12%',
    sizeClass: 'size-14 sm:size-16',
    xPath: [0, 190, 80, 280, -40, 0],
    yPath: [0, 95, 230, 140, 60, 0],
    rotatePath: [-8, 12, -5, 16, -10, -8],
    scalePath: [1, 1.08, 0.94, 1.05, 0.98, 1],
    duration: 21,
    delay: 0,
  },
  {
    id: 'network-1',
    kind: 'network',
    initialLeft: '78%',
    initialTop: '14%',
    sizeClass: 'size-14 sm:size-16',
    xPath: [0, -170, -70, -240, 45, 0],
    yPath: [0, 140, 260, 110, 40, 0],
    rotatePath: [6, -14, 8, -10, 12, 6],
    scalePath: [0.96, 1.06, 1, 0.92, 1.04, 0.96],
    duration: 24,
    delay: -4,
  },
  {
    id: 'bolt-1',
    kind: 'bolt',
    initialLeft: '46%',
    initialTop: '72%',
    sizeClass: 'size-14 sm:size-16',
    xPath: [0, -160, 120, -80, 175, 0],
    yPath: [0, -180, -270, -110, -210, 0],
    rotatePath: [-6, 10, -12, 8, -4, -6],
    scalePath: [1, 1.1, 0.95, 1.04, 0.97, 1],
    duration: 19,
    delay: -7,
  },
  {
    id: 'code-2',
    kind: 'code',
    initialLeft: '84%',
    initialTop: '68%',
    sizeClass: 'size-12 sm:size-14',
    xPath: [0, -150, -290, -120, -210, 0],
    yPath: [0, -130, -40, -220, -90, 0],
    rotatePath: [10, -8, 14, -12, 6, 10],
    scalePath: [0.92, 1.04, 0.96, 1.08, 0.95, 0.92],
    duration: 22,
    delay: -11,
  },
  {
    id: 'network-2',
    kind: 'network',
    initialLeft: '18%',
    initialTop: '76%',
    sizeClass: 'size-12 sm:size-14',
    xPath: [0, 150, 260, 90, 210, 0],
    yPath: [0, -140, -240, -90, -190, 0],
    rotatePath: [-12, 8, -6, 14, -8, -12],
    scalePath: [1, 0.94, 1.06, 0.98, 1.05, 1],
    duration: 25,
    delay: -15,
  },
  {
    id: 'bolt-2',
    kind: 'bolt',
    initialLeft: '52%',
    initialTop: '10%',
    sizeClass: 'size-12 sm:size-14',
    xPath: [0, 140, -130, 95, -170, 0],
    yPath: [0, 150, 240, 310, 120, 0],
    rotatePath: [8, -12, 10, -6, 14, 8],
    scalePath: [0.95, 1.06, 0.94, 1.08, 0.98, 0.95],
    duration: 20,
    delay: -9,
  },
];

function CodeGlyph() {
  return (
    <div
      dir="ltr"
      className="relative flex size-full items-center justify-center rounded-full border border-amber-500/45 bg-transparent"
    >
      <ChevronLeft className="-mr-1 size-5 stroke-[3.2] text-cyan-500 drop-shadow-[0_0_6px_rgba(6,182,212,0.5)]" />
      <span className="h-6 w-[3.5px] rotate-[16deg] rounded-full bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.55)]" />
      <ChevronRight className="-ml-1 size-5 stroke-[3.2] text-cyan-500 drop-shadow-[0_0_6px_rgba(6,182,212,0.5)]" />
    </div>
  );
}

function NetworkDiamondGlyph() {
  return (
    <div className="relative flex size-full items-center justify-center rounded-full border border-teal-600/45 bg-transparent">
      <div className="relative flex size-6 rotate-45 items-center justify-center border-b-2 border-r-2 border-l-2 border-t-2 border-b-cyan-500/75 border-l-amber-500/75 border-r-cyan-500/75 border-t-amber-500/75">
        {/* أعلى */}
        <span className="absolute -left-1.5 -top-1.5 size-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.85)]" />
        {/* يمين */}
        <span className="absolute -right-1.5 -top-1.5 size-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.85)]" />
        {/* أسفل */}
        <span className="absolute -bottom-1.5 -right-1.5 size-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.85)]" />
        {/* يسار */}
        <span className="absolute -bottom-1.5 -left-1.5 size-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.85)]" />
        {/* المركز */}
        <span className="size-2 rounded-full bg-white ring-2 ring-cyan-400/50 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
      </div>
    </div>
  );
}

function BoltGlyph() {
  return (
    <div className="relative flex size-full items-center justify-center rounded-full border border-teal-600/45 bg-transparent">
      <Zap className="size-7 fill-amber-400 stroke-[1.75] text-white drop-shadow-[0_0_5px_rgba(180,83,9,0.85)]" />
    </div>
  );
}

export default function ShowcaseFloatingIcons() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 hidden overflow-hidden md:block"
    >
      {FLOATING_ICONS.map((item) => (
        <motion.div
          key={item.id}
          style={{
            left: item.initialLeft,
            top: item.initialTop,
          }}
          initial={{ x: 0, y: 0, rotate: item.rotatePath[0], scale: item.scalePath[0] }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: item.xPath,
                  y: item.yPath,
                  rotate: item.rotatePath,
                  scale: item.scalePath,
                }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: item.duration,
                  delay: item.delay,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }
          }
          className={`absolute bg-transparent opacity-65 ${item.sizeClass}`}
        >
          {item.kind === 'code' && <CodeGlyph />}
          {item.kind === 'network' && <NetworkDiamondGlyph />}
          {item.kind === 'bolt' && <BoltGlyph />}
        </motion.div>
      ))}
    </div>
  );
}

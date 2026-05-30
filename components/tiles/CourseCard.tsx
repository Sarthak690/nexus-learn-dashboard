'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import * as LucideIcons from 'lucide-react';
import type { Course } from '@/types';
import { ProgressBar } from '@/components/ui/ProgressBar';

interface CourseCardProps {
  course: Course;
  index: number;
}

const CARD_GRADIENTS = [
  'radial-gradient(ellipse 80% 60% at 10% 20%, rgba(0,210,255,0.08) 0%, transparent 70%)',
  'radial-gradient(ellipse 80% 60% at 90% 80%, rgba(139,92,246,0.09) 0%, transparent 70%)',
  'radial-gradient(ellipse 80% 60% at 50% 10%, rgba(34,211,160,0.07) 0%, transparent 70%)',
  'radial-gradient(ellipse 80% 60% at 20% 90%, rgba(249,115,22,0.06) 0%, transparent 70%)',
];

const ACCENT_COLORS = [
  'var(--accent-cyan)',
  'var(--accent-violet)',
  'var(--accent-green)',
  '#f97316',
];

export function CourseCard({ course, index }: CourseCardProps) {
  const iconKey = course.icon_name as keyof typeof LucideIcons;
  const Icon = (LucideIcons[iconKey] as React.ElementType) ?? LucideIcons.BookOpen;
  const accent = ACCENT_COLORS[index % ACCENT_COLORS.length];
  const gradient = CARD_GRADIENTS[index % CARD_GRADIENTS.length];

  return (
    <motion.article
      className="relative overflow-hidden rounded-xl p-5 cursor-pointer"
      style={{
        background: 'var(--bg-tile)',
        border: '1px solid var(--border-subtle)',
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.2 + index * 0.08 }}
      whileHover={{
        scale: 1.02,
        boxShadow: `0 0 25px ${accent}22, 0 0 60px ${accent}0a`,
        borderColor: `${accent}40`,
        transition: { type: 'spring', stiffness: 300, damping: 20 },
      }}
    >
      {/* Gradient mesh */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: gradient }}
      />

      {/* Grain texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 flex flex-col gap-4">
        {/* Icon + Title */}
        <div className="flex items-start gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: `${accent}18`,
              border: `1px solid ${accent}30`,
            }}
          >
            <Icon size={18} style={{ color: accent }} />
          </div>
          <div className="flex flex-col min-w-0">
            <h3
              className="text-sm font-semibold leading-snug"
              style={{ color: 'var(--text-primary)', fontFamily: 'DM Sans, sans-serif' }}
            >
              {course.title}
            </h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)', fontFamily: 'DM Sans, sans-serif' }}>
              {course.progress}% complete
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <ProgressBar value={course.progress} color={accent} delay={0.3 + index * 0.1} />
      </div>
    </motion.article>
  );
}

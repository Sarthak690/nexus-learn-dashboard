'use client';

import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

// Generate 12 weeks × 7 days of mock activity data
function generateActivityData() {
  const weeks = 12;
  const days = 7;
  const data: number[][] = [];
  for (let w = 0; w < weeks; w++) {
    const week: number[] = [];
    for (let d = 0; d < days; d++) {
      // Simulate realistic activity: weekdays more active, recent weeks higher
      const weekWeight = (w / weeks) * 0.6 + 0.4;
      const dayWeight = d < 5 ? 0.9 : 0.3;
      week.push(Math.random() < weekWeight * dayWeight ? Math.floor(Math.random() * 4) + 1 : 0);
    }
    data.push(week);
  }
  return data;
}

const ACTIVITY = generateActivityData();

const INTENSITY_COLORS = [
  'var(--bg-elevated)',
  'rgba(0,210,255,0.2)',
  'rgba(0,210,255,0.45)',
  'rgba(0,210,255,0.7)',
  'var(--accent-cyan)',
];

export function ActivityTile() {
  return (
    <motion.article
      className="relative overflow-hidden rounded-2xl p-5 h-full"
      style={{
        background: 'var(--bg-tile)',
        border: '1px solid var(--border-subtle)',
        minHeight: 280,
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.35 }}
      whileHover={{
        scale: 1.01,
        borderColor: 'rgba(0,210,255,0.2)',
        boxShadow: 'var(--glow-cyan)',
        transition: { type: 'spring', stiffness: 300, damping: 20 },
      }}
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 80% 30%, rgba(0,210,255,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 flex flex-col gap-5 h-full">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity size={15} style={{ color: 'var(--accent-cyan)' }} />
            <h2
              className="text-sm font-semibold"
              style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}
            >
              Learning Activity
            </h2>
          </div>
          <span className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>
            Last 12 weeks
          </span>
        </div>

        {/* Contribution graph */}
        <div className="flex gap-1 overflow-x-auto pb-1">
          {ACTIVITY.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1">
              {week.map((level, di) => (
                <motion.div
                  key={di}
                  className="w-4 h-4 rounded-sm"
                  style={{ background: INTENSITY_COLORS[level] }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    delay: 0.4 + (wi * 7 + di) * 0.003,
                    type: 'spring',
                    stiffness: 300,
                    damping: 20,
                  }}
                  whileHover={{
                    scale: 1.3,
                    transition: { type: 'spring', stiffness: 400, damping: 15 },
                  }}
                  title={`${level} sessions`}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-2 mt-auto">
          <span className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>Less</span>
          {INTENSITY_COLORS.map((color, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-sm"
              style={{ background: color }}
            />
          ))}
          <span className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>More</span>
        </div>
      </div>
    </motion.article>
  );
}

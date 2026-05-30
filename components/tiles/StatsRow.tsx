'use client';

import { motion } from 'framer-motion';
import { Clock, Target, Star, TrendingUp } from 'lucide-react';

const STATS = [
  { label: 'Hours Learned', value: '47.5', unit: 'hrs', icon: Clock, color: 'var(--accent-cyan)' },
  { label: 'Completed', value: '8', unit: 'courses', icon: Target, color: 'var(--accent-green)' },
  { label: 'Avg Score', value: '92', unit: '%', icon: Star, color: '#f59e0b' },
  { label: 'This Week', value: '+3.2', unit: 'hrs', icon: TrendingUp, color: 'var(--accent-violet)' },
];

export function StatsRow() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {STATS.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.article
            key={stat.label}
            className="relative overflow-hidden rounded-xl p-4"
            style={{
              background: 'var(--bg-tile)',
              border: '1px solid var(--border-subtle)',
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 250, damping: 25, delay: 0.1 + i * 0.06 }}
            whileHover={{
              scale: 1.02,
              borderColor: 'rgba(0,210,255,0.2)',
              boxShadow: 'var(--glow-cyan)',
              transition: { type: 'spring', stiffness: 300, damping: 20 },
            }}
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: `${stat.color}18`, border: `1px solid ${stat.color}30` }}
              >
                <Icon size={15} style={{ color: stat.color }} />
              </div>
            </div>
            <p className="text-2xl font-bold" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>
              {stat.value}
              <span className="text-sm font-normal ml-1" style={{ color: 'var(--text-secondary)', fontFamily: 'DM Sans, sans-serif' }}>
                {stat.unit}
              </span>
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>
              {stat.label}
            </p>
          </motion.article>
        );
      })}
    </div>
  );
}

'use client';

import { motion } from 'framer-motion';
import { Flame, Calendar } from 'lucide-react';

const STREAK_DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const ACTIVE_DAYS = [0, 1, 2, 3, 4]; // Mon–Fri active this week

export function HeroTile() {
  const now = new Date();
  const greeting = now.getHours() < 12 ? 'Good morning' : now.getHours() < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <motion.article
      className="relative overflow-hidden rounded-2xl p-6 md:p-8"
      style={{
        background: 'var(--bg-tile)',
        border: '1px solid var(--border-subtle)',
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.05 }}
      whileHover={{ scale: 1.005 }}
    >
      {/* Background gradient mesh */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 60% 80% at 80% 20%, rgba(0, 210, 255, 0.07) 0%, transparent 60%),
            radial-gradient(ellipse 40% 60% at 20% 80%, rgba(139, 92, 246, 0.06) 0%, transparent 60%)
          `,
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Left — Greeting */}
        <div>
          <p
            className="text-sm mb-1"
            style={{ color: 'var(--text-secondary)', fontFamily: 'DM Sans, sans-serif' }}
          >
            {greeting} 👋
          </p>
          <h1
            className="text-3xl md:text-4xl font-bold tracking-tight"
            style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}
          >
            Welcome back,{' '}
            <span style={{
              background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-violet))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Alex
            </span>
          </h1>
          <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)', fontFamily: 'DM Sans, sans-serif' }}>
            You have <strong style={{ color: 'var(--accent-cyan)' }}>3 lessons</strong> due this week. Keep it up!
          </p>
        </div>

        {/* Right — Streak */}
        <div
          className="flex flex-col gap-3 p-4 rounded-xl flex-shrink-0"
          style={{
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
            minWidth: 200,
          }}
        >
          <div className="flex items-center gap-2">
            <Flame size={16} style={{ color: '#f97316' }} />
            <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)', fontFamily: 'DM Sans, sans-serif' }}>
              12-day streak
            </span>
          </div>
          <div className="flex gap-1.5">
            {STREAK_DAYS.map((day, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <motion.div
                  className="w-6 h-6 rounded-md"
                  style={{
                    background: ACTIVE_DAYS.includes(i)
                      ? 'linear-gradient(135deg, var(--accent-cyan), var(--accent-violet))'
                      : 'var(--bg-tile)',
                    border: `1px solid ${ACTIVE_DAYS.includes(i) ? 'transparent' : 'var(--border-subtle)'}`,
                    boxShadow: ACTIVE_DAYS.includes(i) ? 'var(--glow-cyan)' : 'none',
                  }}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.05, type: 'spring', stiffness: 300, damping: 20 }}
                />
                <span className="text-xs" style={{ color: 'var(--text-muted)', fontSize: '0.55rem', fontFamily: 'DM Sans, sans-serif' }}>
                  {day}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

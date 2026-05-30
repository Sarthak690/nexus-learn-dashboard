'use client';

import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number;
  color: string;
  delay?: number;
}

export function ProgressBar({ value, color, delay = 0 }: ProgressBarProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div
        className="w-full h-1.5 rounded-full overflow-hidden"
        style={{ background: 'var(--bg-elevated)' }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}80, ${color})`,
            boxShadow: `0 0 8px ${color}60`,
          }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.2, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>
    </div>
  );
}

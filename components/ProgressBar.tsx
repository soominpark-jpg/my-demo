import { cn } from '@/lib/utils';
import React from 'react';

interface ProgressBarProps {
  progress: number; // 0-100
  label?: string;
  variant?: 'primary' | 'success' | 'warning' | 'danger';
}

export function ProgressBar({ progress, label, variant = 'primary' }: ProgressBarProps) {
  const colorMap = {
    primary: 'bg-blue-500',
    success: 'bg-green-500',
    warning: 'bg-amber-500',
    danger: 'bg-red-500',
  };

  return (
    <div className="space-y-1">
      {label && <div className="text-xs font-semibold text-gray-600">{label}</div>}
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={cn('h-full transition-all duration-300', colorMap[variant])}
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <div className="text-xs text-gray-500 text-right">{progress}%</div>
    </div>
  );
}

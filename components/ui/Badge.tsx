import { cn } from '@/lib/utils';
import React from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'primary' | 'danger' | 'warning' | 'success';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        'inline-block px-3 py-1 text-xs font-semibold rounded-full',
        variant === 'default' && 'bg-gray-100 text-gray-800',
        variant === 'primary' && 'bg-blue-100 text-blue-800',
        variant === 'danger' && 'bg-red-100 text-red-800',
        variant === 'warning' && 'bg-amber-100 text-amber-800',
        variant === 'success' && 'bg-green-100 text-green-800',
        className
      )}
      {...props}
    />
  );
}

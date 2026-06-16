import { cn } from '@/lib/utils';
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-semibold rounded-lg transition-colors',
        // Size
        size === 'sm' && 'px-3 py-1.5 text-sm',
        size === 'md' && 'px-4 py-2 text-base',
        size === 'lg' && 'px-6 py-3 text-lg',
        // Variant
        variant === 'primary' &&
          'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800',
        variant === 'secondary' &&
          'bg-gray-200 text-gray-900 hover:bg-gray-300 active:bg-gray-400',
        variant === 'danger' &&
          'bg-red-600 text-white hover:bg-red-700 active:bg-red-800',
        variant === 'ghost' &&
          'text-blue-600 hover:bg-blue-50 active:bg-blue-100',
        className
      )}
      {...props}
    />
  );
}

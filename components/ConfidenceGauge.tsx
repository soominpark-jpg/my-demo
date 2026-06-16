import { getConfidenceColor, getConfidenceLabel } from '@/lib/utils';
import React from 'react';

interface ConfidenceGaugeProps {
  confidence: number; // 0-100
  label?: string;
}

export function ConfidenceGauge({ confidence, label }: ConfidenceGaugeProps) {
  const color = getConfidenceColor(confidence);
  const confidenceLabel = getConfidenceLabel(confidence);

  return (
    <div className="space-y-2">
      {label && <div className="text-xs font-semibold text-gray-600 uppercase">{label}</div>}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full ${color} transition-all duration-300`}
            style={{ width: `${confidence}%` }}
          />
        </div>
        <div className="flex items-center gap-2 min-w-fit">
          <span className="text-sm font-bold text-gray-900 min-w-12">{confidence}%</span>
          <span className="text-xs text-gray-600 min-w-max">{confidenceLabel}</span>
        </div>
      </div>
    </div>
  );
}

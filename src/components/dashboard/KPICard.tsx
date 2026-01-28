'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card } from '@/components/ui';
import { cn } from '@/lib/utils';
import { formatNumber, formatPercent } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  trend?: number;
  icon?: React.ReactNode;
  format?: 'number' | 'percent' | 'none';
  className?: string;
}

export function KPICard({
  title,
  value,
  subtitle,
  trend,
  icon,
  format = 'number',
  className,
}: KPICardProps) {
  const formattedValue =
    format === 'number' && typeof value === 'number'
      ? formatNumber(value)
      : format === 'percent' && typeof value === 'number'
      ? formatPercent(value)
      : value;

  const trendColor =
    trend === undefined
      ? 'text-text-muted'
      : trend > 0
      ? 'text-accent-success'
      : trend < 0
      ? 'text-accent-danger'
      : 'text-text-muted';

  const TrendIcon =
    trend === undefined
      ? Minus
      : trend > 0
      ? TrendingUp
      : trend < 0
      ? TrendingDown
      : Minus;

  return (
    <Card variant="bordered" className={cn('relative overflow-hidden', className)}>
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/5 to-transparent pointer-events-none" />

      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <span className="text-sm font-medium text-text-muted">{title}</span>
          {icon && (
            <div className="p-2 rounded-lg bg-bg-tertiary text-accent-primary">
              {icon}
            </div>
          )}
        </div>

        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold text-text-primary font-mono">
            {formattedValue}
          </span>
          {trend !== undefined && (
            <div className={cn('flex items-center gap-1 text-sm', trendColor)}>
              <TrendIcon className="w-4 h-4" />
              <span>{trend > 0 ? '+' : ''}{trend.toFixed(1)}%</span>
            </div>
          )}
        </div>

        {subtitle && (
          <p className="mt-2 text-sm text-text-muted">{subtitle}</p>
        )}
      </div>
    </Card>
  );
}

'use client';

import { Calendar, RefreshCw } from 'lucide-react';
import { Button, Select } from '@/components/ui';
import { DATE_RANGE_PRESETS, DATA_SOURCES } from '@/lib/constants';
import { useSettings } from '@/hooks/useSettings';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onRefresh?: () => void;
  isRefreshing?: boolean;
  showDateRange?: boolean;
  showDataSource?: boolean;
  dateRange?: string;
  onDateRangeChange?: (value: string) => void;
}

export function Header({
  title,
  subtitle,
  onRefresh,
  isRefreshing,
  showDateRange = true,
  showDataSource = true,
  dateRange = '30d',
  onDateRangeChange,
}: HeaderProps) {
  const { settings, updateSettings } = useSettings();

  const selectedDataSource = settings.dataSources[0] || 'chatgpt';

  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">{title}</h1>
        {subtitle && (
          <p className="text-sm text-text-muted mt-1">{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        {showDataSource && (
          <Select
            options={DATA_SOURCES}
            value={selectedDataSource}
            onChange={(e) => {
              updateSettings({
                dataSources: [e.target.value as typeof selectedDataSource],
              });
            }}
            className="w-40"
          />
        )}

        {showDateRange && (
          <div className="flex items-center gap-2 px-3 py-2 bg-bg-tertiary rounded-lg border border-border">
            <Calendar className="w-4 h-4 text-text-muted" />
            <select
              value={dateRange}
              onChange={(e) => onDateRangeChange?.(e.target.value)}
              className="bg-transparent text-sm text-text-primary focus:outline-none cursor-pointer"
            >
              {DATE_RANGE_PRESETS.map((preset) => (
                <option key={preset.value} value={preset.value}>
                  {preset.label}
                </option>
              ))}
            </select>
          </div>
        )}

        {onRefresh && (
          <Button
            variant="secondary"
            size="md"
            onClick={onRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            更新
          </Button>
        )}
      </div>
    </header>
  );
}

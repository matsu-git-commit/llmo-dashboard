'use client';

import { Filter, X } from 'lucide-react';
import { Button, Select, Checkbox } from '@/components/ui';
import { DATA_SOURCES, COUNTRIES } from '@/lib/constants';
import type { DataSource } from '@/types';

interface FilterPanelProps {
  dataSources: DataSource[];
  onDataSourcesChange: (sources: DataSource[]) => void;
  country: string;
  onCountryChange: (country: string) => void;
  includeCompetitors: boolean;
  onIncludeCompetitorsChange: (include: boolean) => void;
  orderBy: string;
  onOrderByChange: (orderBy: string) => void;
  onClear: () => void;
}

const ORDER_OPTIONS = [
  { value: '', label: '新着順' },
  { value: 'search_volume:desc', label: '検索ボリューム順' },
  { value: 'date:desc', label: '日付順（新しい順）' },
  { value: 'date:asc', label: '日付順（古い順）' },
];

export function FilterPanel({
  dataSources,
  onDataSourcesChange,
  country,
  onCountryChange,
  includeCompetitors,
  onIncludeCompetitorsChange,
  orderBy,
  onOrderByChange,
  onClear,
}: FilterPanelProps) {
  const handleDataSourceToggle = (source: DataSource) => {
    if (dataSources.includes(source)) {
      onDataSourcesChange(dataSources.filter((s) => s !== source));
    } else {
      onDataSourcesChange([...dataSources, source]);
    }
  };

  return (
    <div className="bg-bg-secondary border border-border rounded-xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-text-primary">
          <Filter className="w-4 h-4" />
          <span className="font-medium">フィルター</span>
        </div>
        <Button variant="ghost" size="sm" onClick={onClear}>
          <X className="w-4 h-4 mr-1" />
          クリア
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Data Sources */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            LLMソース
          </label>
          <div className="space-y-2">
            {DATA_SOURCES.slice(0, 4).map((source) => (
              <label
                key={source.value}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={dataSources.includes(source.value as DataSource)}
                  onChange={() => handleDataSourceToggle(source.value as DataSource)}
                  className="w-4 h-4 rounded border-border bg-bg-tertiary text-accent-primary focus:ring-accent-primary"
                />
                <span className="text-sm text-text-primary">{source.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Country */}
        <div>
          <Select
            label="国"
            options={COUNTRIES}
            value={country}
            onChange={(e) => onCountryChange(e.target.value)}
          />
        </div>

        {/* Order */}
        <div>
          <Select
            label="並び順"
            options={ORDER_OPTIONS}
            value={orderBy}
            onChange={(e) => onOrderByChange(e.target.value)}
          />
        </div>

        {/* Include Competitors */}
        <div className="flex items-end">
          <label className="flex items-center gap-2 cursor-pointer pb-2">
            <input
              type="checkbox"
              checked={includeCompetitors}
              onChange={(e) => onIncludeCompetitorsChange(e.target.checked)}
              className="w-4 h-4 rounded border-border bg-bg-tertiary text-accent-primary focus:ring-accent-primary"
            />
            <span className="text-sm text-text-primary">競合を含める</span>
          </label>
        </div>
      </div>
    </div>
  );
}

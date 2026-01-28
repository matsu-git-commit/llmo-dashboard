'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Search } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { DATA_SOURCES } from '@/lib/constants';
import { formatNumber, formatDate, truncateText } from '@/lib/utils';
import type { AIResponseItem } from '@/types';

interface ResponseCardProps {
  response: AIResponseItem;
  targetBrand?: string;
}

export function ResponseCard({ response, targetBrand }: ResponseCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const dataSourceLabel = DATA_SOURCES.find((s) => s.value === response.data_source)?.label || response.data_source;

  const isTargetMentioned = targetBrand
    ? response.mentioned_brands.some((brand) =>
        brand.toLowerCase().includes(targetBrand.toLowerCase())
      )
    : false;

  return (
    <Card variant="bordered" className="hover:border-border-light transition-colors">
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Search className="w-4 h-4 text-text-muted flex-shrink-0" />
              <h3 className="font-medium text-text-primary truncate">
                {response.query}
              </h3>
            </div>
            <div className="flex items-center gap-2 text-sm text-text-muted">
              <Badge variant="primary">{dataSourceLabel}</Badge>
              <span>{formatDate(response.date)}</span>
              {response.search_volume && (
                <span className="flex items-center gap-1">
                  <span>検索Vol:</span>
                  <span className="font-mono">{formatNumber(response.search_volume)}</span>
                </span>
              )}
            </div>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 rounded hover:bg-bg-tertiary text-text-muted hover:text-text-primary transition-colors"
          >
            {isExpanded ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Response preview */}
        <div className="text-sm text-text-secondary">
          {isExpanded ? response.response : truncateText(response.response, 200)}
        </div>

        {/* Mentioned brands */}
        {response.mentioned_brands.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-text-muted">言及ブランド:</span>
            {response.mentioned_brands.map((brand) => (
              <Badge
                key={brand}
                variant={
                  targetBrand && brand.toLowerCase().includes(targetBrand.toLowerCase())
                    ? 'success'
                    : 'default'
                }
              >
                {brand}
              </Badge>
            ))}
          </div>
        )}

        {/* Cited URLs */}
        {isExpanded && response.cited_urls.length > 0 && (
          <div className="pt-3 border-t border-border">
            <span className="text-xs text-text-muted block mb-2">引用URL:</span>
            <div className="space-y-1">
              {response.cited_urls.map((url, index) => (
                <a
                  key={index}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-accent-primary hover:text-accent-primary/80 transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span className="truncate">{url}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}

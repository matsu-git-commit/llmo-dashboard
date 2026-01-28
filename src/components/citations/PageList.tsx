'use client';

import { ExternalLink, CheckCircle } from 'lucide-react';
import { Card, Badge, Skeleton } from '@/components/ui';
import { formatNumber, truncateText, extractDomain } from '@/lib/utils';
import type { CitedPageItem } from '@/types';

interface PageListProps {
  pages: CitedPageItem[];
  isLoading?: boolean;
}

export function PageList({ pages, isLoading }: PageListProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(10)].map((_, i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {pages.map((page, index) => (
        <Card key={page.url} variant="bordered" className="p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-mono text-text-muted">#{index + 1}</span>
                {page.is_target_domain && (
                  <Badge variant="success" className="flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    自社
                  </Badge>
                )}
              </div>
              <a
                href={page.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-text-primary hover:text-accent-primary transition-colors group"
              >
                <span className="truncate">{truncateText(page.url, 80)}</span>
                <ExternalLink className="w-4 h-4 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <p className="text-sm text-text-muted mt-1">
                ドメイン: {page.domain}
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-2xl font-bold font-mono text-text-primary">
                {formatNumber(page.citations)}
              </div>
              <div className="text-xs text-text-muted">引用回数</div>
              <div className="mt-2 space-y-1 text-xs">
                <div className="text-accent-success">
                  自社: {formatNumber(page.target_brand_citations)}
                </div>
                <div className="text-accent-secondary">
                  競合: {formatNumber(page.competitor_citations)}
                </div>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

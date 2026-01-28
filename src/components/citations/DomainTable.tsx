'use client';

import { ExternalLink, CheckCircle } from 'lucide-react';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Badge,
  Skeleton,
} from '@/components/ui';
import { formatNumber } from '@/lib/utils';
import type { CitedDomainItem } from '@/types';

interface DomainTableProps {
  domains: CitedDomainItem[];
  isLoading?: boolean;
}

export function DomainTable({ domains, isLoading }: DomainTableProps) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {[...Array(10)].map((_, i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12">#</TableHead>
          <TableHead>ドメイン</TableHead>
          <TableHead className="text-right">引用回数</TableHead>
          <TableHead className="text-right">自社言及時</TableHead>
          <TableHead className="text-right">競合言及時</TableHead>
          <TableHead className="w-20">状態</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {domains.map((domain, index) => (
          <TableRow key={domain.domain}>
            <TableCell className="font-mono text-text-muted">{index + 1}</TableCell>
            <TableCell>
              <a
                href={`https://${domain.domain}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-text-primary hover:text-accent-primary transition-colors"
              >
                {domain.domain}
                <ExternalLink className="w-3 h-3" />
              </a>
            </TableCell>
            <TableCell className="text-right font-mono">
              {formatNumber(domain.citations)}
            </TableCell>
            <TableCell className="text-right font-mono text-accent-success">
              {formatNumber(domain.target_brand_citations)}
            </TableCell>
            <TableCell className="text-right font-mono text-accent-secondary">
              {formatNumber(domain.competitor_citations)}
            </TableCell>
            <TableCell>
              {domain.is_target_domain ? (
                <Badge variant="success" className="flex items-center gap-1 w-fit">
                  <CheckCircle className="w-3 h-3" />
                  自社
                </Badge>
              ) : (
                <Badge variant="default">外部</Badge>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Users, Settings, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Header } from '@/components/layout';
import { SOVPieChart, TrendChart } from '@/components/dashboard';
import { Card, CardHeader, CardTitle, CardContent, EmptyState, Badge, Select } from '@/components/ui';
import { useSettings, useOverview, useMentionsHistory, useSOVHistory } from '@/hooks';
import { formatNumber, formatPercent } from '@/lib/utils';
import { BRAND_COLORS, DATE_RANGE_PRESETS } from '@/lib/constants';

export default function CompetitorsPage() {
  const router = useRouter();
  const { settings, isConfigured } = useSettings();
  const [dateRange, setDateRange] = useState('30d');

  const { data: overview, isLoading: overviewLoading, refetch } = useOverview();
  const { data: mentionsHistory, isLoading: mentionsLoading } = useMentionsHistory({ dateRange });
  const { data: sovHistory, isLoading: sovLoading } = useSOVHistory({ dateRange });

  // Transform mentions history for multi-brand comparison
  const mentionsChartData = useMemo(() => {
    if (!mentionsHistory?.data) return [];
    return mentionsHistory.data.map((item) => ({
      date: item.date,
      '全体': item.total,
      '自社のみ': item.only_target_brand,
      '競合のみ': item.only_competitor_brands,
    }));
  }, [mentionsHistory]);

  // Transform SOV history data for chart
  const sovChartData = useMemo(() => {
    if (!sovHistory?.data) return [];

    // Group by date
    const grouped = sovHistory.data.reduce((acc, item) => {
      if (!acc[item.date]) {
        acc[item.date] = { date: item.date } as { date: string; [key: string]: string | number };
      }
      acc[item.date][item.brand] = item.share_of_voice;
      return acc;
    }, {} as Record<string, { date: string; [key: string]: string | number }>);

    return Object.values(grouped);
  }, [sovHistory]);

  // Get unique brands for SOV chart lines
  const sovBrands = useMemo(() => {
    return [...new Set(sovHistory?.data?.map((item) => item.brand) || [])];
  }, [sovHistory]);

  // Calculate comparison stats
  const comparisonStats = useMemo(() => {
    if (!overview?.sov) return [];

    const targetBrand = overview.sov.find(
      (s) => s.brand.toLowerCase() === settings.brand.toLowerCase()
    );
    const competitors = overview.sov.filter(
      (s) => s.brand.toLowerCase() !== settings.brand.toLowerCase()
    );

    return competitors.map((comp, index) => {
      const diff = (targetBrand?.shareOfVoice || 0) - comp.shareOfVoice;
      return {
        ...comp,
        diff,
        color: BRAND_COLORS[(index + 1) % BRAND_COLORS.length],
      };
    });
  }, [overview, settings.brand]);

  if (!isConfigured) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <EmptyState
          icon={<Settings className="w-12 h-12" />}
          title="ブランドを設定してください"
          description="競合比較を表示するには、まず監視対象のブランド名を設定する必要があります。"
          action={{
            label: '設定画面へ',
            onClick: () => router.push('/settings'),
          }}
        />
      </div>
    );
  }

  if (settings.competitors.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <EmptyState
          icon={<Users className="w-12 h-12" />}
          title="競合が設定されていません"
          description="競合比較を行うには、設定画面で競合ブランドを追加してください。"
          action={{
            label: '設定画面へ',
            onClick: () => router.push('/settings'),
          }}
        />
      </div>
    );
  }

  const isLoading = overviewLoading || mentionsLoading || sovLoading;

  return (
    <div>
      <Header
        title="競合比較"
        subtitle={`${settings.brand} vs ${settings.competitors.join(', ')}`}
        onRefresh={() => refetch()}
        isRefreshing={overviewLoading}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
      />

      {/* SOV Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {/* Target Brand Card */}
        <Card variant="bordered" className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 to-transparent pointer-events-none" />
          <div className="relative">
            <div className="flex items-center justify-between mb-2">
              <Badge variant="primary">自社</Badge>
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-1">
              {settings.brand}
            </h3>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-accent-primary">
                {formatPercent(overview?.sov.find(
                  (s) => s.brand.toLowerCase() === settings.brand.toLowerCase()
                )?.shareOfVoice || 0)}
              </span>
              <span className="text-sm text-text-muted">シェア・オブ・ボイス</span>
            </div>
          </div>
        </Card>

        {/* Competitor Cards */}
        {comparisonStats.map((comp) => {
          const TrendIcon = comp.diff > 0 ? TrendingUp : comp.diff < 0 ? TrendingDown : Minus;
          const trendColor = comp.diff > 0 ? 'text-accent-success' : comp.diff < 0 ? 'text-accent-danger' : 'text-text-muted';

          return (
            <Card key={comp.brand} variant="bordered">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="default">競合</Badge>
                <div className={`flex items-center gap-1 text-sm ${trendColor}`}>
                  <TrendIcon className="w-4 h-4" />
                  <span>{comp.diff > 0 ? '+' : ''}{formatPercent(comp.diff)}</span>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-1">
                {comp.brand}
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold font-mono" style={{ color: comp.color }}>
                  {formatPercent(comp.shareOfVoice)}
                </span>
                <span className="text-sm text-text-muted">シェア・オブ・ボイス</span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <SOVPieChart
          title="シェア・オブ・ボイス（現在）"
          data={overview?.sov || []}
          isLoading={overviewLoading}
        />
        <TrendChart
          title="シェア・オブ・ボイスの推移"
          data={sovChartData}
          lines={sovBrands.map((brand, index) => ({
            dataKey: brand,
            name: brand,
            color: BRAND_COLORS[index % BRAND_COLORS.length],
          }))}
          isLoading={sovLoading}
          yAxisFormatter={(value) => formatPercent(value)}
        />
      </div>

      {/* Mentions Comparison */}
      <TrendChart
        title="言及数の比較"
        data={mentionsChartData}
        lines={[
          { dataKey: '全体', name: '全体', color: '#00d4ff' },
          { dataKey: '自社のみ', name: '自社のみ', color: '#22c55e' },
          { dataKey: '競合のみ', name: '競合のみ', color: '#7c3aed' },
        ]}
        isLoading={mentionsLoading}
        height={350}
      />

      {/* Summary Table */}
      <Card variant="bordered" className="mt-6">
        <CardHeader>
          <CardTitle>競合サマリー</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">ブランド</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-text-muted">SOV</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-text-muted">自社との差</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-text-muted">ステータス</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: BRAND_COLORS[0] }} />
                      <span className="font-medium text-text-primary">{settings.brand}</span>
                      <Badge variant="primary" className="text-xs">自社</Badge>
                    </div>
                  </td>
                  <td className="text-right py-3 px-4 font-mono">
                    {formatPercent(overview?.sov.find(
                      (s) => s.brand.toLowerCase() === settings.brand.toLowerCase()
                    )?.shareOfVoice || 0)}
                  </td>
                  <td className="text-right py-3 px-4 font-mono text-text-muted">-</td>
                  <td className="text-right py-3 px-4">
                    <Badge variant="primary">基準</Badge>
                  </td>
                </tr>
                {comparisonStats.map((comp, index) => (
                  <tr key={comp.brand} className="border-b border-border/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: comp.color }} />
                        <span className="text-text-primary">{comp.brand}</span>
                      </div>
                    </td>
                    <td className="text-right py-3 px-4 font-mono">
                      {formatPercent(comp.shareOfVoice)}
                    </td>
                    <td className={`text-right py-3 px-4 font-mono ${
                      comp.diff > 0 ? 'text-accent-success' : comp.diff < 0 ? 'text-accent-danger' : 'text-text-muted'
                    }`}>
                      {comp.diff > 0 ? '+' : ''}{formatPercent(comp.diff)}
                    </td>
                    <td className="text-right py-3 px-4">
                      <Badge variant={comp.diff > 0 ? 'success' : comp.diff < 0 ? 'danger' : 'default'}>
                        {comp.diff > 0 ? 'リード' : comp.diff < 0 ? 'ビハインド' : '同等'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

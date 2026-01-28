'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MessageSquare, Share2, Link, Eye, Settings } from 'lucide-react';
import { Header } from '@/components/layout';
import { KPICard, TrendChart, SOVPieChart, DataSourceComparison } from '@/components/dashboard';
import { EmptyState } from '@/components/ui';
import { useSettings, useOverview, useMentionsHistory, useSOVHistory } from '@/hooks';
import { formatPercent } from '@/lib/utils';

export default function DashboardPage() {
  const router = useRouter();
  const { settings, isConfigured } = useSettings();
  const [dateRange, setDateRange] = useState('30d');

  const { data: overview, isLoading: overviewLoading, refetch: refetchOverview } = useOverview();
  const { data: mentionsHistory, isLoading: mentionsLoading } = useMentionsHistory({ dateRange });
  const { data: sovHistory, isLoading: sovLoading } = useSOVHistory({ dateRange });

  // If not configured, show setup prompt
  if (!isConfigured) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <EmptyState
          icon={<Settings className="w-12 h-12" />}
          title="ブランドを設定してください"
          description="ダッシュボードを表示するには、まず監視対象のブランド名を設定する必要があります。"
          action={{
            label: '設定画面へ',
            onClick: () => router.push('/settings'),
          }}
        />
      </div>
    );
  }

  // Transform mentions history data for chart
  const mentionsChartData = mentionsHistory?.data?.map((item) => ({
    date: item.date,
    total: item.total,
    onlyTargetBrand: item.only_target_brand,
  })) || [];

  // Transform SOV history data for chart
  const sovChartData = (() => {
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
  })();

  // Get unique brands for SOV chart lines
  const sovBrands = [...new Set(sovHistory?.data?.map((item) => item.brand) || [])];

  // Mock data for data source comparison (in real app, would fetch from API)
  const dataSourceData = [
    { dataSource: 'chatgpt', mentions: overview?.mentions.total || 0 },
    { dataSource: 'gemini', mentions: Math.floor((overview?.mentions.total || 0) * 0.7) },
    { dataSource: 'perplexity', mentions: Math.floor((overview?.mentions.total || 0) * 0.5) },
    { dataSource: 'google_ai_overviews', mentions: Math.floor((overview?.mentions.total || 0) * 0.4) },
  ];

  const isLoading = overviewLoading || mentionsLoading || sovLoading;

  return (
    <div>
      <Header
        title="ダッシュボード"
        subtitle={`${settings.brand} のAI可視性分析`}
        onRefresh={() => refetchOverview()}
        isRefreshing={overviewLoading}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard
          title="言及数"
          value={overview?.mentions.total ?? 0}
          subtitle="AI回答で言及された回数"
          icon={<MessageSquare className="w-5 h-5" />}
          trend={overview?.mentions.trend}
        />
        <KPICard
          title="シェア・オブ・ボイス"
          value={overview?.sov[0]?.shareOfVoice ?? 0}
          subtitle="競合含めた中での露出シェア"
          icon={<Share2 className="w-5 h-5" />}
          format="percent"
        />
        <KPICard
          title="引用ドメイン数"
          value={overview?.citedDomains.count ?? 0}
          subtitle="自社言及時の引用元"
          icon={<Link className="w-5 h-5" />}
          trend={overview?.citedDomains.trend}
        />
        <KPICard
          title="推定インプレッション"
          value={overview?.impressions.total ?? 0}
          subtitle="月間検索数合計"
          icon={<Eye className="w-5 h-5" />}
          trend={overview?.impressions.trend}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <TrendChart
          title="言及数の推移"
          data={mentionsChartData}
          lines={[
            { dataKey: 'total', name: '全体', color: '#00d4ff' },
            { dataKey: 'onlyTargetBrand', name: '自社のみ', color: '#22c55e' },
          ]}
          isLoading={mentionsLoading}
        />
        <TrendChart
          title="シェア・オブ・ボイスの推移"
          data={sovChartData}
          lines={sovBrands.map((brand, index) => ({
            dataKey: brand,
            name: brand,
          }))}
          isLoading={sovLoading}
          yAxisFormatter={(value) => formatPercent(value)}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SOVPieChart
          title="シェア・オブ・ボイス（現在）"
          data={overview?.sov || []}
          isLoading={overviewLoading}
        />
        <DataSourceComparison
          title="LLM別言及数"
          data={dataSourceData}
          isLoading={overviewLoading}
        />
      </div>
    </div>
  );
}

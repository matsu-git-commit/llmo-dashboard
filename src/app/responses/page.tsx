'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MessageSquare, Settings } from 'lucide-react';
import { Header } from '@/components/layout';
import { ResponseCard, FilterPanel } from '@/components/responses';
import { EmptyState, Skeleton, Button } from '@/components/ui';
import { useSettings, useResponses } from '@/hooks';
import type { DataSource } from '@/types';

export default function ResponsesPage() {
  const router = useRouter();
  const { settings, isConfigured } = useSettings();

  const [dataSources, setDataSources] = useState<DataSource[]>([settings.dataSources[0] || 'chatgpt']);
  const [country, setCountry] = useState(settings.country);
  const [includeCompetitors, setIncludeCompetitors] = useState(false);
  const [orderBy, setOrderBy] = useState('');
  const [offset, setOffset] = useState(0);
  const limit = 20;

  const { data, isLoading, refetch } = useResponses({
    dataSource: dataSources[0],
    country,
    includeCompetitors,
    orderBy: orderBy || undefined,
    limit,
    offset,
  });

  const handleClearFilters = () => {
    setDataSources([settings.dataSources[0] || 'chatgpt']);
    setCountry(settings.country);
    setIncludeCompetitors(false);
    setOrderBy('');
    setOffset(0);
  };

  if (!isConfigured) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <EmptyState
          icon={<Settings className="w-12 h-12" />}
          title="ブランドを設定してください"
          description="AI回答を表示するには、まず監視対象のブランド名を設定する必要があります。"
          action={{
            label: '設定画面へ',
            onClick: () => router.push('/settings'),
          }}
        />
      </div>
    );
  }

  return (
    <div>
      <Header
        title="AI回答詳細"
        subtitle="AIが生成した回答の一覧と詳細"
        onRefresh={() => refetch()}
        isRefreshing={isLoading}
        showDateRange={false}
      />

      {/* Filter Panel */}
      <div className="mb-6">
        <FilterPanel
          dataSources={dataSources}
          onDataSourcesChange={setDataSources}
          country={country}
          onCountryChange={setCountry}
          includeCompetitors={includeCompetitors}
          onIncludeCompetitorsChange={setIncludeCompetitors}
          orderBy={orderBy}
          onOrderByChange={setOrderBy}
          onClear={handleClearFilters}
        />
      </div>

      {/* Results */}
      {isLoading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      ) : data?.data && data.data.length > 0 ? (
        <>
          <div className="space-y-4">
            {data.data.map((response, index) => (
              <ResponseCard
                key={`${response.query}-${response.date}-${index}`}
                response={response}
                targetBrand={settings.brand}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
            <p className="text-sm text-text-muted">
              {offset + 1} - {Math.min(offset + limit, data.total)} 件を表示
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={offset === 0}
                onClick={() => setOffset(Math.max(0, offset - limit))}
              >
                前へ
              </Button>
              <Button
                variant="secondary"
                size="sm"
                disabled={offset + limit >= data.total}
                onClick={() => setOffset(offset + limit)}
              >
                次へ
              </Button>
            </div>
          </div>
        </>
      ) : (
        <EmptyState
          icon={<MessageSquare className="w-12 h-12" />}
          title="AI回答が見つかりません"
          description="フィルター条件を変更するか、しばらく時間をおいてから再度お試しください。"
        />
      )}
    </div>
  );
}

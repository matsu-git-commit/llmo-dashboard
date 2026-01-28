'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Link, Settings, Globe, FileText } from 'lucide-react';
import { Header } from '@/components/layout';
import { DomainTable, PageList } from '@/components/citations';
import { Tabs, TabsList, TabsTrigger, TabsContent, EmptyState, Button } from '@/components/ui';
import { useSettings, useCitedDomains, useCitedPages } from '@/hooks';

export default function CitationsPage() {
  const router = useRouter();
  const { settings, isConfigured } = useSettings();
  const [offset, setOffset] = useState(0);
  const limit = 20;

  const {
    data: domainsData,
    isLoading: domainsLoading,
    refetch: refetchDomains,
  } = useCitedDomains({ limit, offset });

  const {
    data: pagesData,
    isLoading: pagesLoading,
    refetch: refetchPages,
  } = useCitedPages({ limit, offset });

  const handleRefresh = () => {
    refetchDomains();
    refetchPages();
  };

  if (!isConfigured) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <EmptyState
          icon={<Settings className="w-12 h-12" />}
          title="ブランドを設定してください"
          description="引用元分析を表示するには、まず監視対象のブランド名を設定する必要があります。"
          action={{
            label: '設定画面へ',
            onClick: () => router.push('/settings'),
          }}
        />
      </div>
    );
  }

  const isLoading = domainsLoading || pagesLoading;

  return (
    <div>
      <Header
        title="引用元分析"
        subtitle="AI回答で引用されるドメインとページの分析"
        onRefresh={handleRefresh}
        isRefreshing={isLoading}
        showDateRange={false}
      />

      <Tabs defaultValue="domains" className="space-y-6">
        <TabsList>
          <TabsTrigger value="domains">
            <Globe className="w-4 h-4 mr-2" />
            ドメインランキング
          </TabsTrigger>
          <TabsTrigger value="pages">
            <FileText className="w-4 h-4 mr-2" />
            ページ一覧
          </TabsTrigger>
        </TabsList>

        <TabsContent value="domains">
          {domainsData?.data && domainsData.data.length > 0 ? (
            <>
              <div className="bg-bg-secondary border border-border rounded-xl overflow-hidden">
                <DomainTable domains={domainsData.data} isLoading={domainsLoading} />
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
                <p className="text-sm text-text-muted">
                  {offset + 1} - {Math.min(offset + limit, domainsData.total)} 件を表示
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
                    disabled={offset + limit >= domainsData.total}
                    onClick={() => setOffset(offset + limit)}
                  >
                    次へ
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <EmptyState
              icon={<Link className="w-12 h-12" />}
              title="引用ドメインが見つかりません"
              description="まだAI回答で引用されたドメインのデータがありません。"
            />
          )}
        </TabsContent>

        <TabsContent value="pages">
          {pagesData?.data && pagesData.data.length > 0 ? (
            <>
              <PageList pages={pagesData.data} isLoading={pagesLoading} />

              {/* Pagination */}
              <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
                <p className="text-sm text-text-muted">
                  {offset + 1} - {Math.min(offset + limit, pagesData.total)} 件を表示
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
                    disabled={offset + limit >= pagesData.total}
                    onClick={() => setOffset(offset + limit)}
                  >
                    次へ
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <EmptyState
              icon={<FileText className="w-12 h-12" />}
              title="引用ページが見つかりません"
              description="まだAI回答で引用されたページのデータがありません。"
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

'use client';

import { useQuery } from '@tanstack/react-query';
import { useSettings } from './useSettings';
import { QUERY_STALE_TIME } from '@/lib/constants';
import { joinToCommaSeparated } from '@/lib/utils';
import { USE_MOCK_DATA, mockOverview } from '@/lib/mockData';
import type { DashboardOverview } from '@/types';

interface OverviewParams {
  dataSource?: string;
  country?: string;
}

async function fetchOverview(
  brand: string,
  competitors: string[],
  dataSource: string,
  country: string
): Promise<DashboardOverview> {
  // 仮データを使用する場合
  if (USE_MOCK_DATA) {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const allBrands = [brand, ...competitors.filter(Boolean)];
    const sovData = allBrands.map((b, i) => ({
      brand: b,
      shareOfVoice: i === 0 ? 34.2 : mockOverview.sov[i]?.shareOfVoice || 15 + Math.random() * 10,
    }));

    return {
      ...mockOverview,
      sov: sovData,
    };
  }

  const params = new URLSearchParams({
    brand,
    competitors: joinToCommaSeparated(competitors),
    data_source: dataSource,
    country,
  });

  const response = await fetch(`/api/overview?${params}`);

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to fetch overview data');
  }

  return response.json();
}

export function useOverview(params?: OverviewParams) {
  const { settings, isConfigured } = useSettings();

  const dataSource = params?.dataSource || settings.dataSources[0] || 'chatgpt';
  const country = params?.country || settings.country;

  return useQuery({
    queryKey: ['overview', settings.brand, settings.competitors, dataSource, country],
    queryFn: () => fetchOverview(settings.brand, settings.competitors, dataSource, country),
    enabled: isConfigured,
    staleTime: QUERY_STALE_TIME,
    retry: 2,
  });
}

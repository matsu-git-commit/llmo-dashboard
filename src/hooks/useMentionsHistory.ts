'use client';

import { useQuery } from '@tanstack/react-query';
import { useSettings } from './useSettings';
import { QUERY_STALE_TIME } from '@/lib/constants';
import { getDateRangeFromPreset, joinToCommaSeparated } from '@/lib/utils';
import { USE_MOCK_DATA, generateMockMentionsHistory } from '@/lib/mockData';
import type { MentionsHistoryItem } from '@/types';

interface MentionsHistoryParams {
  dateRange?: string;
  dataSource?: string;
  country?: string;
}

interface MentionsHistoryResponse {
  data: MentionsHistoryItem[];
}

async function fetchMentionsHistory(
  brand: string,
  competitors: string[],
  dataSource: string,
  country: string,
  dateFrom: string,
  dateTo: string
): Promise<MentionsHistoryResponse> {
  // 仮データを使用する場合
  if (USE_MOCK_DATA) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return generateMockMentionsHistory(brand);
  }

  const params = new URLSearchParams({
    brand,
    competitors: joinToCommaSeparated(competitors),
    data_source: dataSource,
    country,
    date_from: dateFrom,
    date_to: dateTo,
  });

  const response = await fetch(`/api/mentions/history?${params}`);

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to fetch mentions history');
  }

  return response.json();
}

export function useMentionsHistory(params?: MentionsHistoryParams) {
  const { settings, isConfigured } = useSettings();

  const dataSource = params?.dataSource || settings.dataSources[0] || 'chatgpt';
  const country = params?.country || settings.country;
  const { from: dateFrom, to: dateTo } = getDateRangeFromPreset(params?.dateRange || '30d');

  return useQuery({
    queryKey: ['mentions', 'history', settings.brand, settings.competitors, dataSource, country, dateFrom, dateTo],
    queryFn: () =>
      fetchMentionsHistory(settings.brand, settings.competitors, dataSource, country, dateFrom, dateTo),
    enabled: isConfigured,
    staleTime: QUERY_STALE_TIME,
    retry: 2,
  });
}

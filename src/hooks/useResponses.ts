'use client';

import { useQuery } from '@tanstack/react-query';
import { useSettings } from './useSettings';
import { QUERY_STALE_TIME } from '@/lib/constants';
import { joinToCommaSeparated } from '@/lib/utils';
import { USE_MOCK_DATA, generateMockResponses } from '@/lib/mockData';
import type { AIResponseItem } from '@/types';

interface ResponsesParams {
  dataSource?: string;
  country?: string;
  limit?: number;
  offset?: number;
  orderBy?: string;
  includeCompetitors?: boolean;
}

interface ResponsesResponse {
  data: AIResponseItem[];
  total: number;
}

async function fetchResponses(
  brand: string,
  competitors: string[],
  dataSource: string,
  country: string,
  limit: number,
  offset: number,
  orderBy?: string,
  includeCompetitors?: boolean
): Promise<ResponsesResponse> {
  // 仮データを使用する場合
  if (USE_MOCK_DATA) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const mockData = generateMockResponses(brand);
    return {
      data: mockData.data.slice(offset, offset + limit) as AIResponseItem[],
      total: mockData.total,
    };
  }

  const params = new URLSearchParams({
    brand,
    data_source: dataSource,
    country,
    limit: limit.toString(),
    offset: offset.toString(),
  });

  if (includeCompetitors && competitors.length > 0) {
    params.set('competitors', joinToCommaSeparated(competitors));
  }

  if (orderBy) {
    params.set('order_by', orderBy);
  }

  const response = await fetch(`/api/responses?${params}`);

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to fetch AI responses');
  }

  return response.json();
}

export function useResponses(params?: ResponsesParams) {
  const { settings, isConfigured } = useSettings();

  const dataSource = params?.dataSource || settings.dataSources[0] || 'chatgpt';
  const country = params?.country || settings.country;
  const limit = params?.limit || 20;
  const offset = params?.offset || 0;
  const orderBy = params?.orderBy;
  const includeCompetitors = params?.includeCompetitors ?? false;

  return useQuery({
    queryKey: [
      'responses',
      settings.brand,
      settings.competitors,
      dataSource,
      country,
      limit,
      offset,
      orderBy,
      includeCompetitors,
    ],
    queryFn: () =>
      fetchResponses(
        settings.brand,
        settings.competitors,
        dataSource,
        country,
        limit,
        offset,
        orderBy,
        includeCompetitors
      ),
    enabled: isConfigured,
    staleTime: QUERY_STALE_TIME,
    retry: 2,
  });
}

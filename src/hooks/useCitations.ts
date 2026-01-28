'use client';

import { useQuery } from '@tanstack/react-query';
import { useSettings } from './useSettings';
import { QUERY_STALE_TIME } from '@/lib/constants';
import { joinToCommaSeparated } from '@/lib/utils';
import { USE_MOCK_DATA, generateMockCitedDomains, generateMockCitedPages } from '@/lib/mockData';
import type { CitedDomainItem, CitedPageItem } from '@/types';

interface CitationsParams {
  dataSource?: string;
  country?: string;
  limit?: number;
  offset?: number;
}

interface CitedDomainsResponse {
  data: CitedDomainItem[];
  total: number;
}

interface CitedPagesResponse {
  data: CitedPageItem[];
  total: number;
}

async function fetchCitedDomains(
  brand: string,
  competitors: string[],
  dataSource: string,
  country: string,
  limit: number,
  offset: number
): Promise<CitedDomainsResponse> {
  // 仮データを使用する場合
  if (USE_MOCK_DATA) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const mockData = generateMockCitedDomains();
    return {
      data: mockData.data.slice(offset, offset + limit) as CitedDomainItem[],
      total: mockData.total,
    };
  }

  const params = new URLSearchParams({
    brand,
    competitors: joinToCommaSeparated(competitors),
    data_source: dataSource,
    country,
    limit: limit.toString(),
    offset: offset.toString(),
  });

  const response = await fetch(`/api/cited-domains?${params}`);

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to fetch cited domains');
  }

  return response.json();
}

async function fetchCitedPages(
  brand: string,
  competitors: string[],
  dataSource: string,
  country: string,
  limit: number,
  offset: number
): Promise<CitedPagesResponse> {
  // 仮データを使用する場合
  if (USE_MOCK_DATA) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const mockData = generateMockCitedPages();
    return {
      data: mockData.data.slice(offset, offset + limit) as CitedPageItem[],
      total: mockData.total,
    };
  }

  const params = new URLSearchParams({
    brand,
    competitors: joinToCommaSeparated(competitors),
    data_source: dataSource,
    country,
    limit: limit.toString(),
    offset: offset.toString(),
  });

  const response = await fetch(`/api/cited-pages?${params}`);

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to fetch cited pages');
  }

  return response.json();
}

export function useCitedDomains(params?: CitationsParams) {
  const { settings, isConfigured } = useSettings();

  const dataSource = params?.dataSource || settings.dataSources[0] || 'chatgpt';
  const country = params?.country || settings.country;
  const limit = params?.limit || 20;
  const offset = params?.offset || 0;

  return useQuery({
    queryKey: ['cited-domains', settings.brand, settings.competitors, dataSource, country, limit, offset],
    queryFn: () =>
      fetchCitedDomains(settings.brand, settings.competitors, dataSource, country, limit, offset),
    enabled: isConfigured,
    staleTime: QUERY_STALE_TIME,
    retry: 2,
  });
}

export function useCitedPages(params?: CitationsParams) {
  const { settings, isConfigured } = useSettings();

  const dataSource = params?.dataSource || settings.dataSources[0] || 'chatgpt';
  const country = params?.country || settings.country;
  const limit = params?.limit || 20;
  const offset = params?.offset || 0;

  return useQuery({
    queryKey: ['cited-pages', settings.brand, settings.competitors, dataSource, country, limit, offset],
    queryFn: () =>
      fetchCitedPages(settings.brand, settings.competitors, dataSource, country, limit, offset),
    enabled: isConfigured,
    staleTime: QUERY_STALE_TIME,
    retry: 2,
  });
}

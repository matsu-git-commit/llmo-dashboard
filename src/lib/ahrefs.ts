import { AHREFS_API_BASE_URL, API_ENDPOINTS } from './constants';
import { retryWithBackoff } from './utils';
import type {
  BrandRadarParams,
  HistoryParams,
  MentionsOverviewResponse,
  MentionsHistoryResponse,
  SOVOverviewResponse,
  SOVHistoryResponse,
  AIResponsesResponse,
  CitedDomainsResponse,
  CitedPagesResponse,
  ImpressionsOverviewResponse,
  ImpressionsHistoryResponse,
} from '@/types';

class AhrefsAPIError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string
  ) {
    super(message);
    this.name = 'AhrefsAPIError';
  }
}

function getAPIToken(): string {
  const token = process.env.AHREFS_API_TOKEN;
  if (!token) {
    throw new Error('AHREFS_API_TOKEN environment variable is not set');
  }
  return token;
}

async function fetchFromAhrefs<T>(
  endpoint: string,
  params: Record<string, string | number | undefined>
): Promise<T> {
  const token = getAPIToken();

  // Filter out undefined values
  const filteredParams: Record<string, string> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      filteredParams[key] = String(value);
    }
  }

  const url = new URL(`${AHREFS_API_BASE_URL}/${endpoint}`);
  url.search = new URLSearchParams(filteredParams).toString();

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new AhrefsAPIError(
      `Ahrefs API Error: ${errorText}`,
      response.status
    );
  }

  return response.json();
}

// Mentions Overview
export async function getMentionsOverview(
  params: BrandRadarParams
): Promise<MentionsOverviewResponse> {
  return retryWithBackoff(() =>
    fetchFromAhrefs<MentionsOverviewResponse>(API_ENDPOINTS.MENTIONS_OVERVIEW, {
      brand: params.brand,
      competitors: params.competitors,
      data_source: params.data_source,
      country: params.country,
      select: params.select || 'total,only_target_brand,only_competitor_brands,target_and_competitors_brands',
    })
  );
}

// Mentions History
export async function getMentionsHistory(
  params: HistoryParams
): Promise<MentionsHistoryResponse> {
  return retryWithBackoff(() =>
    fetchFromAhrefs<MentionsHistoryResponse>(API_ENDPOINTS.MENTIONS_HISTORY, {
      brand: params.brand,
      competitors: params.competitors,
      data_source: params.data_source,
      country: params.country,
      date_from: params.date_from,
      date_to: params.date_to,
    })
  );
}

// SOV Overview
export async function getSOVOverview(
  params: BrandRadarParams
): Promise<SOVOverviewResponse> {
  return retryWithBackoff(() =>
    fetchFromAhrefs<SOVOverviewResponse>(API_ENDPOINTS.SOV_OVERVIEW, {
      brand: params.brand,
      competitors: params.competitors,
      data_source: params.data_source,
      country: params.country,
    })
  );
}

// SOV History
export async function getSOVHistory(
  params: HistoryParams
): Promise<SOVHistoryResponse> {
  return retryWithBackoff(() =>
    fetchFromAhrefs<SOVHistoryResponse>(API_ENDPOINTS.SOV_HISTORY, {
      brand: params.brand,
      competitors: params.competitors,
      data_source: params.data_source,
      country: params.country,
      date_from: params.date_from,
      date_to: params.date_to,
    })
  );
}

// AI Responses
export async function getAIResponses(
  params: BrandRadarParams
): Promise<AIResponsesResponse> {
  return retryWithBackoff(() =>
    fetchFromAhrefs<AIResponsesResponse>(API_ENDPOINTS.AI_RESPONSES, {
      brand: params.brand,
      competitors: params.competitors,
      data_source: params.data_source,
      country: params.country,
      limit: params.limit || 100,
      offset: params.offset,
      order_by: params.order_by,
      // Note: 'response' field costs 10 API units, use select to control
      select: params.select || 'query,response,url,data_source,date,search_volume,mentioned_brands,cited_urls,country',
    })
  );
}

// Cited Domains
export async function getCitedDomains(
  params: BrandRadarParams
): Promise<CitedDomainsResponse> {
  return retryWithBackoff(() =>
    fetchFromAhrefs<CitedDomainsResponse>(API_ENDPOINTS.CITED_DOMAINS, {
      brand: params.brand,
      competitors: params.competitors,
      data_source: params.data_source,
      country: params.country,
      limit: params.limit || 50,
      offset: params.offset,
    })
  );
}

// Cited Pages
export async function getCitedPages(
  params: BrandRadarParams
): Promise<CitedPagesResponse> {
  return retryWithBackoff(() =>
    fetchFromAhrefs<CitedPagesResponse>(API_ENDPOINTS.CITED_PAGES, {
      brand: params.brand,
      competitors: params.competitors,
      data_source: params.data_source,
      country: params.country,
      limit: params.limit || 50,
      offset: params.offset,
    })
  );
}

// Impressions Overview
export async function getImpressionsOverview(
  params: BrandRadarParams
): Promise<ImpressionsOverviewResponse> {
  return retryWithBackoff(() =>
    fetchFromAhrefs<ImpressionsOverviewResponse>(API_ENDPOINTS.IMPRESSIONS_OVERVIEW, {
      brand: params.brand,
      data_source: params.data_source,
      country: params.country,
    })
  );
}

// Impressions History
export async function getImpressionsHistory(
  params: HistoryParams
): Promise<ImpressionsHistoryResponse> {
  return retryWithBackoff(() =>
    fetchFromAhrefs<ImpressionsHistoryResponse>(API_ENDPOINTS.IMPRESSIONS_HISTORY, {
      brand: params.brand,
      data_source: params.data_source,
      country: params.country,
      date_from: params.date_from,
      date_to: params.date_to,
    })
  );
}

export { AhrefsAPIError };

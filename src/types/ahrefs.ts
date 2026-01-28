// Ahrefs Brand Radar API Type Definitions

export type DataSource =
  | 'chatgpt'
  | 'gemini'
  | 'perplexity'
  | 'copilot'
  | 'google_ai_overviews'
  | 'google_ai_mode';

export interface BrandRadarParams {
  brand: string;
  competitors?: string;
  data_source: DataSource;
  country?: string;
  market?: string;
  where?: string;
  select?: string;
  limit?: number;
  offset?: number;
  order_by?: string;
}

export interface HistoryParams extends BrandRadarParams {
  date_from: string;
  date_to?: string;
}

// Mentions Overview Response
export interface MentionsOverviewResponse {
  total: number;
  only_target_brand: number;
  only_competitor_brands: number;
  target_and_competitors_brands: number;
}

// Mentions History Response
export interface MentionsHistoryItem {
  date: string;
  total: number;
  only_target_brand: number;
  only_competitor_brands: number;
  target_and_competitors_brands: number;
}

export interface MentionsHistoryResponse {
  mentions: MentionsHistoryItem[];
}

// SOV (Share of Voice) Overview Response
export interface SOVOverviewItem {
  brand: string;
  share_of_voice: number;
  mentions: number;
}

export interface SOVOverviewResponse {
  sov: SOVOverviewItem[];
}

// SOV History Response
export interface SOVHistoryItem {
  date: string;
  brand: string;
  share_of_voice: number;
  mentions: number;
}

export interface SOVHistoryResponse {
  sov: SOVHistoryItem[];
}

// AI Responses
export interface AIResponseItem {
  query: string;
  response: string;
  url?: string;
  data_source: DataSource;
  date: string;
  search_volume?: number;
  mentioned_brands: string[];
  cited_urls: string[];
  country: string;
}

export interface AIResponsesResponse {
  responses: AIResponseItem[];
}

// Cited Domains
export interface CitedDomainItem {
  domain: string;
  citations: number;
  target_brand_citations: number;
  competitor_citations: number;
  is_target_domain: boolean;
}

export interface CitedDomainsResponse {
  domains: CitedDomainItem[];
}

// Cited Pages
export interface CitedPageItem {
  url: string;
  domain: string;
  citations: number;
  target_brand_citations: number;
  competitor_citations: number;
  is_target_domain: boolean;
}

export interface CitedPagesResponse {
  pages: CitedPageItem[];
}

// Impressions Overview
export interface ImpressionsOverviewResponse {
  total_impressions: number;
  unique_queries: number;
}

// Impressions History
export interface ImpressionsHistoryItem {
  date: string;
  impressions: number;
  unique_queries: number;
}

export interface ImpressionsHistoryResponse {
  impressions: ImpressionsHistoryItem[];
}

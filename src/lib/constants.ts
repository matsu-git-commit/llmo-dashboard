import type { DataSource, NavItem } from '@/types';

export const DATA_SOURCES: { value: DataSource; label: string }[] = [
  { value: 'chatgpt', label: 'ChatGPT' },
  { value: 'gemini', label: 'Gemini' },
  { value: 'perplexity', label: 'Perplexity' },
  { value: 'copilot', label: 'Microsoft Copilot' },
  { value: 'google_ai_overviews', label: 'Google AI Overview' },
  { value: 'google_ai_mode', label: 'Google AI Mode' },
];

export const COUNTRIES = [
  { value: 'JP', label: '日本' },
  { value: 'US', label: 'アメリカ' },
  { value: 'GB', label: 'イギリス' },
  { value: 'DE', label: 'ドイツ' },
  { value: 'FR', label: 'フランス' },
  { value: 'AU', label: 'オーストラリア' },
  { value: 'CA', label: 'カナダ' },
  { value: 'IN', label: 'インド' },
  { value: 'SG', label: 'シンガポール' },
  { value: 'KR', label: '韓国' },
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'ダッシュボード', href: '/', icon: 'LayoutDashboard' },
  { label: 'AI回答詳細', href: '/responses', icon: 'MessageSquare' },
  { label: '引用元分析', href: '/citations', icon: 'Link' },
  { label: '競合比較', href: '/competitors', icon: 'Users' },
  { label: '設定', href: '/settings', icon: 'Settings' },
];

export const DATE_RANGE_PRESETS = [
  { value: '7d', label: '過去7日' },
  { value: '30d', label: '過去30日' },
  { value: '90d', label: '過去90日' },
];

export const DEFAULT_SETTINGS = {
  brand: '',
  competitors: [],
  dataSources: ['chatgpt'] as DataSource[],
  country: 'JP',
};

export const CHART_COLORS = {
  primary: '#00d4ff',
  secondary: '#7c3aed',
  success: '#22c55e',
  danger: '#ef4444',
  warning: '#f59e0b',
  muted: '#64748b',
};

export const BRAND_COLORS = [
  '#00d4ff', // Cyan (primary)
  '#7c3aed', // Purple
  '#f59e0b', // Amber
  '#22c55e', // Green
  '#ef4444', // Red
  '#ec4899', // Pink
  '#06b6d4', // Teal
  '#8b5cf6', // Violet
];

export const API_ENDPOINTS = {
  MENTIONS_OVERVIEW: 'brand-radar-mentions-overview',
  MENTIONS_HISTORY: 'brand-radar-mentions-history',
  SOV_OVERVIEW: 'brand-radar-sov-overview',
  SOV_HISTORY: 'brand-radar-sov-history',
  AI_RESPONSES: 'brand-radar-ai-responses',
  CITED_DOMAINS: 'brand-radar-cited-domains',
  CITED_PAGES: 'brand-radar-cited-pages',
  IMPRESSIONS_OVERVIEW: 'brand-radar-impressions-overview',
  IMPRESSIONS_HISTORY: 'brand-radar-impressions-history',
};

export const AHREFS_API_BASE_URL = 'https://api.ahrefs.com/v1';

export const QUERY_STALE_TIME = 5 * 60 * 1000; // 5 minutes

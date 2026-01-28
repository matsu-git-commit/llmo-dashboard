import type { DataSource } from './ahrefs';

// Application Settings
export interface AppSettings {
  brand: string;
  competitors: string[];
  dataSources: DataSource[];
  country: string;
}

// Dashboard Overview
export interface DashboardOverview {
  mentions: {
    total: number;
    onlyTargetBrand: number;
    trend?: number; // percentage change
  };
  sov: {
    brand: string;
    shareOfVoice: number;
  }[];
  citedDomains: {
    count: number;
    trend?: number;
  };
  impressions: {
    total: number;
    trend?: number;
  };
}

// Chart Data Types
export interface TrendDataPoint {
  date: string;
  value: number;
  label?: string;
}

export interface MultiSeriesTrendData {
  date: string;
  [key: string]: string | number;
}

// Filter Options
export interface FilterOptions {
  dataSources: DataSource[];
  dateFrom?: string;
  dateTo?: string;
  country: string;
  brand: string;
  competitors?: string;
  includeCompetitors?: boolean;
}

// Pagination
export interface PaginationParams {
  limit: number;
  offset: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  limit: number;
  offset: number;
}

// API Error
export interface APIError {
  message: string;
  code?: string;
  status?: number;
}

// Navigation
export interface NavItem {
  label: string;
  href: string;
  icon: string;
}

// Date Range
export type DateRangePreset = '7d' | '30d' | '90d' | 'custom';

export interface DateRange {
  from: string;
  to: string;
}

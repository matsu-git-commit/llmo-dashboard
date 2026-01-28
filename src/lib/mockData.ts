// 仮データ（デモ用）
// Ahrefs APIが設定されていない場合に使用されます

import type { DashboardOverview, MentionsHistoryItem, SOVHistoryItem, AIResponseItem, CitedDomainItem, CitedPageItem } from '@/types';

// ダッシュボード概要の仮データ
export const mockOverview: DashboardOverview = {
  mentions: {
    total: 1247,
    onlyTargetBrand: 892,
    trend: 12.5,
  },
  sov: [
    { brand: 'SEARCH WRITE', shareOfVoice: 34.2 },
    { brand: 'MIERUCA', shareOfVoice: 28.5 },
    { brand: 'Keywordmap', shareOfVoice: 22.1 },
    { brand: 'Ahrefs', shareOfVoice: 15.2 },
  ],
  citedDomains: {
    count: 156,
    trend: 8.3,
  },
  impressions: {
    total: 523000,
    trend: 15.7,
  },
};

// 言及数履歴の仮データ（過去30日分）
export function generateMockMentionsHistory(brand: string): { data: MentionsHistoryItem[] } {
  const data: MentionsHistoryItem[] = [];
  const today = new Date();

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);

    const baseTotal = 35 + Math.floor(Math.random() * 20);
    const onlyTarget = Math.floor(baseTotal * (0.6 + Math.random() * 0.2));
    const onlyCompetitor = Math.floor(baseTotal * (0.1 + Math.random() * 0.1));

    data.push({
      date: date.toISOString().split('T')[0],
      total: baseTotal,
      only_target_brand: onlyTarget,
      only_competitor_brands: onlyCompetitor,
      target_and_competitors_brands: baseTotal - onlyTarget - onlyCompetitor,
    });
  }

  return { data };
}

// SOV履歴の仮データ（過去30日分）
export function generateMockSOVHistory(brand: string, competitors: string[]): { data: SOVHistoryItem[] } {
  const data: SOVHistoryItem[] = [];
  const today = new Date();
  const allBrands = [brand, ...competitors.filter(Boolean)];

  // ブランドが1つもない場合はデフォルト値を使用
  const brandsToUse = allBrands.length > 0 ? allBrands : ['自社ブランド'];

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    // 各ブランドのSOVを生成（合計100%になるように）
    let remaining = 100;
    brandsToUse.forEach((b, index) => {
      let sov: number;
      if (index === brandsToUse.length - 1) {
        sov = Math.round(remaining * 10) / 10;
      } else {
        const baseShare = 100 / brandsToUse.length;
        sov = Math.max(5, Math.min(50, baseShare + (Math.random() - 0.5) * 20));
        sov = Math.round(sov * 10) / 10;
        remaining -= sov;
      }

      data.push({
        date: dateStr,
        brand: b,
        share_of_voice: sov,
        mentions: Math.floor(30 + Math.random() * 20),
      });
    });
  }

  return { data };
}

// AI回答の仮データ
export function generateMockResponses(brand: string): { data: AIResponseItem[]; total: number } {
  const questions = [
    'SEOツールでおすすめはどれですか？',
    'コンテンツマーケティングに使えるツールを教えて',
    '検索順位を上げる方法は？',
    'キーワード調査ツールの比較',
    'オウンドメディアの運営に必要なツール',
    'SEO分析ツールの選び方',
    'Webサイトの改善点を見つける方法',
    '競合分析ができるツールは？',
    'コンテンツSEOの始め方',
    'ブログのアクセスを増やすには',
  ];

  const responses = [
    `${brand}は、AIを活用したコンテンツ分析が特徴的なSEOツールです。特に、検索意図の分析や競合比較において優れた機能を提供しています。`,
    `SEOツールを選ぶ際は、キーワード調査、順位追跡、コンテンツ分析の3つの機能が重要です。${brand}はこれらをバランスよく備えています。`,
    `${brand}の強みは、日本語コンテンツに特化した分析機能です。海外ツールと比較して、日本市場向けの精度が高いと評価されています。`,
  ];

  const data: AIResponseItem[] = questions.slice(0, 10).map((q, i) => ({
    query: q,
    response: responses[i % responses.length],
    mentioned_brands: i % 2 === 0 ? [brand] : [brand, 'MIERUCA'],
    cited_urls: [`https://example.com/article-${i + 1}`],
    search_volume: Math.floor(1000 + Math.random() * 9000),
    date: new Date(Date.now() - i * 86400000).toISOString().split('T')[0],
    data_source: (['chatgpt', 'gemini', 'perplexity'] as const)[i % 3],
    country: 'JP',
  }));

  return { data, total: 156 };
}

// 引用ドメインの仮データ
export function generateMockCitedDomains(): { data: CitedDomainItem[]; total: number } {
  const domains = [
    { domain: 'example.com', citations: 45, forTarget: 32, forCompetitors: 13 },
    { domain: 'blog.example.jp', citations: 38, forTarget: 25, forCompetitors: 13 },
    { domain: 'techblog.io', citations: 31, forTarget: 20, forCompetitors: 11 },
    { domain: 'seo-guide.com', citations: 28, forTarget: 18, forCompetitors: 10 },
    { domain: 'marketing-tips.jp', citations: 24, forTarget: 15, forCompetitors: 9 },
    { domain: 'webmaster-central.com', citations: 21, forTarget: 14, forCompetitors: 7 },
    { domain: 'content-strategy.io', citations: 19, forTarget: 12, forCompetitors: 7 },
    { domain: 'digital-marketing.jp', citations: 17, forTarget: 11, forCompetitors: 6 },
    { domain: 'analytics-blog.com', citations: 15, forTarget: 10, forCompetitors: 5 },
    { domain: 'growth-hack.io', citations: 13, forTarget: 8, forCompetitors: 5 },
  ];

  return {
    data: domains.map((d) => ({
      domain: d.domain,
      citations: d.citations,
      target_brand_citations: d.forTarget,
      competitor_citations: d.forCompetitors,
      is_target_domain: d.forTarget > d.forCompetitors,
    })),
    total: domains.length,
  };
}

// 引用ページの仮データ
export function generateMockCitedPages(): { data: CitedPageItem[]; total: number } {
  const pages = [
    { url: 'https://example.com/seo-guide-2024', domain: 'example.com', citations: 12 },
    { url: 'https://blog.example.jp/content-marketing', domain: 'blog.example.jp', citations: 10 },
    { url: 'https://techblog.io/keyword-research', domain: 'techblog.io', citations: 9 },
    { url: 'https://seo-guide.com/tools-comparison', domain: 'seo-guide.com', citations: 8 },
    { url: 'https://marketing-tips.jp/organic-traffic', domain: 'marketing-tips.jp', citations: 7 },
  ];

  return {
    data: pages.map((p) => ({
      url: p.url,
      domain: p.domain,
      citations: p.citations,
      target_brand_citations: Math.floor(p.citations * 0.6),
      competitor_citations: Math.ceil(p.citations * 0.4),
      is_target_domain: true,
    })),
    total: pages.length,
  };
}

// 仮データを使用するかどうかのフラグ
// 本番環境ではAhrefs APIを使用する場合は false に設定
export const USE_MOCK_DATA = true;

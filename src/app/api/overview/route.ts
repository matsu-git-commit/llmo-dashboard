import { NextRequest, NextResponse } from 'next/server';
import {
  getMentionsOverview,
  getSOVOverview,
  getCitedDomains,
  getImpressionsOverview,
} from '@/lib/ahrefs';
import type { DataSource, DashboardOverview } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const brand = searchParams.get('brand');
    const competitors = searchParams.get('competitors') || '';
    const dataSource = (searchParams.get('data_source') || 'chatgpt') as DataSource;
    const country = searchParams.get('country') || 'JP';

    if (!brand) {
      return NextResponse.json(
        { message: 'brand parameter is required' },
        { status: 400 }
      );
    }

    // Fetch all data in parallel
    const [mentionsData, sovData, domainsData, impressionsData] = await Promise.all([
      getMentionsOverview({
        brand,
        competitors: competitors || undefined,
        data_source: dataSource,
        country,
      }),
      getSOVOverview({
        brand,
        competitors: competitors || undefined,
        data_source: dataSource,
        country,
      }),
      getCitedDomains({
        brand,
        competitors: competitors || undefined,
        data_source: dataSource,
        country,
        limit: 1000,
      }),
      getImpressionsOverview({
        brand,
        data_source: dataSource,
        country,
      }),
    ]);

    const response: DashboardOverview = {
      mentions: {
        total: mentionsData.total,
        onlyTargetBrand: mentionsData.only_target_brand,
      },
      sov: sovData.sov.map((item) => ({
        brand: item.brand,
        shareOfVoice: item.share_of_voice,
      })),
      citedDomains: {
        count: domainsData.domains.length,
      },
      impressions: {
        total: impressionsData.total_impressions,
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching overview data:', error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}

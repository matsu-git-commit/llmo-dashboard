import { NextRequest, NextResponse } from 'next/server';
import { getCitedDomains } from '@/lib/ahrefs';
import type { DataSource } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const brand = searchParams.get('brand');
    const competitors = searchParams.get('competitors') || '';
    const dataSource = (searchParams.get('data_source') || 'chatgpt') as DataSource;
    const country = searchParams.get('country') || 'JP';
    const limit = parseInt(searchParams.get('limit') || '20', 10);
    const offset = parseInt(searchParams.get('offset') || '0', 10);

    if (!brand) {
      return NextResponse.json(
        { message: 'brand parameter is required' },
        { status: 400 }
      );
    }

    const data = await getCitedDomains({
      brand,
      competitors: competitors || undefined,
      data_source: dataSource,
      country,
      limit,
      offset,
    });

    return NextResponse.json({
      data: data.domains,
      total: data.domains.length,
    });
  } catch (error) {
    console.error('Error fetching cited domains:', error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { getMentionsHistory } from '@/lib/ahrefs';
import type { DataSource } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const brand = searchParams.get('brand');
    const competitors = searchParams.get('competitors') || '';
    const dataSource = (searchParams.get('data_source') || 'chatgpt') as DataSource;
    const country = searchParams.get('country') || 'JP';
    const dateFrom = searchParams.get('date_from');
    const dateTo = searchParams.get('date_to');

    if (!brand) {
      return NextResponse.json(
        { message: 'brand parameter is required' },
        { status: 400 }
      );
    }

    if (!dateFrom) {
      return NextResponse.json(
        { message: 'date_from parameter is required' },
        { status: 400 }
      );
    }

    const data = await getMentionsHistory({
      brand,
      competitors: competitors || undefined,
      data_source: dataSource,
      country,
      date_from: dateFrom,
      date_to: dateTo || undefined,
    });

    return NextResponse.json({ data: data.mentions });
  } catch (error) {
    console.error('Error fetching mentions history:', error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { getAIResponses } from '@/lib/ahrefs';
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
    const orderBy = searchParams.get('order_by') || undefined;

    if (!brand) {
      return NextResponse.json(
        { message: 'brand parameter is required' },
        { status: 400 }
      );
    }

    const data = await getAIResponses({
      brand,
      competitors: competitors || undefined,
      data_source: dataSource,
      country,
      limit,
      offset,
      order_by: orderBy,
    });

    return NextResponse.json({
      data: data.responses,
      total: data.responses.length,
    });
  } catch (error) {
    console.error('Error fetching AI responses:', error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}

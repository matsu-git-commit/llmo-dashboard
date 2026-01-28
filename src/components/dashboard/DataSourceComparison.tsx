'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent, Skeleton } from '@/components/ui';
import { DATA_SOURCES, BRAND_COLORS } from '@/lib/constants';
import { formatNumber } from '@/lib/utils';

interface DataSourceData {
  dataSource: string;
  mentions: number;
}

interface DataSourceComparisonProps {
  title: string;
  data: DataSourceData[];
  isLoading?: boolean;
  height?: number;
}

export function DataSourceComparison({
  title,
  data,
  isLoading,
  height = 250,
}: DataSourceComparisonProps) {
  if (isLoading) {
    return (
      <Card variant="bordered">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="w-full" style={{ height }} />
        </CardContent>
      </Card>
    );
  }

  // Map data source values to labels
  const chartData = data.map((item) => {
    const source = DATA_SOURCES.find((s) => s.value === item.dataSource);
    return {
      name: source?.label || item.dataSource,
      value: item.mentions,
    };
  });

  return (
    <Card variant="bordered">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 100 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" horizontal />
            <XAxis
              type="number"
              stroke="#64748b"
              fontSize={12}
              tickFormatter={(value) => formatNumber(value)}
            />
            <YAxis
              type="category"
              dataKey="name"
              stroke="#64748b"
              fontSize={12}
              width={90}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111d32',
                border: '1px solid #1e3a5f',
                borderRadius: '8px',
              }}
              formatter={(value) => [formatNumber(value as number), '言及数']}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]}>
              {chartData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={BRAND_COLORS[index % BRAND_COLORS.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

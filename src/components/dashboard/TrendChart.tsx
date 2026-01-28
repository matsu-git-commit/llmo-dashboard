'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent, Skeleton } from '@/components/ui';
import { BRAND_COLORS } from '@/lib/constants';
import { formatDate, formatNumber } from '@/lib/utils';

interface DataPoint {
  date: string;
  [key: string]: string | number;
}

interface TrendChartProps {
  title: string;
  data: DataPoint[];
  lines: {
    dataKey: string;
    name: string;
    color?: string;
  }[];
  isLoading?: boolean;
  height?: number;
  yAxisFormatter?: (value: number) => string;
}

export function TrendChart({
  title,
  data,
  lines,
  isLoading,
  height = 300,
  yAxisFormatter = (value) => formatNumber(value),
}: TrendChartProps) {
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

  return (
    <Card variant="bordered">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
            <XAxis
              dataKey="date"
              stroke="#64748b"
              fontSize={12}
              tickFormatter={(value) => {
                const date = new Date(value);
                return `${date.getMonth() + 1}/${date.getDate()}`;
              }}
            />
            <YAxis
              stroke="#64748b"
              fontSize={12}
              tickFormatter={yAxisFormatter}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111d32',
                border: '1px solid #1e3a5f',
                borderRadius: '8px',
              }}
              labelStyle={{ color: '#f8fafc' }}
              labelFormatter={(value) => formatDate(value as string)}
              formatter={(value, name) => [
                yAxisFormatter(value as number),
                name,
              ]}
            />
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              formatter={(value) => <span style={{ color: '#94a3b8' }}>{value}</span>}
            />
            {lines.map((line, index) => (
              <Line
                key={line.dataKey}
                type="monotone"
                dataKey={line.dataKey}
                name={line.name}
                stroke={line.color || BRAND_COLORS[index % BRAND_COLORS.length]}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 2 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

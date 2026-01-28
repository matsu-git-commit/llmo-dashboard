'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent, Skeleton } from '@/components/ui';
import { BRAND_COLORS } from '@/lib/constants';
import { formatPercent } from '@/lib/utils';

interface SOVData {
  brand: string;
  shareOfVoice: number;
}

interface SOVPieChartProps {
  title: string;
  data: SOVData[];
  isLoading?: boolean;
  height?: number;
}

export function SOVPieChart({
  title,
  data,
  isLoading,
  height = 300,
}: SOVPieChartProps) {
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

  const chartData = data.map((item) => ({
    name: item.brand,
    value: item.shareOfVoice,
  }));

  return (
    <Card variant="bordered">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
              label={({ name, value }) => `${name}: ${formatPercent(value)}`}
              labelLine={{ stroke: '#64748b' }}
            >
              {chartData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={BRAND_COLORS[index % BRAND_COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#111d32',
                border: '1px solid #1e3a5f',
                borderRadius: '8px',
              }}
              formatter={(value) => [formatPercent(value as number), 'シェア']}
            />
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              formatter={(value) => <span style={{ color: '#94a3b8' }}>{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

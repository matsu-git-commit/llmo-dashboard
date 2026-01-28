'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Save, RotateCcw, Plus, X } from 'lucide-react';
import { Header } from '@/components/layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Button, Input, Select, Checkbox } from '@/components/ui';
import { useSettings } from '@/hooks';
import { DATA_SOURCES, COUNTRIES } from '@/lib/constants';
import type { DataSource } from '@/types';

const settingsSchema = z.object({
  brand: z.string().min(1, 'ブランド名を入力してください'),
  competitors: z.string(),
  dataSources: z.array(z.string()).min(1, '少なくとも1つのデータソースを選択してください'),
  country: z.string().min(1, '国を選択してください'),
});

type SettingsFormData = z.infer<typeof settingsSchema>;

export default function SettingsPage() {
  const { settings, updateSettings, resetSettings } = useSettings();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isDirty },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      brand: settings.brand,
      competitors: settings.competitors.join(', '),
      dataSources: settings.dataSources,
      country: settings.country,
    },
  });

  const watchedDataSources = watch('dataSources');

  const onSubmit = (data: SettingsFormData) => {
    updateSettings({
      brand: data.brand.trim(),
      competitors: data.competitors
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      dataSources: data.dataSources as DataSource[],
      country: data.country,
    });
  };

  const handleDataSourceToggle = (value: string) => {
    const current = watchedDataSources || [];
    if (current.includes(value)) {
      setValue(
        'dataSources',
        current.filter((v) => v !== value),
        { shouldDirty: true }
      );
    } else {
      setValue('dataSources', [...current, value], { shouldDirty: true });
    }
  };

  return (
    <div>
      <Header
        title="設定"
        subtitle="ブランドと監視対象の設定"
        showDateRange={false}
        showDataSource={false}
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-3xl">
        {/* Brand Settings */}
        <Card variant="bordered">
          <CardHeader>
            <CardTitle>ブランド設定</CardTitle>
            <CardDescription>
              AIで監視する自社ブランド名を設定します。複数の表記がある場合はカンマ区切りで入力してください。
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="自社ブランド名"
              placeholder="例: SEARCH WRITE, サーチライト"
              hint="表記ゆれがある場合はカンマ区切りで入力"
              error={errors.brand?.message}
              {...register('brand')}
            />
          </CardContent>
        </Card>

        {/* Competitor Settings */}
        <Card variant="bordered">
          <CardHeader>
            <CardTitle>競合設定</CardTitle>
            <CardDescription>
              比較対象となる競合ブランドを設定します（最大5社推奨）
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="競合ブランド名"
              placeholder="例: MIERUCA, Keywordmap, Ahrefs"
              hint="カンマ区切りで複数入力可能"
              {...register('competitors')}
            />
          </CardContent>
        </Card>

        {/* Data Source Settings */}
        <Card variant="bordered">
          <CardHeader>
            <CardTitle>監視対象LLM</CardTitle>
            <CardDescription>
              監視するAI/LLMプラットフォームを選択してください
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {DATA_SOURCES.map((source) => (
                <label
                  key={source.value}
                  className="flex items-center gap-3 p-3 rounded-lg bg-bg-tertiary border border-border cursor-pointer hover:border-border-light transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={watchedDataSources?.includes(source.value) || false}
                    onChange={() => handleDataSourceToggle(source.value)}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                      watchedDataSources?.includes(source.value)
                        ? 'bg-accent-primary border-accent-primary'
                        : 'border-border'
                    }`}
                  >
                    {watchedDataSources?.includes(source.value) && (
                      <svg
                        className="w-3 h-3 text-bg-primary"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-text-primary">{source.label}</span>
                </label>
              ))}
            </div>
            {errors.dataSources && (
              <p className="mt-2 text-sm text-accent-danger">{errors.dataSources.message}</p>
            )}
          </CardContent>
        </Card>

        {/* Region Settings */}
        <Card variant="bordered">
          <CardHeader>
            <CardTitle>地域設定</CardTitle>
            <CardDescription>
              監視対象の国/地域を選択してください
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Select
              label="対象国"
              options={COUNTRIES}
              error={errors.country?.message}
              {...register('country')}
            />
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4">
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              resetSettings();
              window.location.reload();
            }}
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            リセット
          </Button>
          <Button type="submit" variant="primary" disabled={!isDirty}>
            <Save className="w-4 h-4 mr-2" />
            保存
          </Button>
        </div>
      </form>
    </div>
  );
}

import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/providers';
import { DashboardShell } from '@/components/layout';

export const metadata: Metadata = {
  title: 'LLMO Dashboard - AI可視性分析',
  description: 'ChatGPT、Gemini、PerplexityなどのAI検索における自社ブランドの可視性を監視・分析するダッシュボード',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased font-sans">
        <Providers>
          <DashboardShell>{children}</DashboardShell>
        </Providers>
      </body>
    </html>
  );
}

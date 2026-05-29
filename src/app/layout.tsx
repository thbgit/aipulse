import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/theme-provider';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'AIPulse - AI 工具新闻资讯',
    template: '%s | AIPulse',
  },
  description:
    '追踪 AI 工具前沿，洞察行业变革。每日精选最有价值的大模型、图像生成、编程助手、效率工具等 AI 资讯。',
  keywords: [
    'AI资讯',
    'AI工具',
    '大模型',
    '人工智能',
    'GPT',
    'Claude',
    'Midjourney',
    'AI编程',
    '图像生成',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

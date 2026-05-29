import { NewsCard } from '@/components/news-card';
import { Separator } from '@/components/ui/separator';
import { getTrendingArticles } from '@/lib/data';
import { TrendingUp, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function Sidebar() {
  const trending = getTrendingArticles(5);

  return (
    <aside className="space-y-6">
      {/* Trending Section */}
      <div className="rounded-lg border border-border/60 bg-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="h-4 w-4 text-brand" />
          <h3 className="text-sm font-semibold text-foreground">热门阅读</h3>
        </div>
        <div className="divide-y divide-border/60">
          {trending.map((article, index) => (
            <div key={article.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
              <span className="text-2xl font-bold text-brand/40 leading-none shrink-0 w-6 text-center">
                {index + 1}
              </span>
              <div className="flex-1 min-w-0">
                <a
                  href={`/article/${article.id}`}
                  className="text-sm font-medium text-foreground leading-snug line-clamp-2 hover:text-brand transition-colors"
                >
                  {article.title}
                </a>
                <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                  <span>{article.views.toLocaleString()} 阅读</span>
                  <span>{article.publishedAt.slice(5)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tags Section */}
      <div className="rounded-lg border border-border/60 bg-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="h-4 w-4 text-brand" />
          <h3 className="text-sm font-semibold text-foreground">热门标签</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            'GPT-5',
            'DeepSeek',
            'Midjourney',
            'Claude',
            'AI编程',
            '图像生成',
            '开源',
            'AI安全',
            'Cursor',
            '大模型',
            '自动化',
            '视频生成',
          ].map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="cursor-pointer hover:bg-brand hover:text-brand-foreground transition-colors"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="rounded-lg border border-brand/20 bg-brand/5 p-5">
        <h3 className="text-sm font-semibold text-foreground mb-2">
          订阅 AI 日报
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          每日精选 AI 领域最值得关注的资讯，直达你的邮箱。
        </p>
        <div className="space-y-2">
          <input
            type="email"
            placeholder="your@email.com"
            className="w-full h-9 rounded-md border border-border/60 bg-background px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
          />
          <button className="w-full h-9 rounded-md bg-brand text-brand-foreground text-sm font-medium hover:bg-brand/90 transition-colors">
            免费订阅
          </button>
        </div>
      </div>
    </aside>
  );
}

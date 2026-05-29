import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { NewsCard } from '@/components/news-card';
import { Clock, Eye, User, Calendar, ChevronRight } from 'lucide-react';
import {
  getArticleById,
  getRelatedArticles,
  categoryLabels,
} from '@/lib/data';

interface ArticlePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { id } = await params;
  const article = getArticleById(id);
  if (!article) {
    return { title: '文章未找到' };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { id } = await params;
  const article = getArticleById(id);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles(id);

  return (
    <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-foreground transition-colors">
          首页
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/" className="hover:text-foreground transition-colors">
          {categoryLabels[article.category]}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-foreground truncate max-w-[200px] sm:max-w-[400px]">
          {article.title}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Article Content */}
        <div className="lg:col-span-2">
          {/* Header */}
          <header className="mb-8">
            <Badge className="mb-4 bg-brand text-brand-foreground hover:bg-brand/90 border-0">
              {categoryLabels[article.category]}
            </Badge>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-5">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4" />
                {article.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {article.publishedAt}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {article.readTime} 分钟阅读
              </span>
              <span className="flex items-center gap-1.5">
                <Eye className="h-4 w-4" />
                {article.views.toLocaleString()} 阅读
              </span>
            </div>
          </header>

          {/* Cover Image */}
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg mb-8">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 66vw"
              priority
            />
          </div>

          {/* Article Body */}
          <div
            className="prose-article"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Tags */}
          <div className="mt-8 pt-6 border-t border-border/60">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground mr-1">标签：</span>
              {article.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="hover:bg-brand hover:text-brand-foreground transition-colors cursor-pointer"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="rounded-lg border border-border/60 bg-card p-5 mb-6">
              <h3 className="text-sm font-semibold text-foreground mb-4">
                相关推荐
              </h3>
              <div className="divide-y divide-border/60">
                {relatedArticles.map((related) => (
                  <NewsCard
                    key={related.id}
                    article={related}
                    variant="compact"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quick Links */}
          <div className="rounded-lg border border-border/60 bg-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">
              快速导航
            </h3>
            <nav className="space-y-2">
              <Link
                href="/"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-brand transition-colors py-1"
              >
                <ChevronRight className="h-3.5 w-3.5" />
                返回首页
              </Link>
              <Link
                href="/"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-brand transition-colors py-1"
              >
                <ChevronRight className="h-3.5 w-3.5" />
                浏览更多{categoryLabels[article.category]}资讯
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </article>
  );
}

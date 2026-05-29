import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Clock, Eye, ArrowRight } from 'lucide-react';
import { type Article, categoryLabels } from '@/lib/data';

interface NewsCardProps {
  article: Article;
  variant?: 'default' | 'compact';
}

export function NewsCard({ article, variant = 'default' }: NewsCardProps) {
  if (variant === 'compact') {
    return (
      <Link
        href={`/article/${article.id}`}
        className="group flex gap-4 py-3 first:pt-0 last:pb-0"
      >
        <div className="relative w-20 h-20 shrink-0 overflow-hidden rounded-md">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="80px"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-foreground leading-snug line-clamp-2 group-hover:text-brand transition-colors">
            {article.title}
          </h4>
          <div className="flex items-center gap-2 mt-1.5 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              {article.views.toLocaleString()}
            </span>
            <span>{article.publishedAt.slice(5)}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/article/${article.id}`}
      className="group block"
    >
      <article className="rounded-lg border border-border/60 bg-card overflow-hidden transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 hover:border-border">
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <Badge className="absolute top-3 left-3 bg-brand text-brand-foreground hover:bg-brand/90 border-0 text-xs">
            {categoryLabels[article.category]}
          </Badge>
        </div>
        <div className="p-4">
          <h3 className="text-base font-semibold text-foreground leading-snug line-clamp-2 mb-2 group-hover:text-brand transition-colors">
            {article.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {article.excerpt}
          </p>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-3">
              <span>{article.author}</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {article.readTime} 分钟
              </span>
            </div>
            <span className="flex items-center gap-1 text-brand opacity-0 group-hover:opacity-100 transition-opacity">
              阅读 <ArrowRight className="h-3 w-3" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

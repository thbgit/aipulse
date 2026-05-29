import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Clock, Eye } from 'lucide-react';
import { type Article, categoryLabels } from '@/lib/data';

interface HeroSectionProps {
  articles: Article[];
}

export function HeroSection({ articles }: HeroSectionProps) {
  const mainArticle = articles[0];
  const sideArticles = articles.slice(1, 3);

  if (!mainArticle) return null;

  return (
    <section className="mb-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Main Feature */}
        <Link
          href={`/article/${mainArticle.id}`}
          className="group lg:col-span-2 relative overflow-hidden rounded-lg"
        >
          <div className="relative aspect-[16/9] lg:aspect-auto lg:h-full min-h-[320px]">
            <Image
              src={mainArticle.coverImage}
              alt={mainArticle.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 66vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
              <Badge className="mb-3 bg-brand text-brand-foreground hover:bg-brand/90 border-0">
                {categoryLabels[mainArticle.category]}
              </Badge>
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3 leading-tight group-hover:text-brand transition-colors">
                {mainArticle.title}
              </h2>
              <p className="text-white/75 text-sm lg:text-base line-clamp-2 mb-3">
                {mainArticle.excerpt}
              </p>
              <div className="flex items-center gap-4 text-white/60 text-xs">
                <span>{mainArticle.author}</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {mainArticle.readTime} 分钟
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  {mainArticle.views.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </Link>

        {/* Side Features */}
        <div className="flex flex-col gap-5">
          {sideArticles.map((article) => (
            <Link
              key={article.id}
              href={`/article/${article.id}`}
              className="group relative overflow-hidden rounded-lg flex-1 min-h-[180px]"
            >
              <div className="relative h-full">
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <Badge className="mb-2 bg-brand text-brand-foreground hover:bg-brand/90 border-0 text-xs">
                    {categoryLabels[article.category]}
                  </Badge>
                  <h3 className="text-base font-semibold text-white leading-snug group-hover:text-brand transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <div className="flex items-center gap-3 text-white/60 text-xs mt-2">
                    <span>{article.author}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {article.readTime} 分钟
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

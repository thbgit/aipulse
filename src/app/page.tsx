'use client';

import { useState } from 'react';
import { HeroSection } from '@/components/hero-section';
import { NewsCard } from '@/components/news-card';
import { CategoryTabs } from '@/components/category-tabs';
import { Sidebar } from '@/components/sidebar';
import {
  getFeaturedArticles,
  getArticlesByCategory,
  type Category,
} from '@/lib/data';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const featured = getFeaturedArticles();
  const filteredArticles = getArticlesByCategory(activeCategory);
  const nonFeatured =
    activeCategory === 'all'
      ? filteredArticles.filter((a) => !a.featured)
      : filteredArticles;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <HeroSection articles={featured} />

      {/* Category Tabs */}
      <CategoryTabs
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* News Grid */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {nonFeatured.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
          {nonFeatured.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">
                该分类下暂无资讯，敬请期待
              </p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Sidebar />
        </div>
      </div>
    </div>
  );
}

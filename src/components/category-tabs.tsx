'use client';

import { categories, categoryLabels, type Category } from '@/lib/data';
import { cn } from '@/lib/utils';

interface CategoryTabsProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

export function CategoryTabs({
  activeCategory,
  onCategoryChange,
}: CategoryTabsProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={cn(
              'relative px-4 py-2 text-sm font-medium whitespace-nowrap rounded-md transition-colors',
              activeCategory === category
                ? 'text-brand'
                : 'text-muted-foreground hover:text-foreground hover:bg-accent'
            )}
          >
            {categoryLabels[category]}
            {activeCategory === category && (
              <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-brand rounded-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

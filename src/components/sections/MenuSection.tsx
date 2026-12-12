import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../../data/menu';
import type { DietaryTag, MenuCategory, MenuItem } from '../../types/restaurant';
import { Button } from '../ui/Button';
import { DishCard } from '../ui/DishCard';
import { SectionHeading } from '../ui/SectionHeading';

interface MenuSectionProps {
  onSelectDish: (item: MenuItem) => void;
  showSearchAndDietary?: boolean;
  previewLimit?: number;
  onViewFullMenu?: () => void;
}

type CategoryFilter = 'All' | MenuCategory;

const CATEGORY_TABS: CategoryFilter[] = ['All', ...MENU_CATEGORIES];
const DIETARY_TAGS: DietaryTag[] = [
  'Chef Signature',
  'Vegetarian',
  'Gluten-Free',
  'Seafood',
];

export function MenuSection({
  onSelectDish,
  showSearchAndDietary = false,
  previewLimit,
  onViewFullMenu,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [activeTag, setActiveTag] = useState<DietaryTag | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) {
        return false;
      }
      if (activeTag && !item.tags?.includes(activeTag)) {
        return false;
      }
      if (query) {
        const hay = `${item.name} ${item.description} ${item.ingredients}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (previewLimit && activeCategory === 'All' && !activeTag && !query) {
      return list.slice(0, previewLimit);
    }
    return list;
  }, [activeCategory, activeTag, searchQuery, previewLimit]);

  const clearFilters = () => {
    setActiveCategory('All');
    setActiveTag(null);
    setSearchQuery('');
  };

  return (
    <section
      id="menu"
      className="relative border-t border-white/5 bg-[#141414] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curated Culinary Repertoire"
          title="Seasonal Food & Beverage Menu"
          description="Filter by course to explore our starters, wood-fired main courses, artisanal desserts, and signature cellar pours. All prices shown are sample demo figures."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {CATEGORY_TABS.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? MENU_ITEMS.length
                : MENU_ITEMS.filter((i) => i.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'border-[#C9A24D] bg-[#C9A24D] text-[#121212] font-semibold shadow-[0_8px_24px_-8px_rgba(201,162,77,0.55)]'
                    : 'border-white/15 bg-[#1B1B1B] text-[#E7DCCB] hover:border-[#C9A24D]/50 hover:text-[#F5EFE6]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] ${
                    isActive
                      ? 'bg-[#121212]/15 text-[#121212]'
                      : 'bg-white/10 text-[#A89B87]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Optional Search & Dietary Filters */}
        {showSearchAndDietary && (
          <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#181818] p-4 md:flex-row">
            <div className="relative w-full md:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A89B87]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes or ingredients..."
                aria-label="Search menu dishes"
                className="w-full rounded-xl border border-white/15 bg-[#121212] py-2.5 pr-9 pl-10 text-sm text-[#F5EFE6] placeholder-[#7C7264] focus:border-[#C9A24D] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#A89B87] hover:text-[#F5EFE6] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {DIETARY_TAGS.map((tag) => {
                const active = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setActiveTag(active ? null : tag)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                      active
                        ? 'border-[#C9A24D] bg-[#C9A24D]/20 text-[#E7C97E]'
                        : 'border-white/15 bg-[#121212] text-[#CFC1AB] hover:border-white/30'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          {filteredItems.length > 0 ? (
            <motion.div
              key={`${activeCategory}-${activeTag ?? 'none'}-${searchQuery}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredItems.map((item, idx) => (
                <DishCard
                  key={item.id}
                  item={item}
                  index={idx}
                  onSelect={onSelectDish}
                />
              ))}
            </motion.div>
          ) : (
            <div className="mt-12 rounded-2xl border border-white/10 bg-[#181818] px-6 py-12 text-center">
              <p className="font-serif text-2xl text-[#F5EFE6]">
                No dishes match your current filters.
              </p>
              <p className="mt-2 text-sm text-[#A89B87]">
                Try clearing your search term or selecting another course.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-5"
                onClick={clearFilters}
              >
                Reset Menu Filters
              </Button>
            </div>
          )}
        </AnimatePresence>

        {previewLimit && onViewFullMenu && activeCategory === 'All' && (
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg" onClick={onViewFullMenu}>
              Explore Complete {MENU_ITEMS.length}-Course Menu →
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

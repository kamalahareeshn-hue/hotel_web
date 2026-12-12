import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { useMemo, useState } from 'react';
import { GALLERY_ITEMS } from '../../data/gallery';
import type { GalleryCategory } from '../../types/restaurant';
import { Button } from '../ui/Button';
import { LightboxModal } from '../ui/LightboxModal';
import { SectionHeading } from '../ui/SectionHeading';

interface GallerySectionProps {
  previewLimit?: number;
  onViewFullGallery?: () => void;
}

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Culinary',
  'Interiors',
  'Bar & Cellar',
];

export function GallerySection({
  previewLimit,
  onViewFullGallery,
}: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    const filtered =
      activeFilter === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((g) => g.category === activeFilter);
    return previewLimit && activeFilter === 'All'
      ? filtered.slice(0, previewLimit)
      : filtered;
  }, [activeFilter, previewLimit]);

  return (
    <section
      id="gallery"
      className="relative border-t border-white/5 bg-[#121212] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Atmosphere & Gastronomy"
          title="Inside Bella Restaurant"
          description="Click any photograph to open an interactive full-resolution preview of our candlelit dining salon, hearth plates, and cellar bar."
        />

        {/* Gallery Filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {GALLERY_FILTERS.map((cat) => {
            const active = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                  active
                    ? 'border-[#C9A24D] bg-[#C9A24D] text-[#121212]'
                    : 'border-white/15 bg-[#181818] text-[#CFC1AB] hover:border-[#C9A24D]/50 hover:text-[#F5EFE6]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#181818] text-left cursor-pointer"
              aria-label={`Open preview of ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

              <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#121212]/75 text-[#E7C97E] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>

              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A24D]">
                  {item.category}
                </span>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#F5EFE6]">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#CFC1AB]">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {previewLimit && onViewFullGallery && activeFilter === 'All' && (
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg" onClick={onViewFullGallery}>
              View Complete Visual Gallery →
            </Button>
          </div>
        )}
      </div>

      <LightboxModal
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}

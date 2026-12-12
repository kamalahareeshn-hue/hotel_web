import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { MENU_ITEMS } from '../../data/menu';
import { SPECIAL_DISHES } from '../../data/specials';
import type { MenuItem } from '../../types/restaurant';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

interface SpecialDishesSectionProps {
  onInspectDish: (item: MenuItem) => void;
  onExploreFullMenu: () => void;
}

export function SpecialDishesSection({
  onInspectDish,
  onExploreFullMenu,
}: SpecialDishesSectionProps) {
  const handleInspect = (menuItemId: string) => {
    const found = MENU_ITEMS.find((m) => m.id === menuItemId);
    if (found) onInspectDish(found);
  };

  return (
    <section
      id="specials"
      className="relative border-t border-white/5 bg-[#121212] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Chef’s Signature Creations"
            title="Special Dishes of the Season"
            description="Curated plates that define Bella Restaurant’s evening tasting experience—prepared tableside and over our wood-fired hearth."
          />
          <Button variant="outline" size="md" onClick={onExploreFullMenu}>
            Explore Full Menu →
          </Button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SPECIAL_DISHES.map((special, idx) => (
            <motion.article
              key={special.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group grid overflow-hidden rounded-2xl border border-[#C9A24D]/25 bg-gradient-to-br from-[#1B1A17] to-[#151515] transition-all duration-300 hover:border-[#C9A24D]/60 sm:grid-cols-12"
            >
              <div className="relative aspect-[4/3] overflow-hidden sm:col-span-5 sm:aspect-auto">
                <img
                  src={special.image}
                  alt={special.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/70 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#181715]/30" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full border border-[#C9A24D]/50 bg-[#121212]/85 px-2.5 py-1 text-[11px] font-semibold text-[#E7C97E] backdrop-blur-sm">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {special.courseLabel}
                </span>
              </div>

              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#C9A24D]">
                        {special.subtitle}
                      </span>
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-[#F5EFE6]">
                        {special.title}
                      </h3>
                    </div>
                    <span className="shrink-0 font-serif text-2xl font-semibold text-[#E7C97E]">
                      ${special.price}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#CFC1AB]">
                    {special.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="text-xs italic text-[#A89B87]">
                    Tasting profile: {special.tastingNote}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleInspect(special.menuItemId)}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C9A24D] transition hover:text-[#E7C97E] cursor-pointer"
                  >
                    View Ingredients & Pairing →
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

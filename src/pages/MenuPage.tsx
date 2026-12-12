import { CalendarDays } from 'lucide-react';
import { MenuSection } from '../components/sections/MenuSection';
import { SpecialDishesSection } from '../components/sections/SpecialDishesSection';
import { Button } from '../components/ui/Button';
import { PageHeader } from '../components/ui/PageHeader';
import type { MenuItem, PageRoute } from '../types/restaurant';

interface MenuPageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectDish: (item: MenuItem) => void;
  onOpenReserveModal: () => void;
}

export function MenuPage({
  onNavigate,
  onSelectDish,
  onOpenReserveModal,
}: MenuPageProps) {
  return (
    <>
      <PageHeader
        eyebrow="Seasonal Culinary Repertoire"
        title="Our Complete Food & Cellar Menu"
        description="Browse starters, wood-fired main courses, patisserie desserts, and craft beverages. Filter by course, dietary preference, or search by ingredient."
        currentLabel="Menu"
        onNavigate={onNavigate}
      />

      <MenuSection onSelectDish={onSelectDish} showSearchAndDietary />

      <SpecialDishesSection
        onInspectDish={onSelectDish}
        onExploreFullMenu={() => {
          const el = document.getElementById('menu');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <section className="border-t border-white/5 bg-[#151515] py-14 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="font-serif text-3xl font-semibold text-[#F5EFE6]">
            Ready to Experience These Courses?
          </h2>
          <p className="mt-3 text-sm text-[#CFC1AB]">
            Try the interactive reservation demo to select your preferred seating
            and evening window.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button variant="gold" size="lg" onClick={onOpenReserveModal}>
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              Reserve a Table
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

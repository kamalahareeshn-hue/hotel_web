import { CalendarDays } from 'lucide-react';
import { GallerySection } from '../components/sections/GallerySection';
import { Button } from '../components/ui/Button';
import { PageHeader } from '../components/ui/PageHeader';
import type { PageRoute } from '../types/restaurant';

interface GalleryPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenReserveModal: () => void;
}

export function GalleryPage({
  onNavigate,
  onOpenReserveModal,
}: GalleryPageProps) {
  return (
    <>
      <PageHeader
        eyebrow="Visual Atmosphere"
        title="Dining Room, Kitchen & Bar Gallery"
        description="Explore our curated collection of interior architecture, plated courses, and evening cellar pours. Click any photograph for an interactive lightbox view."
        currentLabel="Gallery"
        onNavigate={onNavigate}
      />

      <GallerySection />

      <section className="border-t border-white/5 bg-[#151515] py-14 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="font-serif text-3xl font-semibold text-[#F5EFE6]">
            Host Your Evening at Bella
          </h2>
          <p className="mt-3 text-sm text-[#CFC1AB]">
            Book a candlelit booth, Chef’s Counter seats, or inquire about private
            cellar dining via our demo reservation flow.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button variant="gold" size="lg" onClick={onOpenReserveModal}>
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              Reserve a Table
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => onNavigate('contact')}
            >
              Contact & Location
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

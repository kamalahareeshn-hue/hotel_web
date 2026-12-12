import type { MenuItem, PageRoute } from '../types/restaurant';
import { AboutSection } from '../components/sections/AboutSection';
import { ContactSection } from '../components/sections/ContactSection';
import { GallerySection } from '../components/sections/GallerySection';
import { HeroSection } from '../components/sections/HeroSection';
import { MenuSection } from '../components/sections/MenuSection';
import { ReservationSection } from '../components/sections/ReservationSection';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { SpecialDishesSection } from '../components/sections/SpecialDishesSection';

interface HomePageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onSelectDish: (item: MenuItem) => void;
  onOpenReserveModal: () => void;
}

export function HomePage({
  onNavigate,
  onSelectDish,
  onOpenReserveModal,
}: HomePageProps) {
  return (
    <>
      <HeroSection
        onExploreMenu={() => onNavigate('menu')}
        onReserveTable={onOpenReserveModal}
        onNavigate={onNavigate}
      />
      <AboutSection onNavigate={onNavigate} />
      <SpecialDishesSection
        onInspectDish={onSelectDish}
        onExploreFullMenu={() => onNavigate('menu')}
      />
      <MenuSection
        onSelectDish={onSelectDish}
        previewLimit={6}
        onViewFullMenu={() => onNavigate('menu')}
      />
      <GallerySection
        previewLimit={6}
        onViewFullGallery={() => onNavigate('gallery')}
      />
      <ReservationSection />
      <ReviewsSection />
      <ContactSection />
    </>
  );
}

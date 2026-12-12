import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { DishDetailModal } from './components/ui/DishDetailModal';
import { OrderDrawer } from './components/ui/OrderDrawer';
import { ReservationModal } from './components/ui/ReservationModal';
import { RESTAURANT_CONFIG } from './config/restaurant';
import { OrderProvider } from './context/OrderContext';
import { useRouter } from './hooks/useRouter';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import type { MenuItem, PageRoute } from './types/restaurant';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: `${RESTAURANT_CONFIG.brandName} | Experience the Art of Exceptional Dining — ${RESTAURANT_CONFIG.agencyName} Demo`,
  about: `About Us | ${RESTAURANT_CONFIG.brandName} — ${RESTAURANT_CONFIG.agencyName} Demo`,
  menu: `Menu | ${RESTAURANT_CONFIG.brandName} — ${RESTAURANT_CONFIG.agencyName} Demo`,
  gallery: `Gallery | ${RESTAURANT_CONFIG.brandName} — ${RESTAURANT_CONFIG.agencyName} Demo`,
  contact: `Contact & Reservations | ${RESTAURANT_CONFIG.brandName} — ${RESTAURANT_CONFIG.agencyName} Demo`,
};

export function App() {
  const { route, navigate } = useRouter();
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [reserveModalOpen, setReserveModalOpen] = useState(false);

  useEffect(() => {
    document.title = PAGE_TITLES[route];
  }, [route]);

  return (
    <OrderProvider>
      <div className="flex min-h-screen flex-col bg-[#121212] text-[#F5EFE6]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#C9A24D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#121212]"
        >
          Skip to main content
        </a>

        <Navbar
          currentRoute={route}
          onNavigate={navigate}
          onOpenReserveModal={() => setReserveModalOpen(true)}
        />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={route}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              {route === 'home' && (
                <HomePage
                  onNavigate={navigate}
                  onSelectDish={setSelectedDish}
                  onOpenReserveModal={() => setReserveModalOpen(true)}
                />
              )}
              {route === 'about' && (
                <AboutPage
                  onNavigate={navigate}
                  onOpenReserveModal={() => setReserveModalOpen(true)}
                />
              )}
              {route === 'menu' && (
                <MenuPage
                  onNavigate={navigate}
                  onSelectDish={setSelectedDish}
                  onOpenReserveModal={() => setReserveModalOpen(true)}
                />
              )}
              {route === 'gallery' && (
                <GalleryPage
                  onNavigate={navigate}
                  onOpenReserveModal={() => setReserveModalOpen(true)}
                />
              )}
              {route === 'contact' && <ContactPage onNavigate={navigate} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={navigate}
          onOpenReserveModal={() => setReserveModalOpen(true)}
        />

        <DishDetailModal
          item={selectedDish}
          onClose={() => setSelectedDish(null)}
          onReserveClick={() => setReserveModalOpen(true)}
        />

        <ReservationModal
          open={reserveModalOpen}
          onClose={() => setReserveModalOpen(false)}
        />

        <OrderDrawer />
      </div>
    </OrderProvider>
  );
}

export default App;

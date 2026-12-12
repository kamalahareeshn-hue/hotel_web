import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, Menu, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { RESTAURANT_CONFIG } from '../../config/restaurant';
import { useOrder } from '../../context/orderContextState';
import type { PageRoute } from '../../types/restaurant';
import { Button } from '../ui/Button';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenReserveModal: () => void;
}

const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About', route: 'about' },
  { label: 'Menu', route: 'menu' },
  { label: 'Gallery', route: 'gallery' },
  { label: 'Contact', route: 'contact' },
];

export function Navbar({
  currentRoute,
  onNavigate,
  onOpenReserveModal,
}: NavbarProps) {
  const { totalItems, openDrawer } = useOrder();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || currentRoute !== 'home'
          ? 'border-b border-[#C9A24D]/20 bg-[#121212]/92 backdrop-blur-md shadow-lg'
          : 'bg-gradient-to-b from-black/80 via-black/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group flex items-center gap-3 text-left"
          aria-label="Bella Restaurant Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C9A24D]/60 bg-[#181818] text-[#C9A24D] transition-transform duration-300 group-hover:scale-105">
            <svg
              viewBox="0 0 32 32"
              className="h-5 w-5"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M9 24V8H17C20.5 8 22.8 9.8 22.8 12.6C22.8 14.6 21.5 16 19.6 16.5C22 17 23.5 18.7 23.5 21C23.5 23.9 21 24 17.2 24H9Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12.5 15.6H16.8C18.5 15.6 19.5 14.7 19.5 13.2C19.5 11.7 18.5 10.9 16.8 10.9H12.5V15.6Z"
                fill="currentColor"
                fillOpacity="0.25"
              />
            </svg>
          </span>
          <div>
            <span className="block font-serif text-xl font-semibold tracking-wide text-[#F5EFE6] sm:text-2xl">
              {RESTAURANT_CONFIG.brandName}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.24em] text-[#C9A24D]">
              Crafted by {RESTAURANT_CONFIG.agencyName}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = currentRoute === link.route;
            return (
              <a
                key={link.route}
                href={link.route === 'home' ? '#/' : `#/${link.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-[#E7C97E]'
                    : 'text-[#E7DCCB]/85 hover:text-[#F5EFE6]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#C9A24D]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openDrawer('cart')}
            aria-label={`Open food order bag (${totalItems} items)`}
            className="relative inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/45 bg-[#181818] px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#E7C97E] transition hover:border-[#C9A24D] hover:bg-[#C9A24D]/15 cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Order Food</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C9A24D] px-1.5 text-[11px] font-bold text-[#121212]">
              {totalItems}
            </span>
          </button>

          <Button
            variant="gold"
            size="sm"
            onClick={onOpenReserveModal}
            className="hidden sm:inline-flex"
          >
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            Reserve a Table
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#181818] text-[#F5EFE6] transition hover:border-[#C9A24D] hover:text-[#C9A24D] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 bg-[#141414]/98 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1 px-4 py-5">
              {NAV_LINKS.map((link) => {
                const isActive = currentRoute === link.route;
                return (
                  <a
                    key={link.route}
                    href={link.route === 'home' ? '#/' : `#/${link.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.route);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                      isActive
                        ? 'bg-[#C9A24D]/15 text-[#E7C97E]'
                        : 'text-[#E7DCCB] hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C9A24D]" />
                    )}
                  </a>
                );
              })}

              <div className="grid grid-cols-2 gap-2.5 pt-3">
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => {
                    setMobileOpen(false);
                    openDrawer('cart');
                  }}
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  Order ({totalItems})
                </Button>
                <Button
                  variant="gold"
                  size="md"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenReserveModal();
                  }}
                >
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  Reserve
                </Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

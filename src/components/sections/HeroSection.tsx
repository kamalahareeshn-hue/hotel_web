import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays, MapPin, Sparkles } from 'lucide-react';
import heroBgImg from '../../assets/images/gallery-bar-lounge.jpg';
import heroShowcaseImg from '../../assets/images/main-wagyu.jpg';
import { RESTAURANT_CONFIG } from '../../config/restaurant';
import type { PageRoute } from '../../types/restaurant';
import { Button } from '../ui/Button';

interface HeroSectionProps {
  onExploreMenu: () => void;
  onReserveTable: () => void;
  onNavigate: (route: PageRoute) => void;
}

export function HeroSection({
  onExploreMenu,
  onReserveTable,
  onNavigate,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#121212] pt-24 pb-16 sm:pt-28 lg:pb-20"
    >
      {/* Background atmospheric dining room photography */}
      <div className="absolute inset-0">
        <img
          src={heroBgImg}
          alt="Candlelit dining salon at Bella Restaurant"
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#121212] via-[#121212]/88 to-[#121212]/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-black/50" />
      </div>

      {/* Subtle warm gold radial glow */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#C9A24D]/12 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/40 bg-[#181818]/85 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-[#E7C97E] uppercase backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{RESTAURANT_CONFIG.tagline}</span>
          </div>

          <h1 className="font-serif text-4xl font-semibold leading-[1.08] text-[#F5EFE6] sm:text-5xl lg:text-6xl xl:text-[4.15rem]">
            Experience the Art of{' '}
            <span className="italic text-[#E7C97E]">Exceptional</span> Dining.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#CFC1AB] sm:text-lg">
            Step into an intimate world of wood-fired culinary mastery, handmade
            seasonal pasta, and warm candlelit hospitality. Crafted as a
            signature portfolio showcase by{' '}
            <span className="font-semibold text-[#F5EFE6]">
              {RESTAURANT_CONFIG.agencyName}
            </span>
            .
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button variant="gold" size="lg" onClick={onExploreMenu}>
              <span>Explore Menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button variant="outline" size="lg" onClick={onReserveTable}>
              <CalendarDays className="h-4 w-4 text-[#C9A24D]" aria-hidden="true" />
              <span>Reserve a Table</span>
            </Button>
          </div>

          {/* Quick Trust / Demo Bar */}
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs text-[#A89B87] sm:text-sm">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 transition hover:text-[#E7C97E] cursor-pointer"
            >
              <MapPin className="h-4 w-4 text-[#C9A24D]" aria-hidden="true" />
              <span>142 Mercer St · Demo Culinary District</span>
            </button>
            <span className="hidden h-1 w-1 rounded-full bg-[#C9A24D]/60 sm:inline-block" />
            <span>Dinner Service · Tue – Sun</span>
          </div>
        </motion.div>

        {/* Right Showcase Visual Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-3xl border border-[#C9A24D]/35 bg-[#181818] p-2.5 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.85)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src={heroShowcaseImg}
                  alt="Wood-seared steak, caprese, and fine wine served on a candlelit table"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/80 via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E7C97E]">
                      Seasonal Tasting
                    </span>
                    <p className="font-serif text-xl font-semibold text-[#F5EFE6]">
                      Hearth Cuts & Cellar Pairings
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onExploreMenu}
                    className="shrink-0 rounded-full border border-[#C9A24D]/60 bg-[#121212]/85 px-3.5 py-1.5 text-xs font-medium text-[#E7C97E] backdrop-blur-sm transition hover:bg-[#C9A24D] hover:text-[#121212] cursor-pointer"
                  >
                    View Courses
                  </button>
                </div>
              </div>
            </div>

            {/* Floating accent badge */}
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-[#181818]/90 px-5 py-3.5 text-xs backdrop-blur-md">
              <div>
                <span className="block font-semibold text-[#F5EFE6]">
                  CRESCONIX Showcase Demo
                </span>
                <span className="text-[#A89B87]">
                  Interactive Menu · Lightbox Gallery · Validated Booking
                </span>
              </div>
              <span className="rounded-full bg-[#C9A24D]/20 px-2.5 py-1 font-semibold text-[#E7C97E]">
                Project 01
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

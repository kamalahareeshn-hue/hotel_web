import { CalendarDays, Compass, ShieldCheck, Sparkles } from 'lucide-react';
import { AboutSection } from '../components/sections/AboutSection';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { Button } from '../components/ui/Button';
import { PageHeader } from '../components/ui/PageHeader';
import { ABOUT_CONTENT } from '../data/about';
import type { PageRoute } from '../types/restaurant';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenReserveModal: () => void;
}

export function AboutPage({
  onNavigate,
  onOpenReserveModal,
}: AboutPageProps) {
  return (
    <>
      <PageHeader
        eyebrow="Our Story & Culinary Philosophy"
        title="Crafted Around Fire, Harvest & Quiet Hospitality"
        description="Discover the culinary ethos behind Bella Restaurant—a portfolio demonstration crafted by CRESCONIX to spotlight authentic storytelling for fine-dining brands."
        currentLabel="About Us"
        onNavigate={onNavigate}
      />

      <AboutSection expanded />

      {/* Extended Craftsmanship & Sourcing Showcase */}
      <section className="border-t border-white/5 bg-[#121212] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="overflow-hidden rounded-3xl border border-[#C9A24D]/30 bg-[#181818] lg:col-span-6">
              <img
                src={ABOUT_CONTENT.images.lounge}
                alt={ABOUT_CONTENT.images.loungeAlt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="space-y-6 lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A24D]">
                Ingredients & Sourcing Standards
              </span>
              <h2 className="font-serif text-3xl font-semibold text-[#F5EFE6] sm:text-4xl">
                Every Course Begins With Provenance
              </h2>
              <p className="text-sm leading-relaxed text-[#CFC1AB] sm:text-base">
                From heritage stone-milled flours and line-caught coastal fish to
                foraged autumn chanterelles, our fictional kitchen blueprint
                reflects how modern restaurants build trust through ingredient
                transparency.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#181818] p-4">
                  <Compass className="h-5 w-5 text-[#C9A24D]" aria-hidden="true" />
                  <h3 className="mt-2 font-serif text-lg font-semibold text-[#F5EFE6]">
                    Micro-Seasonal Menus
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A89B87]">
                    Dishes evolve every six weeks alongside local orchards, coastal
                    trawlers, and artisan dairies.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#181818] p-4">
                  <ShieldCheck className="h-5 w-5 text-[#C9A24D]" aria-hidden="true" />
                  <h3 className="mt-2 font-serif text-lg font-semibold text-[#F5EFE6]">
                    Zero-Compromise Prep
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A89B87]">
                    Cold-pressed finishing oils, slow stocks, and house pastry are
                    prepared fresh ahead of each service.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="gold" size="md" onClick={onOpenReserveModal}>
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  Reserve a Table
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => onNavigate('menu')}
                >
                  <Sparkles className="h-4 w-4 text-[#C9A24D]" aria-hidden="true" />
                  Explore Seasonal Menu
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ReviewsSection />
    </>
  );
}

import {
  Camera,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react';
import { getWhatsAppUrl, RESTAURANT_CONFIG } from '../../config/restaurant';
import type { PageRoute } from '../../types/restaurant';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenReserveModal: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onNavigate, onOpenReserveModal }: FooterProps) {

  return (
    <footer className="border-t border-[#C9A24D]/20 bg-[#0D0D0D] text-[#CFC1AB]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Transparent Demo Banner */}
        <div className="mb-12 rounded-2xl border border-[#C9A24D]/30 bg-[#171717] px-5 py-4 text-xs leading-relaxed text-[#E7DCCB] sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <span className="mr-2 inline-block rounded-full bg-[#C9A24D]/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[#E7C97E]">
              Portfolio Demo
            </span>
            <span>{RESTAURANT_CONFIG.demoNotice}</span>
          </div>
          <span className="mt-2 block shrink-0 font-semibold tracking-wider text-[#C9A24D] sm:mt-0">
            PROJECT 01 · {RESTAURANT_CONFIG.agencyName}
          </span>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#F5EFE6]">
                {RESTAURANT_CONFIG.brandName}
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#C9A24D]">
                {RESTAURANT_CONFIG.tagline}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[#A89B87]">
              A curated fine-dining experience demonstration built by{' '}
              <span className="font-semibold text-[#F5EFE6]">
                {RESTAURANT_CONFIG.agencyName}
              </span>{' '}
              to show hospitality brands how elevated design converts guests online.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact Bella Restaurant demo via WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#181818] text-[#E7DCCB] transition hover:border-[#C9A24D] hover:text-[#C9A24D]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="#/gallery"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('gallery');
                }}
                aria-label="Explore Bella Restaurant visual gallery"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#181818] text-[#E7DCCB] transition hover:border-[#C9A24D] hover:text-[#C9A24D]"
              >
                <Camera className="h-4 w-4" />
              </a>
              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                aria-label="Open Bella Restaurant contact and location"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#181818] text-[#E7DCCB] transition hover:border-[#C9A24D] hover:text-[#C9A24D]"
              >
                <Share2 className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-[#F5EFE6]">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  ['Home', 'home'],
                  ['About Us', 'about'],
                  ['Seasonal Menu', 'menu'],
                  ['Photo Gallery', 'gallery'],
                  ['Contact & Location', 'contact'],
                ] as const
              ).map(([label, route]) => (
                <li key={route}>
                  <a
                    href={route === 'home' ? '#/' : `#/${route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(route);
                    }}
                    className="transition-colors hover:text-[#E7C97E]"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenReserveModal}
                  className="text-left font-medium text-[#C9A24D] transition-colors hover:text-[#E7C97E] cursor-pointer"
                >
                  Reserve a Table →
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-[#F5EFE6]">
              Contact (Demo)
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]" aria-hidden="true" />
                <span>
                  {RESTAURANT_CONFIG.contact.addressLine1}
                  <br />
                  <span className="text-xs text-[#A89B87]">
                    {RESTAURANT_CONFIG.contact.addressLine2}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C9A24D]" aria-hidden="true" />
                <a
                  href={RESTAURANT_CONFIG.contact.phoneHref}
                  className="hover:text-[#E7C97E]"
                >
                  {RESTAURANT_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C9A24D]" aria-hidden="true" />
                <span className="break-all text-xs sm:text-sm">
                  {RESTAURANT_CONFIG.contact.email}
                </span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-[#F5EFE6]">
              Opening Hours
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {RESTAURANT_CONFIG.hours.map((row) => (
                <li key={row.days} className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]" aria-hidden="true" />
                  <div>
                    <span className="block font-medium text-[#F5EFE6]">{row.days}</span>
                    <span className="text-xs text-[#A89B87]">{row.hours}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-[#8D8170] sm:flex-row">
          <p>
            © {CURRENT_YEAR} {RESTAURANT_CONFIG.brandName}. Fictional Portfolio Demo created by{' '}
            <span className="font-semibold text-[#C9A24D]">
              {RESTAURANT_CONFIG.agencyName}
            </span>
            .
          </p>
          <p>All menu prices & reviews shown are fictional samples.</p>
        </div>
      </div>
    </footer>
  );
}

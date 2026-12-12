import { motion } from 'framer-motion';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { getWhatsAppUrl, RESTAURANT_CONFIG } from '../../config/restaurant';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative border-t border-white/5 bg-[#151515] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visit & Connect"
          title="Location, Hours & Direct Enquiries"
          description="Placeholder contact details and configurable Google Maps coordinates ready to be customized for any restaurant client."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#1A1A1A] p-6 sm:p-8 lg:col-span-5"
          >
            <div className="space-y-6">
              <div>
                <span className="inline-block rounded-full border border-[#C9A24D]/40 bg-[#C9A24D]/10 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[#E7C97E]">
                  Configurable Client Details
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F5EFE6]">
                  {RESTAURANT_CONFIG.brandName}
                </h3>
              </div>

              <div className="space-y-4 text-sm text-[#CFC1AB]">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A24D]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#F5EFE6]">Address</p>
                    <p>{RESTAURANT_CONFIG.contact.addressLine1}</p>
                    <p className="text-xs text-[#A89B87]">
                      {RESTAURANT_CONFIG.contact.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A24D]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#F5EFE6]">Telephone</p>
                    <a
                      href={RESTAURANT_CONFIG.contact.phoneHref}
                      className="transition hover:text-[#E7C97E]"
                    >
                      {RESTAURANT_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A24D]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#F5EFE6]">Email</p>
                    <a
                      href={`mailto:${RESTAURANT_CONFIG.contact.email}`}
                      className="break-all transition hover:text-[#E7C97E]"
                    >
                      {RESTAURANT_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A24D]"
                    aria-hidden="true"
                  />
                  <div className="w-full">
                    <p className="font-semibold text-[#F5EFE6]">Opening Hours</p>
                    <ul className="mt-1.5 space-y-1.5 text-xs">
                      {RESTAURANT_CONFIG.hours.map((row) => (
                        <li
                          key={row.days}
                          className="flex items-center justify-between gap-2 border-b border-white/5 pb-1 last:border-b-0"
                        >
                          <span className="text-[#E7DCCB]">{row.days}</span>
                          <span className="text-[#A89B87]">{row.hours}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="gold" size="md" className="w-full">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </Button>
              </a>
              <a
                href={RESTAURANT_CONFIG.location.externalMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="md">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Directions
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Google Maps Configurable Integration */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col overflow-hidden rounded-3xl border border-[#C9A24D]/30 bg-[#1A1A1A] lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-xs">
              <div className="flex items-center gap-2 text-[#E7DCCB]">
                <MapPin className="h-4 w-4 text-[#C9A24D]" aria-hidden="true" />
                <span className="font-medium">
                  {RESTAURANT_CONFIG.location.placeLabel}
                </span>
              </div>
              <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#A89B87]">
                Configurable Map Pin
              </span>
            </div>

            <div className="relative min-h-[340px] flex-1 bg-[#121212]">
              <iframe
                title="Bella Restaurant configurable location map"
                src={RESTAURANT_CONFIG.location.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0 grayscale-[35%] contrast-[1.05]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

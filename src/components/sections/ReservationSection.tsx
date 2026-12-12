import { motion } from 'framer-motion';
import { Clock, ShieldCheck, UtensilsCrossed, Wine } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../../config/restaurant';
import { SectionHeading } from '../ui/SectionHeading';
import { ReservationForm } from './ReservationForm';

export function ReservationSection() {
  return (
    <section
      id="reservation"
      className="relative border-t border-white/5 bg-[#151515] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Hospitality Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <SectionHeading
              align="left"
              eyebrow="Online Table Enquiry"
              title="Reserve an Unforgettable Evening"
              description="Demonstrating a friction-free booking flow engineered for fine-dining restaurants: instant client-side validation, seating preferences, and transparent demo confirmation feedback."
            />

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#1B1B1B] p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A24D]" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#F5EFE6]">
                    Evening Seating Windows
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A89B87]">
                    Dinner reservations run from 5:30 PM to 9:30 PM Tuesday through
                    Sunday. Sunday brunch service opens at 12:00 PM.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#1B1B1B] p-4">
                <UtensilsCrossed className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A24D]" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#F5EFE6]">
                    Chef’s Counter & Private Cellar
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A89B87]">
                    Choose between the candlelit Main Dining Room, intimate booths,
                    the open-pass Chef’s Counter, or our private Cellar Lounge.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#C9A24D]/30 bg-[#191815] p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A24D]" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#F5EFE6]">
                    Honest Demo Booking Mode
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#CFC1AB]">
                    Because this is a {RESTAURANT_CONFIG.agencyName} portfolio
                    showcase, form submissions generate a local demo confirmation
                    receipt instead of contacting a live reservation server.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 text-xs text-[#A89B87]">
                <Wine className="h-4 w-4 text-[#C9A24D]" aria-hidden="true" />
                <span>Sommelier pairings available upon request in dietary notes.</span>
              </div>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-3xl border border-[#C9A24D]/30 bg-[#191919] p-6 shadow-2xl sm:p-8 lg:col-span-7"
          >
            <ReservationForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

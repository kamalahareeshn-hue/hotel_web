import { ContactSection } from '../components/sections/ContactSection';
import { ReservationSection } from '../components/sections/ReservationSection';
import { PageHeader } from '../components/ui/PageHeader';
import type { PageRoute } from '../types/restaurant';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <>
      <PageHeader
        eyebrow="Reservations & Enquiries"
        title="Reserve a Table or Connect With Us"
        description="Submit a validated table enquiry in Demo Submission Mode, launch a WhatsApp enquiry, or explore our configurable location map and opening hours."
        currentLabel="Contact & Reserve"
        onNavigate={onNavigate}
      />

      <ReservationSection />
      <ContactSection />
    </>
  );
}

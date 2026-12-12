export interface OpeningHoursRow {
  days: string;
  hours: string;
  note?: string;
}

export const RESTAURANT_CONFIG = {
  brandName: 'Bella Restaurant',
  tagline: 'Contemporary Coastal Italian & Hearth Dining',
  agencyName: 'CRESCONIX',
  demoNotice:
    'Fictional portfolio demonstration website created by CRESCONIX. Sample prices, fictional reviews, placeholder contact details, and demo reservation confirmations are shown for illustration.',
  contact: {
    addressLine1: '142 Mercer Street, Suite 1B',
    addressLine2: 'Demo Culinary District, NY 10012 (Placeholder Address)',
    phoneDisplay: '+1 (555) 019-2834 (Demo Placeholder)',
    phoneHref: 'tel:+15550192834',
    email: 'reservations@bella-demo.cresconix.example',
    whatsappNumber: '15550192834',
    whatsappPrefill:
      'Hello Bella Restaurant (CRESCONIX Demo), I would like to inquire about table availability or private dining.',
  },
  location: {
    // Configurable Google Maps coordinates & query (overridable via VITE_GOOGLE_MAPS_QUERY or VITE_GOOGLE_MAPS_EMBED_URL)
    placeLabel: 'Bella Restaurant Demo Location — SoHo, New York',
    mapQuery:
      import.meta.env.VITE_GOOGLE_MAPS_QUERY ||
      '40.72427,-74.00018 (Bella Restaurant Demo Location)',
    embedUrl:
      import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL ||
      'https://maps.google.com/maps?q=40.72427,-74.00018&z=15&output=embed',
    externalMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=40.72427,-74.00018',
  },
  hours: [
    { days: 'Tuesday – Thursday', hours: '5:30 PM – 10:30 PM', note: 'Dinner Service' },
    { days: 'Friday – Saturday', hours: '5:00 PM – 11:30 PM', note: 'Tasting & A La Carte' },
    { days: 'Sunday', hours: '12:00 PM – 9:30 PM', note: 'Sunday Supper & Brunch' },
    { days: 'Monday', hours: 'Closed', note: 'Private Events by Enquiry' },
  ] satisfies OpeningHoursRow[],
  reservation: {
    modeLabel: 'Demo Submission Mode Active',
    minGuests: 1,
    maxGuests: 16,
    timeSlots: [
      '17:30',
      '18:00',
      '18:30',
      '19:00',
      '19:30',
      '20:00',
      '20:30',
      '21:00',
      '21:30',
    ],
    seatingOptions: [
      'Main Dining Room',
      'Candlelit Booth',
      "Chef's Counter",
      'Cellar Lounge',
    ],
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? RESTAURANT_CONFIG.contact.whatsappPrefill
  );
  return `https://wa.me/${RESTAURANT_CONFIG.contact.whatsappNumber}?text=${message}`;
}

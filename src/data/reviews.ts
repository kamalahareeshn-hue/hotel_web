import type { SampleReview } from '../types/restaurant';

/**
 * Clearly labeled fictional sample reviews used strictly to demonstrate
 * how a restaurant client's guest feedback section is presented in this
 * CRESCONIX portfolio showcase.
 */
export const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: 'sample-review-1',
    authorLabel: 'Sample Guest Profile A.',
    visitContext: 'Fictional Tasting Menu Example',
    rating: 5,
    quote:
      'Placeholder testimonial demonstrating how guests highlight the candlelit charcoal ambiance, attentive pacing, and seasonal white truffle pasta.',
    sampleBadge: 'Fictional Sample Review',
  },
  {
    id: 'sample-review-2',
    authorLabel: 'Sample Guest Profile B.',
    visitContext: 'Fictional Anniversary Dinner Example',
    rating: 5,
    quote:
      'Placeholder review illustrating guest feedback on sommelier wine pairings, wood-fired tenderloin presentation, and warm hospitality.',
    sampleBadge: 'Fictional Sample Review',
  },
  {
    id: 'sample-review-3',
    authorLabel: 'Sample Guest Profile C.',
    visitContext: 'Fictional Weekend Lounge Example',
    rating: 5,
    quote:
      'Placeholder copy showing how smoked cellar cocktails, dessert artistry, and seamless online table booking elevate a restaurant brand.',
    sampleBadge: 'Fictional Sample Review',
  },
];

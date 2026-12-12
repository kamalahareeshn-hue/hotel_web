import aboutKitchenImg from '../assets/images/about-kitchen.jpg';
import interiorTableImg from '../assets/images/gallery-table.jpg';
import interiorLoungeImg from '../assets/images/gallery-bar-lounge.jpg';

export const ABOUT_CONTENT = {
  eyebrow: 'Our Heritage & Craft',
  headline: 'Where Timeless Hearth Technique Meets Modern Elegance',
  intro:
    'Bella Restaurant is envisioned as an intimate culinary sanctuary where Coastal Italian warmth meets contemporary open-hearth precision.',
  storyParagraphs: [
    'Born from a devotion to unhurried dining, Bella Restaurant celebrates the quiet drama of seasonal ingredients, hand-rolled pasta, and wood-fired craftsmanship. Every evening unfolds like a curated chapter—beginning with warm sourdough and cold-pressed olive oil under soft golden candlelight.',
    'Rather than overwhelming menus, our kitchen composes a focused seasonal repertoire shaped by morning harvests, small-boat coastal catches, and heritage pastures. Each plate balances restraint with unmistakable depth of flavor.',
  ],
  philosophyPillars: [
    {
      title: 'Seasonal Market Sourcing',
      description:
        'Heirloom produce, wild-foraged mushrooms, and day-boat seafood selected at peak ripeness from trusted regional growers.',
    },
    {
      title: 'Handcrafted Daily',
      description:
        'From forty-yolk tajarin pasta and cultured herb butters to 18-hour bone reductions, every component is made in-house from scratch.',
    },
    {
      title: 'Warm Hospitality',
      description:
        'Attentive, unhurried service paired with a curated cellar of Old-World vintages and botanical zero-proof infusions.',
    },
  ],
  metrics: [
    { value: '100%', label: 'In-House Fresh Pasta' },
    { value: '18hr', label: 'Slow-Simmered Reductions' },
    { value: '140+', label: 'Curated Cellar Labels' },
    { value: '48', label: 'Intimate Dining Seats' },
  ],
  images: {
    kitchen: aboutKitchenImg,
    kitchenAlt: 'Fresh culinary herbs finely prepared on a wooden board in the Bella kitchen',
    table: interiorTableImg,
    tableAlt: 'Gold charger plates and crystal wine glasses set for evening service',
    lounge: interiorLoungeImg,
    loungeAlt: 'Warmly lit dark charcoal dining salon prepared for dinner guests',
  },
};

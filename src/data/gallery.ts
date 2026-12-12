import interiorMainImg from '../assets/images/gallery-bar-lounge.jpg';
import interiorWarmImg from '../assets/images/gallery-warm-room.jpg';
import interiorTableImg from '../assets/images/gallery-table.jpg';
import steakTableImg from '../assets/images/main-wagyu.jpg';
import pastaImg from '../assets/images/main-pasta.jpg';
import salmonImg from '../assets/images/main-salmon.jpg';
import cocktailImg from '../assets/images/drink-cocktail.jpg';
import wineImg from '../assets/images/drink-wine.jpg';
import pastryImg from '../assets/images/dessert-pastry.jpg';
import type { GalleryItem } from '../types/restaurant';

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-dining-room',
    title: 'The Charcoal Salon',
    caption: 'Intimate candlelit tables framed by warm brass sconces and velvet drapery.',
    category: 'Interiors',
    image: interiorMainImg,
    imageAlt: 'Moody candlelit restaurant dining room with linen tables and warm lamps',
    aspect: 'wide',
  },
  {
    id: 'gal-gold-setting',
    title: 'Chef’s Table Setting',
    caption: 'Brushed gold chargers, hand-blown crystal stems, and crisp European linen.',
    category: 'Interiors',
    image: interiorTableImg,
    imageAlt: 'Fine dining place setting with gold charger plate and crystal wine glasses',
    aspect: 'square',
  },
  {
    id: 'gal-tajarin',
    title: 'Tableside Truffle Service',
    caption: 'Forty-yolk hand-cut tajarin finished with shaved seasonal truffle.',
    category: 'Culinary',
    image: pastaImg,
    imageAlt: 'Artisan tajarin pasta with truffle shaver and white wine',
    aspect: 'tall',
  },
  {
    id: 'gal-timber-room',
    title: 'Private Dining Conservatory',
    caption: 'Sculptural timber ceiling and deep banquette seating for evening gatherings.',
    category: 'Interiors',
    image: interiorWarmImg,
    imageAlt: 'Warm wood-paneled upscale restaurant dining room with upholstered booths',
    aspect: 'tall',
  },
  {
    id: 'gal-salmon-plate',
    title: 'Coastal Brodetto Plating',
    caption: 'Wild-caught salmon, steamed Manila clams, and velvet parsnip puree.',
    category: 'Culinary',
    image: salmonImg,
    imageAlt: 'Seared salmon and clams plated with fresh herbs and wine glass',
    aspect: 'wide',
  },
  {
    id: 'gal-smoked-cocktail',
    title: 'Cellar Mixology Craft',
    caption: 'Smoked rosemary and charred citrus infusions poured at our marble bar.',
    category: 'Bar & Cellar',
    image: cocktailImg,
    imageAlt: 'Smoked rosemary amber craft cocktail on a wooden serving tray',
    aspect: 'square',
  },
  {
    id: 'gal-evening-feast',
    title: 'Shared Hearth & Wine',
    caption: 'Wood-grilled cuts paired with heirloom caprese and reserve vintages.',
    category: 'Culinary',
    image: steakTableImg,
    imageAlt: 'Grilled steak served alongside caprese salad and red and white wine',
    aspect: 'wide',
  },
  {
    id: 'gal-wine-toast',
    title: 'Sommelier Reserve Cellar',
    caption: 'Curated Old-World vintages selected for celebratory evenings.',
    category: 'Bar & Cellar',
    image: wineImg,
    imageAlt: 'Glasses of ruby red wine raised in an evening celebration toast',
    aspect: 'square',
  },
  {
    id: 'gal-patisserie',
    title: 'Evening Patisserie Showcase',
    caption: 'Hand-glazed hazelnut entremets and espresso macarons crafted daily.',
    category: 'Culinary',
    image: pastryImg,
    imageAlt: 'Artisanal chocolate and vanilla mousse domes topped with macarons',
    aspect: 'square',
  },
];

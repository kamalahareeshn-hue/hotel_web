import mainWagyuImg from '../assets/images/main-steak-2.jpg';
import mainPastaImg from '../assets/images/main-pasta.jpg';
import starterScallopsImg from '../assets/images/starter-scallops.jpg';
import drinkCocktailImg from '../assets/images/drink-cocktail.jpg';
import type { SpecialDish } from '../types/restaurant';

export const SPECIAL_DISHES: SpecialDish[] = [
  {
    id: 'special-tenderloin',
    title: 'Charred Beef Tenderloin & Porcini Jus',
    subtitle: 'Wood-Fired Hearth Signature',
    price: 54,
    courseLabel: 'Chef’s Main',
    description:
      'Center-cut prime tenderloin finished tableside with a glossy 18-hour porcini reduction, roasted chanterelles, and garden thyme.',
    tastingNote: 'Deep umami sear, velvety marrow richness, bright herbal finish',
    image: mainWagyuImg,
    imageAlt: 'Beef tenderloin plated with mushroom jus, thyme, and green beans',
    menuItemId: 'main-filet',
  },
  {
    id: 'special-tajarin',
    title: 'Hand-Cut White Truffle Tajarin',
    subtitle: '40-Yolk Piedmontese Pasta',
    price: 44,
    courseLabel: 'Artisan Pasta',
    description:
      'Silky hand-rolled egg ribbons emulsified with cultured Alpine butter and tableside-shaved aromatic truffle.',
    tastingNote: 'Delicate golden pasta, nutty aged butter, earthy truffle aroma',
    image: mainPastaImg,
    imageAlt: 'Hand-rolled tajarin pasta in golden butter sauce beside a truffle shaver',
    menuItemId: 'main-tajarin',
  },
  {
    id: 'special-scallops',
    title: 'Pan-Seared Hokkaido Scallops',
    subtitle: 'Saffron Cauliflower Veloute',
    price: 26,
    courseLabel: 'Coastal Starter',
    description:
      'Sweet hand-harvested scallops caramelized to a golden crust over warm saffron veloute and brown-butter thyme.',
    tastingNote: 'Crisp caramelized crust, tender center, aromatic saffron silk',
    image: starterScallopsImg,
    imageAlt: 'Golden pan-seared scallop plated with saffron veloute',
    menuItemId: 'starter-scallops',
  },
  {
    id: 'special-cocktail',
    title: 'Smoked Rosemary Amber Old Fashioned',
    subtitle: 'Cellar Bar Pairing',
    price: 18,
    courseLabel: 'Signature Pour',
    description:
      'Barrel-aged spirit smoked gently under rosemary sprigs and served over crystal-clear hand-cut ice.',
    tastingNote: 'Toasted oak, caramelized orange peel, lingering garden rosemary',
    image: drinkCocktailImg,
    imageAlt: 'Amber craft cocktail garnished with rosemary and dried citrus on dark wood',
    menuItemId: 'drink-rosemary-smoked',
  },
];

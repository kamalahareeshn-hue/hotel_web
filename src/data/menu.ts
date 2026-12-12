import catalogData from '../../shared/menuCatalog.json';
import starterBurrataImg from '../assets/images/starter-burrata.jpg';
import starterScallopsImg from '../assets/images/starter-scallops.jpg';
import starterCalamariImg from '../assets/images/starter-calamari.jpg';
import starterTartImg from '../assets/images/starter-bruschetta.jpg';
import mainWagyuImg from '../assets/images/main-steak-2.jpg';
import mainLambImg from '../assets/images/main-lamb.jpg';
import mainLobsterImg from '../assets/images/main-lobster.jpg';
import mainRisottoImg from '../assets/images/main-risotto.jpg';
import mainSalmonImg from '../assets/images/main-salmon.jpg';
import mainSeabassImg from '../assets/images/main-seabass.jpg';
import mainPastaImg from '../assets/images/main-pasta.jpg';
import dessertTiramisuImg from '../assets/images/dessert-tiramisu-2.jpg';
import dessertCremeImg from '../assets/images/dessert-creme.jpg';
import dessertChocolateImg from '../assets/images/dessert-chocolate.jpg';
import dessertPastryImg from '../assets/images/dessert-pastry.jpg';
import drinkCocktailImg from '../assets/images/drink-cocktail.jpg';
import drinkNegroniImg from '../assets/images/drink-negroni.jpg';
import drinkTrioImg from '../assets/images/dessert-panna.jpg';
import drinkEspressoImg from '../assets/images/drink-espresso.jpg';
import drinkWineImg from '../assets/images/drink-wine.jpg';
import type { DietaryTag, MenuCategory, MenuItem } from '../types/restaurant';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Main Course',
  'Desserts',
  'Beverages',
];

const IMAGE_MAP: Record<string, string> = {
  'starter-burrata': starterBurrataImg,
  'starter-scallops': starterScallopsImg,
  'starter-calamari': starterCalamariImg,
  'starter-tart': starterTartImg,
  'main-filet': mainWagyuImg,
  'main-lamb': mainLambImg,
  'main-lobster': mainLobsterImg,
  'main-risotto': mainRisottoImg,
  'main-tajarin': mainPastaImg,
  'main-salmon': mainSalmonImg,
  'main-seabass': mainSeabassImg,
  'dessert-tiramisu': dessertTiramisuImg,
  'dessert-creme': dessertCremeImg,
  'dessert-chocolate': dessertChocolateImg,
  'dessert-patisserie': dessertPastryImg,
  'drink-rosemary-smoked': drinkCocktailImg,
  'drink-negroni': drinkNegroniImg,
  'drink-espresso-martini': drinkEspressoImg,
  'drink-botanical-flight': drinkTrioImg,
  'drink-reserve-red': drinkWineImg,
};

export const MENU_ITEMS: MenuItem[] = catalogData.map((raw) => ({
  id: raw.id,
  name: raw.name,
  category: raw.category as MenuCategory,
  price: raw.price,
  description: raw.description,
  ingredients: raw.ingredients,
  image: IMAGE_MAP[raw.imageKey] ?? starterBurrataImg,
  imageAlt: raw.imageAlt,
  tags: raw.tags as DietaryTag[],
  featured: raw.featured,
  pairing: raw.pairing,
}));

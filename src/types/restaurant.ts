export type PageRoute = 'home' | 'about' | 'menu' | 'gallery' | 'contact';

export type MenuCategory = 'Starters' | 'Main Course' | 'Desserts' | 'Beverages';

export type DietaryTag = 'Chef Signature' | 'Vegetarian' | 'Gluten-Free' | 'Seafood';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  ingredients: string;
  image: string;
  imageAlt: string;
  tags?: DietaryTag[];
  featured?: boolean;
  pairing?: string;
}

export interface SpecialDish {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  description: string;
  tastingNote: string;
  courseLabel: string;
  image: string;
  imageAlt: string;
  menuItemId: string;
}

export type GalleryCategory = 'All' | 'Culinary' | 'Interiors' | 'Bar & Cellar';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  imageAlt: string;
  aspect?: 'tall' | 'wide' | 'square';
}

export interface SampleReview {
  id: string;
  authorLabel: string;
  visitContext: string;
  rating: number;
  quote: string;
  sampleBadge: string;
}

export interface ReservationFormValues {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seating: string;
  notes: string;
}

export interface ReservationReceipt {
  referenceId: string;
  status?: 'Confirmed' | 'Cancelled';
  createdAt?: string;
  submittedAt: string;
  values: ReservationFormValues;
  source?: 'backend' | 'offline-demo';
}

export type FoodOrderType = 'Pickup' | 'Dine-In Pre-Order' | 'Local Delivery';

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface FoodOrderPayload {
  customerName: string;
  email: string;
  phone: string;
  orderType: FoodOrderType;
  scheduledDate: string;
  scheduledTime: string;
  deliveryAddress: string;
  notes: string;
  items: { menuItemId: string; quantity: number }[];
}

export interface FoodOrderRecord {
  referenceId: string;
  status: 'Confirmed' | 'Cancelled';
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  orderType: FoodOrderType;
  scheduledDate: string;
  scheduledTime: string;
  deliveryAddress: string;
  notes: string;
  items: {
    menuItemId: string;
    name: string;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
  }[];
  pricing: {
    subtotal: number;
    tax: number;
    deliveryFee: number;
    total: number;
  };
}

export interface ReservationRecord {
  referenceId: string;
  status: 'Confirmed' | 'Cancelled';
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seating: string;
  notes: string;
}

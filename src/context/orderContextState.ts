import { createContext, useContext } from 'react';
import type {
  CartItem,
  FoodOrderRecord,
  MenuItem,
  ReservationRecord,
} from '../types/restaurant';

export interface OrderContextValue {
  cart: CartItem[];
  totalItems: number;
  subtotal: number;
  drawerOpen: boolean;
  activeDrawerTab: 'cart' | 'bookings';
  backendOnline: boolean;
  orders: FoodOrderRecord[];
  reservations: ReservationRecord[];
  openDrawer: (tab?: 'cart' | 'bookings') => void;
  closeDrawer: () => void;
  setActiveDrawerTab: (tab: 'cart' | 'bookings') => void;
  addToCart: (item: MenuItem, quantity?: number) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  refreshBookings: () => Promise<void>;
  handleCancelOrder: (referenceId: string) => Promise<void>;
  handleCancelReservation: (referenceId: string) => Promise<void>;
}

export const OrderContext = createContext<OrderContextValue | null>(null);

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error('useOrder must be used inside OrderProvider');
  }
  return ctx;
}

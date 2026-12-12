import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  cancelFoodOrder,
  cancelTableReservation,
  checkBackendHealth,
  fetchFoodOrders,
  fetchTableReservations,
  getSavedReferences,
} from '../services/bookingApi';
import type {
  CartItem,
  FoodOrderRecord,
  MenuItem,
  ReservationRecord,
} from '../types/restaurant';
import { OrderContext, type OrderContextValue } from './orderContextState';

export function OrderProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeDrawerTab, setActiveDrawerTab] = useState<'cart' | 'bookings'>(
    'cart'
  );
  const [backendOnline, setBackendOnline] = useState(false);
  const [orders, setOrders] = useState<FoodOrderRecord[]>([]);
  const [reservations, setReservations] = useState<ReservationRecord[]>([]);

  const refreshBookings = useCallback(async () => {
    const health = await checkBackendHealth();
    const online = Boolean(health?.ok);
    setBackendOnline(online);
    if (!online) return;
    try {
      const saved = getSavedReferences();
      const [ordList, resList] = await Promise.all([
        fetchFoodOrders(saved.orders),
        fetchTableReservations(saved.reservations),
      ]);
      setOrders(ordList);
      setReservations(resList);
    } catch {
      // Keep existing state if a single poll fails
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      const health = await checkBackendHealth();
      if (!active) return;
      const online = Boolean(health?.ok);
      setBackendOnline(online);
      if (!online) return;
      try {
        const saved = getSavedReferences();
        const [ordList, resList] = await Promise.all([
          fetchFoodOrders(saved.orders),
          fetchTableReservations(saved.reservations),
        ]);
        if (!active) return;
        setOrders(ordList);
        setReservations(resList);
      } catch {
        // Keep initial empty state
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const openDrawer = useCallback(
    (tab: 'cart' | 'bookings' = 'cart') => {
      setActiveDrawerTab(tab);
      setDrawerOpen(true);
      if (tab === 'bookings') {
        void refreshBookings();
      }
    },
    [refreshBookings]
  );

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const addToCart = useCallback((item: MenuItem, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.item.id === item.id
            ? { ...c, quantity: Math.min(c.quantity + quantity, 25) }
            : c
        );
      }
      return [...prev, { item, quantity }];
    });
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((c) => c.item.id !== itemId));
      return;
    }
    setCart((prev) =>
      prev.map((c) =>
        c.item.id === itemId ? { ...c, quantity: Math.min(quantity, 25) } : c
      )
    );
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setCart((prev) => prev.filter((c) => c.item.id !== itemId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const handleCancelOrder = useCallback(async (referenceId: string) => {
    const updated = await cancelFoodOrder(referenceId);
    setOrders((prev) =>
      prev.map((o) => (o.referenceId === referenceId ? updated : o))
    );
  }, []);

  const handleCancelReservation = useCallback(async (referenceId: string) => {
    const updated = await cancelTableReservation(referenceId);
    setReservations((prev) =>
      prev.map((r) => (r.referenceId === referenceId ? updated : r))
    );
  }, []);

  const totalItems = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () =>
      Number(
        cart
          .reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0)
          .toFixed(2)
      ),
    [cart]
  );

  const value: OrderContextValue = {
    cart,
    totalItems,
    subtotal,
    drawerOpen,
    activeDrawerTab,
    backendOnline,
    orders,
    reservations,
    openDrawer,
    closeDrawer,
    setActiveDrawerTab,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    refreshBookings,
    handleCancelOrder,
    handleCancelReservation,
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

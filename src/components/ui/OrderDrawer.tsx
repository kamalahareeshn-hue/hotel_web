import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  History,
  Minus,
  Plus,
  RefreshCw,
  ShoppingBag,
  Trash2,
  Utensils,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { RESTAURANT_CONFIG } from '../../config/restaurant';
import { useOrder } from '../../context/orderContextState';
import { ApiValidationError, createFoodOrder } from '../../services/bookingApi';
import type { FoodOrderRecord, FoodOrderType } from '../../types/restaurant';
import { Button } from './Button';

const TAX_RATE = 0.08875;
const DELIVERY_FEE = 6;

const ORDER_TYPES: FoodOrderType[] = [
  'Pickup',
  'Dine-In Pre-Order',
  'Local Delivery',
];

function getTodayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

export function OrderDrawer() {
  const {
    cart,
    totalItems,
    subtotal,
    drawerOpen,
    activeDrawerTab,
    backendOnline,
    orders,
    reservations,
    closeDrawer,
    setActiveDrawerTab,
    updateQuantity,
    removeFromCart,
    clearCart,
    refreshBookings,
    handleCancelOrder,
    handleCancelReservation,
  } = useOrder();

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [orderType, setOrderType] = useState<FoodOrderType>('Pickup');
  const [scheduledDate, setScheduledDate] = useState(getTodayIso());
  const [scheduledTime, setScheduledTime] = useState('19:00');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<FoodOrderRecord | null>(
    null
  );

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, closeDrawer]);

  const tax = Number((subtotal * TAX_RATE).toFixed(2));
  const deliveryFee =
    orderType === 'Local Delivery' && cart.length > 0 ? DELIVERY_FEE : 0;
  const total = Number((subtotal + tax + deliveryFee).toFixed(2));

  const validateClient = () => {
    const next: Record<string, string> = {};
    if (cart.length === 0) next.items = 'Add at least one dish before booking.';
    if (customerName.trim().length < 2)
      next.customerName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = 'Valid email is required.';
    if (phone.replace(/\D/g, '').length < 7)
      next.phone = 'Valid phone number is required.';
    if (!scheduledDate || scheduledDate < getTodayIso())
      next.scheduledDate = 'Choose today or a future date.';
    if (orderType === 'Local Delivery' && deliveryAddress.trim().length < 6)
      next.deliveryAddress = 'Enter a street address for local delivery.';
    return next;
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      const created = await createFoodOrder({
        customerName: customerName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        orderType,
        scheduledDate,
        scheduledTime,
        deliveryAddress: deliveryAddress.trim(),
        notes: notes.trim(),
        items: cart.map((c) => ({
          menuItemId: c.item.id,
          quantity: c.quantity,
        })),
      });
      setConfirmedOrder(created);
      clearCart();
      setErrors({});
      await refreshBookings();
    } catch (err) {
      if (err instanceof ApiValidationError) {
        if (Object.keys(err.fieldErrors).length > 0) {
          setErrors(err.fieldErrors);
        }
        setSubmitError(err.message);
      } else {
        setSubmitError(
          'Unable to complete your food booking right now. Please try again or call the restaurant directly.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border bg-[#121212] px-3.5 py-2.5 text-sm text-[#F5EFE6] placeholder-[#7C7264] focus:border-[#C9A24D] focus:outline-none';

  return (
    <AnimatePresence>
      {drawerOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          onClick={closeDrawer}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Online Food Booking and Reservations"
            className="flex h-full w-full max-w-lg flex-col border-l border-[#C9A24D]/30 bg-[#151515] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-serif text-2xl font-semibold text-[#F5EFE6]">
                    Online Food Booking
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                      backendOnline
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35'
                        : 'bg-amber-500/15 text-amber-300 border border-amber-500/35'
                    }`}
                  >
                    {backendOnline ? 'API Live' : 'API Offline'}
                  </span>
                </div>
                <p className="text-xs text-[#A89B87]">
                  Pickup, Dine-In Pre-Order, or Local Delivery
                </p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close food booking drawer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#121212] text-[#F5EFE6] hover:border-[#C9A24D] hover:text-[#C9A24D] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-2 gap-2 border-b border-white/10 bg-[#121212] p-3">
              <button
                type="button"
                onClick={() => setActiveDrawerTab('cart')}
                className={`flex items-center justify-center gap-2 rounded-xl py-2 text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                  activeDrawerTab === 'cart'
                    ? 'bg-[#C9A24D] text-[#121212]'
                    : 'text-[#CFC1AB] hover:bg-white/5'
                }`}
              >
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                Food Cart ({totalItems})
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveDrawerTab('bookings');
                  void refreshBookings();
                }}
                className={`flex items-center justify-center gap-2 rounded-xl py-2 text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                  activeDrawerTab === 'bookings'
                    ? 'bg-[#C9A24D] text-[#121212]'
                    : 'text-[#CFC1AB] hover:bg-white/5'
                }`}
              >
                <History className="h-3.5 w-3.5" aria-hidden="true" />
                Saved Bookings ({orders.length + reservations.length})
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {activeDrawerTab === 'cart' ? (
                confirmedOrder ? (
                  <div className="space-y-5 rounded-2xl border border-[#C9A24D]/45 bg-[#1A1814] p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#E7C97E]" />
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#C9A24D]">
                          Order Saved to Backend
                        </span>
                        <h3 className="mt-1 font-serif text-2xl font-semibold text-[#F5EFE6]">
                          Thank You, {confirmedOrder.customerName}
                        </h3>
                        <p className="mt-1 text-xs text-[#CFC1AB]">
                          Reference{' '}
                          <span className="font-mono font-semibold text-[#E7C97E]">
                            {confirmedOrder.referenceId}
                          </span>{' '}
                          · {confirmedOrder.orderType} on{' '}
                          {confirmedOrder.scheduledDate} at{' '}
                          {confirmedOrder.scheduledTime}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 rounded-xl border border-white/10 bg-[#121212] p-4 text-xs">
                      {confirmedOrder.items.map((line) => (
                        <div
                          key={line.menuItemId}
                          className="flex justify-between text-[#E7DCCB]"
                        >
                          <span>
                            {line.quantity}× {line.name}
                          </span>
                          <span>${line.lineTotal.toFixed(2)}</span>
                        </div>
                      ))}
                      <div className="border-t border-white/10 pt-2 flex justify-between font-semibold text-[#E7C97E]">
                        <span>Total (incl. tax/fees)</span>
                        <span>${confirmedOrder.pricing.total.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Button
                        variant="gold"
                        size="sm"
                        onClick={() => {
                          setConfirmedOrder(null);
                          setActiveDrawerTab('bookings');
                        }}
                      >
                        View in Saved Bookings
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setConfirmedOrder(null)}
                      >
                        Start Another Order
                      </Button>
                    </div>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="py-16 text-center">
                    <Utensils className="mx-auto h-10 w-10 text-[#C9A24D]/60" />
                    <h3 className="mt-4 font-serif text-2xl text-[#F5EFE6]">
                      Your Food Order Is Empty
                    </h3>
                    <p className="mt-2 text-sm text-[#A89B87]">
                      Browse the menu and click <strong>Add to Order</strong> on
                      any dish or beverage to book food online.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitOrder} noValidate className="space-y-5">
                    {/* Cart items */}
                    <div className="space-y-3">
                      {cart.map(({ item, quantity }) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#1B1B1B] p-3"
                        >
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            className="h-14 w-14 shrink-0 rounded-xl object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-serif text-base font-semibold text-[#F5EFE6]">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#C9A24D]">
                              ${item.price} each
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              aria-label={`Decrease ${item.name}`}
                              onClick={() => updateQuantity(item.id, quantity - 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#121212] text-[#F5EFE6] hover:border-[#C9A24D] cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center text-xs font-semibold">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase ${item.name}`}
                              onClick={() => updateQuantity(item.id, quantity + 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#121212] text-[#F5EFE6] hover:border-[#C9A24D] cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Remove ${item.name}`}
                              onClick={() => removeFromCart(item.id)}
                              className="ml-1 text-[#8D8170] hover:text-rose-400 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Fulfillment Mode */}
                    <div>
                      <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#CFC1AB]">
                        Booking Type
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {ORDER_TYPES.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setOrderType(type)}
                            className={`rounded-xl border px-2 py-2 text-xs font-medium transition cursor-pointer ${
                              orderType === type
                                ? 'border-[#C9A24D] bg-[#C9A24D]/20 text-[#E7C97E]'
                                : 'border-white/15 bg-[#121212] text-[#CFC1AB]'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Customer Details */}
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => {
                            setCustomerName(e.target.value);
                            setErrors((p) => ({ ...p, customerName: '' }));
                          }}
                          placeholder="Full Name *"
                          aria-label="Customer Full Name"
                          className={`${inputClass} ${
                            errors.customerName ? 'border-rose-400' : 'border-white/15'
                          }`}
                        />
                        {errors.customerName && (
                          <p className="mt-1 text-xs text-rose-400">
                            {errors.customerName}
                          </p>
                        )}
                      </div>

                      <div>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setErrors((p) => ({ ...p, email: '' }));
                          }}
                          placeholder="Email Address *"
                          aria-label="Customer Email"
                          className={`${inputClass} ${
                            errors.email ? 'border-rose-400' : 'border-white/15'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            setErrors((p) => ({ ...p, phone: '' }));
                          }}
                          placeholder="Phone Number *"
                          aria-label="Customer Phone"
                          className={`${inputClass} ${
                            errors.phone ? 'border-rose-400' : 'border-white/15'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <input
                          type="date"
                          min={getTodayIso()}
                          value={scheduledDate}
                          onChange={(e) => {
                            setScheduledDate(e.target.value);
                            setErrors((p) => ({ ...p, scheduledDate: '' }));
                          }}
                          aria-label="Order Date"
                          className={`${inputClass} ${
                            errors.scheduledDate ? 'border-rose-400' : 'border-white/15'
                          }`}
                        />
                        {errors.scheduledDate && (
                          <p className="mt-1 text-xs text-rose-400">
                            {errors.scheduledDate}
                          </p>
                        )}
                      </div>

                      <div>
                        <select
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          aria-label="Order Time"
                          className={`${inputClass} border-white/15`}
                        >
                          {RESTAURANT_CONFIG.reservation.timeSlots.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>

                      {orderType === 'Local Delivery' && (
                        <div className="sm:col-span-2">
                          <input
                            type="text"
                            value={deliveryAddress}
                            onChange={(e) => {
                              setDeliveryAddress(e.target.value);
                              setErrors((p) => ({ ...p, deliveryAddress: '' }));
                            }}
                            placeholder="Street Address & Apt for Delivery *"
                            aria-label="Delivery Address"
                            className={`${inputClass} ${
                              errors.deliveryAddress
                                ? 'border-rose-400'
                                : 'border-white/15'
                            }`}
                          />
                          {errors.deliveryAddress && (
                            <p className="mt-1 text-xs text-rose-400">
                              {errors.deliveryAddress}
                            </p>
                          )}
                        </div>
                      )}

                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Cooking notes, allergies, or table pre-order note"
                          aria-label="Order Notes"
                          className={`${inputClass} border-white/15`}
                        />
                      </div>
                    </div>

                    {/* Totals */}
                    <div className="space-y-1.5 rounded-2xl border border-white/10 bg-[#121212] p-4 text-xs text-[#CFC1AB]">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Estimated Tax</span>
                        <span>${tax.toFixed(2)}</span>
                      </div>
                      {deliveryFee > 0 && (
                        <div className="flex justify-between">
                          <span>Local Delivery Fee</span>
                          <span>${deliveryFee.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between border-t border-white/10 pt-2 text-sm font-semibold text-[#E7C97E]">
                        <span>Order Total</span>
                        <span>${total.toFixed(2)}</span>
                      </div>
                    </div>

                    {submitError && (
                      <div className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-300">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <Button
                      type="submit"
                      variant="gold"
                      size="lg"
                      disabled={submitting}
                      className="w-full"
                    >
                      {submitting
                        ? 'Confirming Food Booking...'
                        : `Place Food Booking · $${total.toFixed(2)}`}
                    </Button>
                  </form>
                )
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#C9A24D]">
                      Your Saved Bookings
                    </span>
                    <button
                      type="button"
                      onClick={() => void refreshBookings()}
                      className="inline-flex items-center gap-1.5 text-xs text-[#CFC1AB] hover:text-[#E7C97E] cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Refresh
                    </button>
                  </div>

                  {!backendOnline && (
                    <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs text-amber-200">
                      Online booking is temporarily unavailable. Please try again
                      shortly or call the restaurant directly.
                    </div>
                  )}

                  {/* Food Orders List */}
                  <div>
                    <h4 className="mb-2.5 flex items-center gap-2 font-serif text-lg font-semibold text-[#F5EFE6]">
                      <ShoppingBag className="h-4 w-4 text-[#C9A24D]" />
                      Food Orders ({orders.length})
                    </h4>
                    {orders.length === 0 ? (
                      <p className="rounded-xl border border-white/10 bg-[#181818] p-4 text-xs text-[#8D8170]">
                        No food orders booked yet.
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {orders.map((order) => (
                          <div
                            key={order.referenceId}
                            className="rounded-xl border border-white/10 bg-[#181818] p-4 text-xs"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono font-semibold text-[#E7C97E]">
                                {order.referenceId}
                              </span>
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                                  order.status === 'Confirmed'
                                    ? 'bg-emerald-500/15 text-emerald-300'
                                    : 'bg-rose-500/15 text-rose-300'
                                }`}
                              >
                                {order.status}
                              </span>
                            </div>
                            <p className="mt-1 text-[#F5EFE6] font-medium">
                              {order.customerName} · {order.orderType}
                            </p>
                            <p className="text-[#A89B87]">
                              {order.scheduledDate} at {order.scheduledTime} · $
                              {order.pricing.total.toFixed(2)}
                            </p>
                            <p className="mt-1.5 text-[#CFC1AB]">
                              {order.items
                                .map((i) => `${i.quantity}× ${i.name}`)
                                .join(', ')}
                            </p>
                            {order.status === 'Confirmed' && (
                              <button
                                type="button"
                                onClick={() =>
                                  void handleCancelOrder(order.referenceId)
                                }
                                className="mt-2.5 text-[11px] font-medium text-rose-400 hover:text-rose-300 cursor-pointer"
                              >
                                Cancel Order
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Table Reservations List */}
                  <div>
                    <h4 className="mb-2.5 flex items-center gap-2 font-serif text-lg font-semibold text-[#F5EFE6]">
                      <CalendarDays className="h-4 w-4 text-[#C9A24D]" />
                      Table Reservations ({reservations.length})
                    </h4>
                    {reservations.length === 0 ? (
                      <p className="rounded-xl border border-white/10 bg-[#181818] p-4 text-xs text-[#8D8170]">
                        No table reservations saved yet.
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {reservations.map((resItem) => (
                          <div
                            key={resItem.referenceId}
                            className="rounded-xl border border-white/10 bg-[#181818] p-4 text-xs"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono font-semibold text-[#E7C97E]">
                                {resItem.referenceId}
                              </span>
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                                  resItem.status === 'Confirmed'
                                    ? 'bg-emerald-500/15 text-emerald-300'
                                    : 'bg-rose-500/15 text-rose-300'
                                }`}
                              >
                                {resItem.status}
                              </span>
                            </div>
                            <p className="mt-1 text-[#F5EFE6] font-medium">
                              {resItem.name} · {resItem.guests} Guests (
                              {resItem.seating})
                            </p>
                            <p className="text-[#A89B87]">
                              {resItem.date} at {resItem.time}
                            </p>
                            {resItem.status === 'Confirmed' && (
                              <button
                                type="button"
                                onClick={() =>
                                  void handleCancelReservation(
                                    resItem.referenceId
                                  )
                                }
                                className="mt-2.5 text-[11px] font-medium text-rose-400 hover:text-rose-300 cursor-pointer"
                              >
                                Cancel Reservation
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

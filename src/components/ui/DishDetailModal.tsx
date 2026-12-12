import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, ShoppingBag, Sparkles, Utensils, Wine, X } from 'lucide-react';
import { useEffect } from 'react';
import { useOrder } from '../../context/orderContextState';
import type { MenuItem } from '../../types/restaurant';
import { Button } from './Button';

interface DishDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onReserveClick: () => void;
}

export function DishDetailModal({
  item,
  onClose,
  onReserveClick,
}: DishDetailModalProps) {
  const { addToCart, openDrawer } = useOrder();

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#C9A24D]/35 bg-[#171717] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dish details"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#121212]/80 text-[#F5EFE6] transition hover:border-[#C9A24D] hover:text-[#C9A24D] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid md:grid-cols-2">
              <div className="relative aspect-[4/3] md:aspect-auto md:h-full">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#171717]/20" />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A24D]">
                      {item.category}
                    </span>
                    <span className="rounded-full border border-[#C9A24D]/40 bg-[#C9A24D]/10 px-3 py-0.5 text-sm font-semibold text-[#E7C97E]">
                      ${item.price}
                    </span>
                  </div>

                  <h3
                    id="dish-modal-title"
                    className="mt-2 font-serif text-2xl font-semibold text-[#F5EFE6] sm:text-3xl"
                  >
                    {item.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#CFC1AB]">
                    {item.description}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-white/10 pt-4 text-xs text-[#CFC1AB]">
                    <div className="flex items-start gap-2.5">
                      <Utensils className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]" aria-hidden="true" />
                      <div>
                        <span className="font-semibold text-[#F5EFE6]">Key Ingredients: </span>
                        {item.ingredients}
                      </div>
                    </div>

                    {item.pairing && (
                      <div className="flex items-start gap-2.5">
                        <Wine className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]" aria-hidden="true" />
                        <div>
                          <span className="font-semibold text-[#F5EFE6]">Recommended Pairing: </span>
                          {item.pairing}
                        </div>
                      </div>
                    )}
                  </div>

                  {item.tags && item.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-[#E7DCCB]"
                        >
                          {tag === 'Chef Signature' && (
                            <Sparkles className="h-3 w-3 text-[#C9A24D]" aria-hidden="true" />
                          )}
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-4">
                  <Button
                    variant="gold"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      addToCart(item, 1);
                      onClose();
                      openDrawer('cart');
                    }}
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    Order Online · ${item.price}
                  </Button>
                  <div className="flex gap-2.5">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => {
                        onClose();
                        onReserveClick();
                      }}
                    >
                      <CalendarDays className="h-4 w-4" aria-hidden="true" />
                      Reserve Table
                    </Button>
                    <Button variant="ghost" size="sm" onClick={onClose}>
                      Close
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

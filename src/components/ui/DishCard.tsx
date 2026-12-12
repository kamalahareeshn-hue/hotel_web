import { motion } from 'framer-motion';
import { Check, Plus, Sparkles, Wine } from 'lucide-react';
import { useState } from 'react';
import { useOrder } from '../../context/orderContextState';
import type { MenuItem } from '../../types/restaurant';

interface DishCardProps {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
  index?: number;
}

export function DishCard({ item, onSelect, index = 0 }: DishCardProps) {
  const { cart, addToCart } = useOrder();
  const [justAdded, setJustAdded] = useState(false);
  const inCartQty = cart.find((c) => c.item.id === item.id)?.quantity ?? 0;

  const handleAdd = () => {
    addToCart(item, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#181818] transition-all duration-300 hover:border-[#C9A24D]/45 hover:shadow-[0_18px_45px_-18px_rgba(201,162,77,0.28)]"
    >
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="relative aspect-[4/3] w-full overflow-hidden text-left cursor-pointer"
        aria-label={`View details for ${item.name}`}
      >
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/90 via-transparent to-black/20" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {item.tags?.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full border border-[#C9A24D]/40 bg-[#121212]/80 px-2.5 py-1 text-[11px] font-medium text-[#E7C97E] backdrop-blur-sm"
            >
              {tag === 'Chef Signature' && <Sparkles className="h-3 w-3" aria-hidden="true" />}
              {tag}
            </span>
          ))}
        </div>
        <span className="absolute right-3 bottom-3 rounded-full border border-[#C9A24D]/50 bg-[#121212]/85 px-3 py-1 text-sm font-semibold text-[#E7C97E] backdrop-blur-sm">
          ${item.price}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl font-semibold text-[#F5EFE6] transition-colors group-hover:text-[#E7C97E]">
            {item.name}
          </h3>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#CFC1AB]">
          {item.description}
        </p>

        {item.pairing && (
          <div className="mt-3 flex items-center gap-1.5 text-xs text-[#A89B87]">
            <Wine className="h-3.5 w-3.5 shrink-0 text-[#C9A24D]" aria-hidden="true" />
            <span className="truncate">Pairing: {item.pairing}</span>
          </div>
        )}

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3.5 text-xs">
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="font-medium text-[#CFC1AB] hover:text-[#E7C97E] cursor-pointer"
          >
            Details →
          </button>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              justAdded
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-[#C9A24D] text-[#121212] hover:bg-[#D8B461]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Added ({inCartQty})
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                {inCartQty > 0 ? `Add More (${inCartQty})` : 'Add to Order'}
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

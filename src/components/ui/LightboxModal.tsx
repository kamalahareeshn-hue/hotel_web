import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { GalleryItem } from '../../types/restaurant';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const activeItem = activeIndex !== null ? items[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery preview: ${activeItem.title}`}
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#171717] text-[#F5EFE6] transition hover:border-[#C9A24D] hover:text-[#C9A24D] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex - 1 + items.length) % items.length);
                }}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#171717]/90 text-[#F5EFE6] transition hover:border-[#C9A24D] hover:text-[#C9A24D] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex + 1) % items.length);
                }}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#171717]/90 text-[#F5EFE6] transition hover:border-[#C9A24D] hover:text-[#C9A24D] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-[#C9A24D]/30 bg-[#161616] shadow-2xl"
          >
            <div className="relative max-h-[72vh] w-full overflow-hidden bg-black">
              <img
                src={activeItem.image}
                alt={activeItem.imageAlt}
                className="mx-auto max-h-[72vh] w-full object-contain"
              />
            </div>
            <div className="flex flex-col gap-1 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A24D]">
                  {activeItem.category}
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#F5EFE6]">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#CFC1AB]">{activeItem.caption}</p>
              </div>
              <span className="text-xs text-[#A89B87] shrink-0">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect } from 'react';
import { ReservationForm } from '../sections/ReservationForm';

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

export function ReservationModal({ open, onClose }: ReservationModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reserve-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-8 w-full max-w-2xl rounded-2xl border border-[#C9A24D]/35 bg-[#171717] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close reservation dialog"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#121212] text-[#F5EFE6] transition hover:border-[#C9A24D] hover:text-[#C9A24D] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-6 pr-8">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A24D]">
                Table Enquiry
              </span>
              <h2
                id="reserve-modal-title"
                className="mt-1 font-serif text-3xl font-semibold text-[#F5EFE6]"
              >
                Reserve Your Evening Table
              </h2>
              <p className="mt-1 text-sm text-[#CFC1AB]">
                Experience interactive booking validation in Demo Submission Mode.
              </p>
            </div>

            <ReservationForm compact />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

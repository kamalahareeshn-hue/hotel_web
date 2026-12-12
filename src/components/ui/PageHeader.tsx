import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import type { PageRoute } from '../../types/restaurant';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  currentLabel: string;
  onNavigate: (route: PageRoute) => void;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  currentLabel,
  onNavigate,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#C9A24D]/20 bg-[#111111] pt-32 pb-16 sm:pt-36 sm:pb-20">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-[#C9A24D]/10 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-xs text-[#A89B87]"
        >
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="transition hover:text-[#E7C97E]"
          >
            Home
          </a>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-[#E7C97E]">{currentLabel}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C9A24D]">
            {eyebrow}
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight text-[#F5EFE6] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#CFC1AB] sm:text-base">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

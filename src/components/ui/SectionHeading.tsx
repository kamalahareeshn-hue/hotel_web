import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}
    >
      <div
        className={`mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-[#C9A24D] ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-6 bg-[#C9A24D]/60" aria-hidden="true" />
        <span>{eyebrow}</span>
        <span className="h-px w-6 bg-[#C9A24D]/60" aria-hidden="true" />
      </div>
      <h2 className="font-serif text-3xl font-semibold leading-tight text-[#F5EFE6] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-[#CFC1AB] sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}

import { motion } from 'framer-motion';
import { Info, Quote, Star } from 'lucide-react';
import { SAMPLE_REVIEWS } from '../../data/reviews';
import { SectionHeading } from '../ui/SectionHeading';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="relative border-t border-white/5 bg-[#121212] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Guest Impressions Layout"
          title="Sample Review Showcase"
          description="Demonstrating how verified guest testimonials can be styled for restaurant clients. The cards below are clearly marked fictional sample placeholders."
        />

        {/* Clear Fictional Demo Disclosure */}
        <div className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-[#C9A24D]/35 bg-[#1A1814] px-5 py-3.5 text-xs leading-relaxed text-[#E7DCCB]">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]"
            aria-hidden="true"
          />
          <p>
            <strong className="text-[#E7C97E]">
              Fictional Sample Content Notice:
            </strong>{' '}
            Bella Restaurant is a portfolio demonstration project. No real
            customer reviews are claimed here; these placeholder cards illustrate
            layout, typography, and social-proof structure for future client
            deployments.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SAMPLE_REVIEWS.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#181818] p-6 transition hover:border-[#C9A24D]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#C9A24D]/40 bg-[#C9A24D]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#E7C97E]">
                    {review.sampleBadge}
                  </span>
                  <Quote
                    className="h-5 w-5 text-[#C9A24D]/50"
                    aria-hidden="true"
                  />
                </div>

                <div
                  className="mt-4 flex items-center gap-1 text-[#C9A24D]"
                  aria-label={`Sample rating: ${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#C9A24D]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#E7DCCB]">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="font-serif text-lg font-semibold text-[#F5EFE6]">
                  {review.authorLabel}
                </p>
                <p className="text-xs text-[#A89B87]">{review.visitContext}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Award, Flame, Leaf, Sparkles } from 'lucide-react';
import { ABOUT_CONTENT } from '../../data/about';
import type { PageRoute } from '../../types/restaurant';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

interface AboutSectionProps {
  expanded?: boolean;
  onNavigate?: (route: PageRoute) => void;
}

const PILLAR_ICONS = [Leaf, Flame, Award];

export function AboutSection({
  expanded = false,
  onNavigate,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative border-t border-white/5 bg-[#151515] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Visual Composition */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative lg:col-span-6"
          >
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-8 overflow-hidden rounded-2xl border border-[#C9A24D]/30 bg-[#1E1E1E]">
                <img
                  src={ABOUT_CONTENT.images.kitchen}
                  alt={ABOUT_CONTENT.images.kitchenAlt}
                  loading="lazy"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>
              <div className="col-span-4 flex flex-col gap-4">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1E1E1E] flex-1">
                  <img
                    src={ABOUT_CONTENT.images.table}
                    alt={ABOUT_CONTENT.images.tableAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="rounded-2xl border border-[#C9A24D]/35 bg-[#191815] p-4 text-center">
                  <Sparkles
                    className="mx-auto h-5 w-5 text-[#C9A24D]"
                    aria-hidden="true"
                  />
                  <p className="mt-1.5 font-serif text-lg font-semibold text-[#F5EFE6]">
                    Scratch Kitchen
                  </p>
                  <p className="text-[11px] text-[#A89B87]">
                    Prepared Fresh Daily
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <SectionHeading
              align="left"
              eyebrow={ABOUT_CONTENT.eyebrow}
              title={ABOUT_CONTENT.headline}
              description={ABOUT_CONTENT.intro}
            />

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#CFC1AB] sm:text-base">
              {ABOUT_CONTENT.storyParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {ABOUT_CONTENT.philosophyPillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-white/10 bg-[#1B1B1B] p-4"
                  >
                    <Icon
                      className="h-5 w-5 text-[#C9A24D]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-2.5 font-serif text-lg font-semibold text-[#F5EFE6]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#A89B87]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {!expanded && onNavigate && (
              <div className="mt-8">
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => onNavigate('about')}
                >
                  Read Our Full Culinary Story →
                </Button>
              </div>
            )}
          </motion.div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-16 grid grid-cols-2 gap-4 rounded-2xl border border-[#C9A24D]/25 bg-[#121212] p-6 sm:grid-cols-4 sm:p-8">
          {ABOUT_CONTENT.metrics.map((metric) => (
            <div key={metric.label} className="text-center">
              <div className="font-serif text-3xl font-semibold text-[#E7C97E] sm:text-4xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-[0.18em] text-[#A89B87]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

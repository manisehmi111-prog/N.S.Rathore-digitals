import { useState, type FC } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star, User } from 'lucide-react';
import { testimonialsList } from '../data/agencyData';
import { SectionHeader } from './SectionHeader';

export const TestimonialsSection: FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsList.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonialsList.length - 1 ? 0 : prev + 1));
  };

  const current = testimonialsList[currentIndex];

  return (
    <section id="testimonials" className="relative py-24 sm:py-28 bg-[#080808] overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Client Testimonials"
          title="WHAT OUR CLIENTS SAY"
          subtitle="Editable testimonial slots ready for verified feedback from your clients."
        />

        <div className="relative luxury-card rounded-3xl p-7 sm:p-11 overflow-hidden">
          <Quote
            className="pointer-events-none absolute right-6 top-6 h-16 w-16 text-[#D4AF37]/10"
            aria-hidden="true"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              {/* Star Rating + Placeholder Notice */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div
                  className="flex items-center gap-1"
                  aria-label={`${current.rating} out of 5 stars`}
                >
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-5 h-5 fill-[#F5D76E] text-[#F5D76E]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                {current.isPlaceholder && (
                  <span className="rounded-full border border-[#D4AF37]/30 bg-[#121212] px-3 py-1 text-[11px] font-medium text-[#F5D76E]">
                    Editable Client Review Placeholder
                  </span>
                )}
              </div>

              <blockquote className="text-lg sm:text-xl text-white/95 leading-relaxed font-normal">
                &ldquo;{current.reviewPlaceholder}&rdquo;
              </blockquote>

              {/* Client Profile Placeholder */}
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#121212] text-[#F5D76E] shadow-gold"
                    aria-hidden="true"
                  >
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-display text-base sm:text-lg font-bold text-white">
                      {current.clientNamePlaceholder}
                    </p>
                    <p className="text-sm text-[#B8B8B8]">
                      {current.rolePlaceholder} &bull;{' '}
                      <span className="text-[#F5D76E]">{current.companyNamePlaceholder}</span>
                    </p>
                  </div>
                </div>

                {/* Slider Navigation */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#121212] text-white transition hover:border-[#F5D76E] hover:text-[#F5D76E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E]"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#121212] text-white transition hover:border-[#F5D76E] hover:text-[#F5D76E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E]"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dot Indicators */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {testimonialsList.map((item, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`View testimonial ${idx + 1}`}
                  aria-current={active ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E] ${
                    active ? 'w-8 bg-gold-gradient' : 'w-2.5 bg-white/20 hover:bg-white/40'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

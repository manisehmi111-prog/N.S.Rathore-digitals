import type { FC } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { pricingPlans } from '../data/agencyData';
import { SectionHeader } from './SectionHeader';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export const PricingSection: FC<PricingSectionProps> = ({ onSelectPlan }) => {
  return (
    <section id="pricing" className="relative py-24 sm:py-28 bg-[#121212] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.1),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Pricing & Packages"
          title="INVEST IN YOUR DIGITAL GROWTH"
          subtitle="Flexible, transparent engagements built around your business stage, objectives, and required channels."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {pricingPlans.map((plan, index) => {
            const isHighlighted = Boolean(plan.highlighted);
            return (
              <motion.article
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col justify-between rounded-3xl p-8 transition-all duration-300 ${
                  isHighlighted
                    ? 'border-2 border-[#F5D76E] bg-gradient-to-b from-[#1A160B] via-[#121212] to-[#080808] shadow-gold-strong lg:-translate-y-2'
                    : 'luxury-card'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-gradient px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#080808] shadow-gold">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{plan.badge}</span>
                    </span>
                  </div>
                )}

                <div>
                  <div className="pb-6 border-b border-white/10">
                    <h3
                      className={`font-display text-xl font-extrabold tracking-wide ${
                        isHighlighted ? 'text-gold-gradient' : 'text-white'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#B8B8B8] leading-relaxed">
                      {plan.description}
                    </p>

                    <div className="mt-6">
                      <p className="font-display text-2xl sm:text-3xl font-bold text-[#F5D76E]">
                        {plan.priceLabel}
                      </p>
                      <p className="mt-1 text-xs text-[#B8B8B8]">
                        Tailored proposal based on project scope
                      </p>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {plan.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-white/90">
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isHighlighted
                              ? 'bg-gold-gradient text-[#080808]'
                              : 'border border-[#D4AF37]/40 bg-[#080808] text-[#F5D76E]'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" strokeWidth={2.5} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.name)}
                    className={`group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E] ${
                      isHighlighted
                        ? 'bg-gold-gradient text-[#080808] shadow-gold hover:shadow-gold-strong hover:brightness-110'
                        : 'border border-[#D4AF37]/50 bg-[#080808] text-[#F5D76E] hover:bg-gold-gradient hover:text-[#080808]'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

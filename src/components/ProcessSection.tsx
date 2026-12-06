import type { FC } from 'react';
import { motion } from 'framer-motion';
import { processSteps } from '../data/agencyData';
import { SectionHeader } from './SectionHeader';

export const ProcessSection: FC = () => {
  return (
    <section id="process" className="relative py-24 sm:py-28 bg-[#121212] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.07),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Working Process"
          title="HOW WE TURN IDEAS INTO GROWTH"
          subtitle="A structured, four-stage framework designed to move your brand from strategic discovery to scalable digital momentum."
        />

        {/* Desktop Horizontal Timeline Connector */}
        <div className="relative">
          <div
            className="hidden lg:block absolute top-11 left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-[#D4AF37]/20 via-[#F5D76E]/70 to-[#D4AF37]/20"
            aria-hidden="true"
          />

          {/* Mobile Vertical Timeline Connector */}
          <div
            className="lg:hidden absolute top-6 bottom-6 left-7 w-[2px] bg-gradient-to-b from-[#F5D76E]/70 via-[#D4AF37]/40 to-[#D4AF37]/15"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="relative pl-20 lg:pl-0 lg:pt-2"
              >
                {/* Step Number Node */}
                <div className="absolute left-0 top-0 lg:static lg:mx-auto lg:mb-6 flex h-14 w-14 lg:h-16 lg:w-16 items-center justify-center rounded-2xl border-2 border-[#D4AF37] bg-[#080808] shadow-gold">
                  <span className="font-display text-lg lg:text-xl font-extrabold text-gold-gradient">
                    {step.number}
                  </span>
                </div>

                {/* Card Body */}
                <div className="luxury-card rounded-2xl p-6 lg:text-center h-full">
                  <p className="text-xs font-bold tracking-[0.2em] text-[#D4AF37] uppercase mb-2">
                    {step.number} &ndash; {step.title}
                  </p>

                  <h3 className="font-display text-xl font-bold text-white mb-3">
                    {step.title}
                  </h3>

                  <p className="text-sm text-[#B8B8B8] leading-relaxed mb-5">
                    {step.description}
                  </p>

                  <div className="flex flex-wrap lg:justify-center gap-2 pt-4 border-t border-white/10">
                    {step.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#D4AF37]/25 bg-[#080808] px-3 py-1 text-[11px] font-medium text-[#F5D76E]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

import type { FC } from 'react';
import { motion } from 'framer-motion';
import { whyChooseUsFeatures } from '../data/agencyData';
import { SectionHeader } from './SectionHeader';
import { DynamicIcon } from './DynamicIcon';

export const WhyChooseUsSection: FC = () => {
  return (
    <section id="why-choose-us" className="relative py-24 sm:py-28 bg-[#080808] overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="The Rathore Advantage"
          title="WHY CHOOSE N.S.RATHORE DIGITALS?"
          subtitle="Built on strategic precision, intelligent automation, and measurable accountability for businesses ready to scale."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {whyChooseUsFeatures.map((feature, index) => (
            <motion.article
              key={feature.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.35) }}
              className="group luxury-card rounded-2xl p-6"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#121212] text-[#F5D76E] transition-all duration-300 group-hover:scale-105 group-hover:border-[#F5D76E] group-hover:shadow-gold">
                <DynamicIcon name={feature.icon} className="w-6 h-6" />
              </div>

              <h3 className="font-display text-lg font-bold text-white mb-2.5 group-hover:text-[#F5D76E] transition-colors">
                {feature.title}
              </h3>

              <p className="text-sm text-[#B8B8B8] leading-relaxed">{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

import type { FC } from 'react';
import { motion } from 'framer-motion';
import { aboutCards } from '../data/agencyData';
import { SectionHeader } from './SectionHeader';
import { DynamicIcon } from './DynamicIcon';

export const AboutSection: FC = () => {
  return (
    <section id="about" className="relative py-24 sm:py-28 bg-[#080808] overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Us"
          title="WE ARE N.S.RATHORE DIGITALS"
          subtitle="At N.S.Rathore Digitals, we believe every business deserves a powerful digital presence. We help brands connect with their audience, increase visibility, generate leads, and achieve growth through innovative digital marketing solutions."
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto -mt-8 mb-14 max-w-3xl text-center text-base sm:text-lg text-[#B8B8B8] leading-relaxed"
        >
          Our approach combines creativity, strategy, and technology to deliver customized
          solutions according to each business&apos;s requirements.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {aboutCards.map((card, index) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group luxury-card relative rounded-2xl p-8 overflow-hidden"
            >
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#D4AF37]/10 blur-2xl transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                aria-hidden="true"
              />

              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/35 bg-[#080808] text-[#F5D76E] transition-all duration-300 group-hover:border-[#F5D76E] group-hover:bg-gold-gradient group-hover:text-[#080808] group-hover:shadow-gold">
                <DynamicIcon name={card.icon} className="w-7 h-7" />
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-[#F5D76E] transition-colors">
                {card.title}
              </h3>

              <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
                {card.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

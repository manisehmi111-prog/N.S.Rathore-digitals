import type { FC } from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export const SectionHeader: FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}) => {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={`max-w-3xl ${alignment} mb-14`}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#121212] px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#F5D76E] uppercase mb-5 ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.15]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#B8B8B8] leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
};

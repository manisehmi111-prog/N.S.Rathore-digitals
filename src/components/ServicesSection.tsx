import { useState, type FC } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { servicesList, type ServiceItem } from '../data/agencyData';
import { SectionHeader } from './SectionHeader';
import { DynamicIcon } from './DynamicIcon';
import { ServiceModal } from './ServiceModal';

interface ServicesSectionProps {
  onSelectServiceForContact: (serviceTitle: string) => void;
}

export const ServicesSection: FC<ServicesSectionProps> = ({
  onSelectServiceForContact,
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const handleRequestFromModal = (serviceTitle: string) => {
    setSelectedService(null);
    onSelectServiceForContact(serviceTitle);
  };

  return (
    <section id="services" className="relative py-24 sm:py-28 bg-[#121212] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.08),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Services"
          title="OUR DIGITAL GROWTH SOLUTIONS"
          subtitle="Everything Your Business Needs to Grow Digitally."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {servicesList.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.35) }}
              className="group luxury-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#080808] text-[#F5D76E] transition-all duration-300 group-hover:border-[#F5D76E] group-hover:bg-gold-gradient group-hover:text-[#080808] group-hover:shadow-gold">
                    <DynamicIcon name={service.icon} className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold tracking-widest text-[#D4AF37]/60">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-white leading-snug group-hover:text-[#F5D76E] transition-colors">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm text-[#B8B8B8] leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5D76E] transition-all hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E] rounded-md"
                >
                  <span>Learn More</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestService={handleRequestFromModal}
      />
    </section>
  );
};

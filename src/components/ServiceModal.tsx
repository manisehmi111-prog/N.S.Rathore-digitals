import { useEffect, type FC } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import type { ServiceItem } from '../data/agencyData';
import { DynamicIcon } from './DynamicIcon';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestService: (serviceTitle: string) => void;
}

export const ServiceModal: FC<ServiceModalProps> = ({
  service,
  onClose,
  onRequestService,
}) => {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-3xl border border-[#D4AF37]/40 bg-[#121212] p-6 sm:p-8 shadow-gold-strong"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close service details"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#080808] text-[#B8B8B8] transition hover:border-[#F5D76E] hover:text-[#F5D76E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-gradient text-[#080808] shadow-gold mb-5">
              <DynamicIcon name={service.icon} className="w-7 h-7" />
            </div>

            <h3
              id="service-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-white pr-8"
            >
              {service.title}
            </h3>

            <p className="mt-3 text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
              {service.detailedDescription}
            </p>

            <div className="mt-6 rounded-2xl border border-[#D4AF37]/20 bg-[#080808]/75 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5D76E] mb-3">
                Key Deliverables
              </p>
              <ul className="space-y-2.5">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                    <CheckCircle2
                      className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onRequestService(service.title)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 text-sm font-bold text-[#080808] shadow-gold transition hover:shadow-gold-strong hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E]"
              >
                <span>Request Free Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-[#B8B8B8] transition hover:border-[#D4AF37]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

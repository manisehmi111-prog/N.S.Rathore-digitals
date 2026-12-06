import { useEffect, useState, type FC } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Eye, Layers, Sparkles, X } from 'lucide-react';
import {
  portfolioCategories,
  portfolioItems,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/agencyData';
import { SectionHeader } from './SectionHeader';

interface PortfolioSectionProps {
  onDiscussProjectClick: (projectTitle: string) => void;
}

const PortfolioArtwork: FC<{ theme: PortfolioItem['visualTheme'] }> = ({ theme }) => {
  const labelMap: Record<PortfolioItem['visualTheme'], string> = {
    web: 'WEB ARCHITECTURE PREVIEW',
    social: 'SOCIAL CAMPAIGN PREVIEW',
    branding: 'BRAND IDENTITY PREVIEW',
    ads: 'PAID FUNNEL PREVIEW',
  };

  return (
    <div className="relative h-52 w-full overflow-hidden bg-[#080808] border-b border-[#D4AF37]/20">
      <div className="ai-grid-bg absolute inset-0 opacity-80" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(212,175,55,0.24),transparent_60%)]"
        aria-hidden="true"
      />

      {/* Abstract Luxury Device / Creative Mockup Frame */}
      <div className="relative z-10 flex h-full w-full items-center justify-center p-6">
        {theme === 'web' && (
          <div className="w-full max-w-[260px] rounded-xl border border-[#D4AF37]/40 bg-[#121212]/90 p-3 shadow-gold transition-transform duration-500 group-hover:scale-105">
            <div className="flex items-center gap-1.5 mb-2.5">
              <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
              <span className="h-2 w-2 rounded-full bg-[#F5D76E]/50" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
            </div>
            <div className="h-3 w-3/4 rounded bg-gold-gradient mb-2" />
            <div className="h-2 w-full rounded bg-white/15 mb-1.5" />
            <div className="h-2 w-2/3 rounded bg-white/10 mb-3" />
            <div className="grid grid-cols-3 gap-2">
              <div className="h-10 rounded-md border border-[#D4AF37]/25 bg-[#080808]" />
              <div className="h-10 rounded-md border border-[#D4AF37]/25 bg-[#080808]" />
              <div className="h-10 rounded-md border border-[#D4AF37]/25 bg-[#080808]" />
            </div>
          </div>
        )}

        {theme === 'social' && (
          <div className="flex items-center gap-3 transition-transform duration-500 group-hover:scale-105">
            <div className="w-28 rounded-xl border border-[#D4AF37]/40 bg-[#121212]/90 p-3 shadow-gold -rotate-3">
              <div className="h-16 rounded-lg bg-gradient-to-br from-[#D4AF37]/30 to-[#080808] border border-[#D4AF37]/30 mb-2" />
              <div className="h-2 w-3/4 rounded bg-[#F5D76E]/70 mb-1" />
              <div className="h-2 w-1/2 rounded bg-white/20" />
            </div>
            <div className="w-28 rounded-xl border border-[#F5D76E]/50 bg-[#181818]/95 p-3 shadow-gold rotate-3">
              <div className="h-16 rounded-lg bg-gradient-to-tr from-[#F5D76E]/25 to-[#080808] border border-[#F5D76E]/30 mb-2 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#F5D76E]" aria-hidden="true" />
              </div>
              <div className="h-2 w-4/5 rounded bg-white/40 mb-1" />
              <div className="h-2 w-2/3 rounded bg-[#D4AF37]/60" />
            </div>
          </div>
        )}

        {theme === 'branding' && (
          <div className="relative flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
            <div className="h-28 w-28 rounded-2xl rotate-12 border border-[#D4AF37]/50 bg-[#121212]/90 shadow-gold flex items-center justify-center">
              <div className="h-16 w-16 -rotate-12 rounded-xl border border-[#F5D76E]/60 bg-gold-gradient/15 flex items-center justify-center">
                <Layers className="w-8 h-8 text-[#F5D76E]" aria-hidden="true" />
              </div>
            </div>
          </div>
        )}

        {theme === 'ads' && (
          <div className="w-full max-w-[250px] rounded-xl border border-[#D4AF37]/40 bg-[#121212]/90 p-3.5 shadow-gold transition-transform duration-500 group-hover:scale-105">
            <div className="flex items-center justify-between mb-3">
              <span className="h-2.5 w-20 rounded bg-[#F5D76E]" />
              <span className="rounded-full bg-[#D4AF37]/20 px-2 py-0.5 text-[10px] font-semibold text-[#F5D76E]">
                FUNNEL
              </span>
            </div>
            <div className="flex items-end gap-2 h-16">
              <div className="w-1/4 h-7 rounded-t bg-white/15" />
              <div className="w-1/4 h-10 rounded-t bg-[#D4AF37]/40" />
              <div className="w-1/4 h-12 rounded-t bg-[#D4AF37]/70" />
              <div className="w-1/4 h-16 rounded-t bg-gold-gradient" />
            </div>
          </div>
        )}
      </div>

      {/* Top Corner Placeholder Badge */}
      <span className="absolute top-3 left-3 z-20 rounded-full border border-[#D4AF37]/35 bg-[#080808]/85 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#F5D76E] backdrop-blur-md">
        {labelMap[theme]}
      </span>
    </div>
  );
};

export const PortfolioSection: FC<PortfolioSectionProps> = ({ onDiscussProjectClick }) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section id="portfolio" className="relative py-24 sm:py-28 bg-[#080808] overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Portfolio"
          title="OUR WORK SPEAKS FOR ITSELF"
          subtitle="Explore sample project templates across our core disciplines. Editable placeholders are ready for your live client case studies."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio Categories"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
        >
          {portfolioCategories.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E] ${
                  isSelected
                    ? 'bg-gold-gradient text-[#080808] shadow-gold'
                    : 'border border-[#D4AF37]/25 bg-[#121212] text-[#B8B8B8] hover:border-[#F5D76E]/60 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group luxury-card flex flex-col overflow-hidden rounded-2xl"
              >
                <div className="relative">
                  <PortfolioArtwork theme={item.visualTheme} />
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    aria-label={`Preview ${item.title}`}
                    className="absolute inset-0 z-20 flex items-center justify-center bg-black/65 opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E]"
                  >
                    <span className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-5 py-2.5 text-xs font-bold text-[#080808] shadow-gold">
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span>Preview Project Slot</span>
                    </span>
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                        {item.category}
                      </span>
                      {item.isPlaceholder && (
                        <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-[#B8B8B8]">
                          Sample Placeholder
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-lg font-bold text-white group-hover:text-[#F5D76E] transition-colors">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-xs font-medium text-[#F5D76E]/80">
                      Client: {item.clientPlaceholder}
                    </p>

                    <p className="mt-3 text-sm text-[#B8B8B8] leading-relaxed">{item.summary}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5D76E] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E] rounded"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Preview Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-[#121212] shadow-gold-strong"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close project preview"
                className="absolute right-4 top-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#080808]/90 text-[#B8B8B8] hover:border-[#F5D76E] hover:text-[#F5D76E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <PortfolioArtwork theme={selectedItem.visualTheme} />

              <div className="p-6 sm:p-8">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                  {selectedItem.category}
                </span>
                <h3
                  id="portfolio-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-white"
                >
                  {selectedItem.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#F5D76E]/85">
                  {selectedItem.clientPlaceholder}
                </p>
                <p className="mt-4 text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
                  {selectedItem.summary}
                </p>

                <div className="mt-5 rounded-2xl border border-[#D4AF37]/20 bg-[#080808] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F5D76E] mb-2.5">
                    Editable Deliverables Slot
                  </p>
                  <ul className="space-y-2">
                    {selectedItem.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-sm text-white/90">
                        <CheckCircle2
                          className="w-4 h-4 text-[#D4AF37] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const cat = selectedItem.category;
                      setSelectedItem(null);
                      onDiscussProjectClick(cat);
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-sm font-bold text-[#080808] shadow-gold hover:brightness-110"
                  >
                    <span>Start a Similar Project</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-[#B8B8B8] hover:text-white"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

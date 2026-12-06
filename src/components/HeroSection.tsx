import type { FC } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Layers, Cpu, TrendingUp } from 'lucide-react';
import { ParticleCanvas } from './ParticleCanvas';

interface HeroSectionProps {
  onConsultationClick: () => void;
  onExploreServicesClick: () => void;
}

export const HeroSection: FC<HeroSectionProps> = ({
  onConsultationClick,
  onExploreServicesClick,
}) => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#080808]"
    >
      {/* AI Grid & Radial Gold Atmosphere */}
      <div className="ai-grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-gold-radial blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,transparent_70%)] blur-2xl"
        aria-hidden="true"
      />

      {/* Gold Particle Constellation */}
      <ParticleCanvas />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Brand Value Proposition */}
          <div className="lg:col-span-7 text-left">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/35 bg-[#121212]/90 px-4 py-2 text-xs sm:text-sm font-medium tracking-[0.14em] text-[#F5D76E] uppercase backdrop-blur-md mb-7"
            >
              <Sparkles className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              <span>AI-Powered Digital Marketing &amp; Brand Agency</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-extrabold tracking-tight text-white leading-[1.08]"
            >
              WE BUILD <span className="text-gold-gradient">BRANDS.</span>
              <br />
              WE GENERATE <span className="text-gold-gradient">LEADS.</span>
              <br />
              WE DRIVE <span className="text-gold-gradient">GROWTH.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="mt-6 max-w-2xl text-base sm:text-lg text-[#B8B8B8] leading-relaxed"
            >
              Your business deserves more than ordinary marketing. We combine creativity,
              technology, and AI-powered digital strategies to build powerful brands and
              accelerate business growth.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="mt-3 max-w-xl text-sm sm:text-base font-medium text-[#F5D76E]/90"
            >
              Transform Your Business into a Powerful Digital Brand with Smart Marketing Strategies.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36 }}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <button
                type="button"
                onClick={onConsultationClick}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-gradient px-8 py-4 text-sm sm:text-base font-bold text-[#080808] shadow-gold transition-all duration-300 hover:shadow-gold-strong hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
              >
                <span>Get Free Consultation</span>
                <ArrowRight
                  className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onExploreServicesClick}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#D4AF37]/45 bg-[#121212]/80 px-8 py-4 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-[#F5D76E] hover:bg-[#D4AF37]/10 hover:text-[#F5D76E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E]"
              >
                <span>Explore Our Services</span>
              </button>
            </motion.div>

            {/* Audience Trust Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm text-[#B8B8B8]"
            >
              <span className="text-[#F5D76E] font-semibold uppercase tracking-wider">
                Built For:
              </span>
              <span>Startups</span>
              <span className="text-[#D4AF37]" aria-hidden="true">•</span>
              <span>Small Businesses</span>
              <span className="text-[#D4AF37]" aria-hidden="true">•</span>
              <span>E-Commerce Brands</span>
              <span className="text-[#D4AF37]" aria-hidden="true">•</span>
              <span>Growing Enterprises</span>
            </motion.div>
          </div>

          {/* Right Column: Futuristic 3D-Inspired AI Digital Core Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center">
              {/* Outer Glowing Halo */}
              <div
                className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.22)_0%,rgba(18,18,18,0)_72%)] blur-xl"
                aria-hidden="true"
              />

              {/* Rotating Orbital Rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 rounded-full border border-dashed border-[#D4AF37]/30"
                aria-hidden="true"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-12 rounded-full border border-[#F5D76E]/25"
                aria-hidden="true"
              />

              {/* Central 3D-style Glassmorphic AI Core */}
              <div className="relative z-10 w-64 sm:w-72 rounded-3xl luxury-glass p-6 shadow-gold animate-float-slow">
                <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-gradient text-[#080808]">
                      <Cpu className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#F5D76E]">
                        AI Growth Engine
                      </p>
                      <p className="text-[11px] text-[#B8B8B8]">N.S.Rathore Digitals Core</p>
                    </div>
                  </div>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F5D76E] shadow-[0_0_12px_#F5D76E]" />
                </div>

                {/* Abstract Futuristic Metric Bars & Nodes */}
                <div className="mt-5 space-y-3.5">
                  <div className="rounded-xl bg-[#080808]/80 border border-white/5 p-3">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-[#B8B8B8] flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                        Brand Authority
                      </span>
                      <span className="text-[#F5D76E] font-semibold">Strategy + Design</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-4/5 rounded-full bg-gold-gradient" />
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#080808]/80 border border-white/5 p-3">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-[#B8B8B8] flex items-center gap-1.5">
                        <TrendingUp className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                        Lead Acquisition
                      </span>
                      <span className="text-[#F5D76E] font-semibold">SEO + Paid Funnels</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-11/12 rounded-full bg-gold-gradient" />
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between text-[11px] text-[#B8B8B8]">
                  <span>360° Digital Stack</span>
                  <span className="text-[#F5D76E] font-medium">Custom Roadmaps</span>
                </div>
              </div>

              {/* Floating Orbital Badges */}
              <div className="hidden sm:flex absolute top-6 right-2 items-center gap-2 rounded-full luxury-glass px-3.5 py-2 text-xs font-medium text-white shadow-gold">
                <span className="h-2 w-2 rounded-full bg-[#F5D76E]" aria-hidden="true" />
                <span>AI Automation</span>
              </div>
              <div className="hidden sm:flex absolute bottom-8 left-0 items-center gap-2 rounded-full luxury-glass px-3.5 py-2 text-xs font-medium text-white shadow-gold">
                <span className="h-2 w-2 rounded-full bg-[#D4AF37]" aria-hidden="true" />
                <span>Full-Funnel Growth</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

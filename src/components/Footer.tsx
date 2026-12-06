import type { FC } from 'react';
import { Mail, Phone } from 'lucide-react';
import { navItems, servicesList } from '../data/agencyData';
import { siteConfig } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';
import { SocialLinks } from './SocialLinks';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

export const Footer: FC<FooterProps> = ({ onSelectService }) => {
  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#080808] border-t border-[#D4AF37]/25 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="inline-block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E]"
            >
              <BrandLogo showSubtext />
            </a>

            <p className="text-sm text-[#B8B8B8] leading-relaxed max-w-sm">
              N.S.Rathore Digitals helps startups, small businesses, e-commerce brands, and
              growing companies scale through AI-powered marketing, creative branding, web
              development, and high-converting lead generation.
            </p>

            <p className="text-xs font-semibold tracking-wider text-[#F5D76E] uppercase">
              {siteConfig.tagline}
            </p>

            <SocialLinks />
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#F5D76E] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className="text-sm text-[#B8B8B8] transition-colors hover:text-[#F5D76E]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#F5D76E] mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {servicesList.slice(0, 7).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="text-left text-sm text-[#B8B8B8] transition-colors hover:text-[#F5D76E]"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#F5D76E] mb-4">
              Contact Info
            </h3>
            <div className="space-y-4 text-sm text-[#B8B8B8]">
              <a
                href={`mailto:${siteConfig.contact.emailPlaceholder}`}
                className="flex items-center gap-3 transition-colors hover:text-[#F5D76E]"
              >
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span className="break-all">{siteConfig.contact.emailPlaceholder}</span>
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-[#F5D76E]"
              >
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span>{siteConfig.contact.phonePlaceholder}</span>
              </a>
              <p className="text-xs text-[#B8B8B8]/80 leading-relaxed pt-1">
                {siteConfig.contact.businessHours}
                <br />
                {siteConfig.contact.locationLabel}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#B8B8B8]">
          <p>&copy; {siteConfig.copyrightYear} N.S.Rathore Digitals. All Rights Reserved.</p>
          <p className="text-[#B8B8B8]/80">
            Crafted for Brand Authority, Lead Generation &amp; Digital Growth.
          </p>
        </div>
      </div>
    </footer>
  );
};

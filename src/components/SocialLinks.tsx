import type { FC } from 'react';
import { Instagram, Linkedin, Facebook, Youtube } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface SocialLinksProps {
  className?: string;
}

const renderSocialGlyph = (name: string) => {
  switch (name) {
    case 'Instagram':
      return <Instagram className="w-4 h-4" aria-hidden="true" />;
    case 'LinkedIn':
      return <Linkedin className="w-4 h-4" aria-hidden="true" />;
    case 'Facebook':
      return <Facebook className="w-4 h-4" aria-hidden="true" />;
    case 'YouTube':
      return <Youtube className="w-4 h-4" aria-hidden="true" />;
    default:
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
};

export const SocialLinks: FC<SocialLinksProps> = ({ className = '' }) => {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {siteConfig.socialLinks.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.name}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#121212] text-[#B8B8B8] transition-all duration-300 hover:border-[#F5D76E] hover:bg-gold-gradient hover:text-[#080808] hover:shadow-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E]"
        >
          {renderSocialGlyph(item.name)}
        </a>
      ))}
    </div>
  );
};

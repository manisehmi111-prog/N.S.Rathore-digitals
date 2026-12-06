export interface SiteConfig {
  companyName: string;
  tagline: string;
  supportingTagline: string;
  copyrightYear: number;
  contact: {
    emailPlaceholder: string;
    phonePlaceholder: string;
    phoneHref: string;
    whatsappNumber: string; // Digits only with country code, e.g. "919876543210"
    whatsappPrefill: string;
    locationLabel: string;
    businessHours: string;
  };
  formIntegration: {
    /**
     * Supported providers:
     * - "formsubmit": Uses https://formsubmit.co/ajax/<your-email>
     * - "formspree": Uses https://formspree.io/f/<your-form-id>
     */
    provider: 'formsubmit' | 'formspree';
    /**
     * Replace with your live FormSubmit AJAX endpoint
     * (e.g. "https://formsubmit.co/ajax/hello@rathoredigitals.com")
     * or your Formspree endpoint
     * (e.g. "https://formspree.io/f/yourFormId").
     */
    endpoint: string;
    subjectPrefix: string;
  };
  socialLinks: Array<{
    name: string;
    label: string;
    href: string;
  }>;
}

export const siteConfig: SiteConfig = {
  companyName: 'N.S.Rathore Digitals',
  tagline: 'We Build Brands. We Generate Leads. We Drive Growth.',
  supportingTagline:
    'Transform Your Business into a Powerful Digital Brand with Smart Marketing Strategies.',
  copyrightYear: 2026,
  contact: {
    emailPlaceholder: 'contact@rathoredigitals.com',
    phonePlaceholder: '+91 00000 00000',
    phoneHref: 'tel:+910000000000',
    whatsappNumber: '910000000000',
    whatsappPrefill:
      'Hello N.S.Rathore Digitals, I would like to request a free digital marketing consultation.',
    locationLabel: 'Global Remote & Digital Studio',
    businessHours: 'Mon – Sat | 9:30 AM – 7:00 PM',
  },
  formIntegration: {
    provider: 'formsubmit',
    endpoint: 'https://formsubmit.co/ajax/contact@rathoredigitals.com',
    subjectPrefix: 'New Consultation Inquiry — N.S.Rathore Digitals',
  },
  socialLinks: [
    {
      name: 'Instagram',
      label: 'Follow N.S.Rathore Digitals on Instagram',
      href: 'https://instagram.com',
    },
    {
      name: 'LinkedIn',
      label: 'Connect with N.S.Rathore Digitals on LinkedIn',
      href: 'https://linkedin.com',
    },
    {
      name: 'Facebook',
      label: 'Visit N.S.Rathore Digitals on Facebook',
      href: 'https://facebook.com',
    },
    {
      name: 'X',
      label: 'Follow N.S.Rathore Digitals on X',
      href: 'https://x.com',
    },
    {
      name: 'YouTube',
      label: 'Subscribe to N.S.Rathore Digitals on YouTube',
      href: 'https://youtube.com',
    },
  ],
};

export function getWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  const text = encodeURIComponent(customMessage || siteConfig.contact.whatsappPrefill);
  return `https://wa.me/${digits}?text=${text}`;
}

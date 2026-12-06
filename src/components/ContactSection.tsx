import { useEffect, useState, type ChangeEvent, type FC, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  AlertCircle,
  Mail,
  Phone,
  MessageCircle,
  Send,
  Clock,
  MapPin,
} from 'lucide-react';
import { servicesList, pricingPlans } from '../data/agencyData';
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { SectionHeader } from './SectionHeader';
import { SocialLinks } from './SocialLinks';

interface ContactSectionProps {
  preselectedService: string;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  serviceRequired: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const SERVICE_OPTIONS: string[] = [
  ...servicesList.map((s) => s.title),
  ...pricingPlans.map((p) => `${p.name} (Package)`),
  'Free Consultation / General Inquiry',
];

export const ContactSection: FC<ContactSectionProps> = ({ preselectedService }) => {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    serviceRequired: preselectedService || SERVICE_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (!preselectedService) return;
    const match =
      SERVICE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(preselectedService.toLowerCase())
      ) || preselectedService;
    setValues((prev) => ({ ...prev, serviceRequired: match }));
  }, [preselectedService]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number (7–15 digits).';
    }
    if (!form.serviceRequired.trim()) {
      nextErrors.serviceRequired = 'Please select a service.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');
    setStatusMessage('');

    try {
      const payload = {
        name: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        company: values.companyName.trim() || 'Not specified',
        service: values.serviceRequired,
        message: values.message.trim(),
        _subject: `${siteConfig.formIntegration.subjectPrefix} — ${values.serviceRequired}`,
        _template: 'table',
      };

      const response = await fetch(siteConfig.formIntegration.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Submission returned status ${response.status}`);
      }

      setStatus('success');
      setStatusMessage(
        'Thank you! Your inquiry has been sent to N.S.Rathore Digitals. Our team will connect with you shortly.'
      );
      setValues({
        fullName: '',
        email: '',
        phone: '',
        companyName: '',
        serviceRequired: SERVICE_OPTIONS[0],
        message: '',
      });
    } catch {
      setStatus('error');
      setStatusMessage(
        'We could not complete the submission right now. Please verify your endpoint in siteConfig.ts or reach out directly via WhatsApp below.'
      );
    }
  };

  const whatsappSummaryUrl = getWhatsAppUrl(
    `Hello N.S.Rathore Digitals, I am interested in ${values.serviceRequired || 'your services'}.${
      values.fullName ? ` Name: ${values.fullName}.` : ''
    }${values.companyName ? ` Company: ${values.companyName}.` : ''}`
  );

  return (
    <section id="contact" className="relative py-24 sm:py-28 bg-[#080808] overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-gold-radial blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact Us"
          title="LET'S GROW YOUR BUSINESS TOGETHER"
          subtitle="Have a business idea or looking to improve your online presence? Let's discuss your goals and create a digital strategy that works for your business."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Configurable Business Contact Info & WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="luxury-card rounded-3xl p-7 sm:p-8">
              <h3 className="font-display text-2xl font-bold text-white mb-2">
                Connect With <span className="text-gold-gradient">N.S.Rathore Digitals</span>
              </h3>
              <p className="text-sm text-[#B8B8B8] leading-relaxed mb-7">
                Reach out for a free consultation, custom digital growth roadmap, or instant
                WhatsApp discussion.
              </p>

              <div className="space-y-5">
                <a
                  href={`mailto:${siteConfig.contact.emailPlaceholder}`}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#080808]/80 p-4 transition hover:border-[#D4AF37]/50"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-gradient text-[#080808]">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F5D76E]">
                      Business Email
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-medium text-white break-all">
                      {siteConfig.contact.emailPlaceholder}
                    </p>
                  </div>
                </a>

                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#080808]/80 p-4 transition hover:border-[#D4AF37]/50"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-gradient text-[#080808]">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F5D76E]">
                      Phone Number
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-medium text-white">
                      {siteConfig.contact.phonePlaceholder}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#080808]/80 p-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#121212] text-[#F5D76E]">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F5D76E]">
                      Availability
                    </p>
                    <p className="mt-1 text-sm text-[#B8B8B8]">
                      {siteConfig.contact.businessHours}
                    </p>
                    <p className="mt-1 text-xs text-[#B8B8B8]/80 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>{siteConfig.contact.locationLabel}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp CTA */}
              <div className="mt-7">
                <a
                  href={whatsappSummaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#D4AF37]/60 bg-[#121212] px-6 py-3.5 text-sm font-bold text-[#F5D76E] transition-all duration-300 hover:bg-gold-gradient hover:text-[#080808] hover:shadow-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E]"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="mt-7 pt-6 border-t border-white/10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8B8B8] mb-3.5">
                  Follow N.S.Rathore Digitals
                </p>
                <SocialLinks />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="luxury-card rounded-3xl p-7 sm:p-9 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F5D76E] mb-2"
                  >
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={values.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full rounded-xl border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder-[#B8B8B8]/50 transition focus:border-[#F5D76E] focus:outline-none focus:ring-2 focus:ring-[#F5D76E]/30"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs text-red-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F5D76E] mb-2"
                  >
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder-[#B8B8B8]/50 transition focus:border-[#F5D76E] focus:outline-none focus:ring-2 focus:ring-[#F5D76E]/30"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F5D76E] mb-2"
                  >
                    Phone Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={values.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full rounded-xl border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder-[#B8B8B8]/50 transition focus:border-[#F5D76E] focus:outline-none focus:ring-2 focus:ring-[#F5D76E]/30"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs text-red-400">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="companyName"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F5D76E] mb-2"
                  >
                    Company Name
                  </label>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    value={values.companyName}
                    onChange={handleChange}
                    placeholder="Your business or brand name"
                    className="w-full rounded-xl border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder-[#B8B8B8]/50 transition focus:border-[#F5D76E] focus:outline-none focus:ring-2 focus:ring-[#F5D76E]/30"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="serviceRequired"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#F5D76E] mb-2"
                >
                  Service Required <span className="text-red-400">*</span>
                </label>
                <select
                  id="serviceRequired"
                  name="serviceRequired"
                  required
                  value={values.serviceRequired}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white transition focus:border-[#F5D76E] focus:outline-none focus:ring-2 focus:ring-[#F5D76E]/30"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-[#121212] text-white">
                      {option}
                    </option>
                  ))}
                </select>
                {errors.serviceRequired && (
                  <p role="alert" className="mt-1.5 text-xs text-red-400">
                    {errors.serviceRequired}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#F5D76E] mb-2"
                >
                  Message <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Tell us about your business, goals, and timeline..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full rounded-xl border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder-[#B8B8B8]/50 transition focus:border-[#F5D76E] focus:outline-none focus:ring-2 focus:ring-[#F5D76E]/30 resize-y"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-200"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 text-amber-400 mt-0.5" />
                  <span>{statusMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-gradient px-8 py-4 text-sm sm:text-base font-bold text-[#080808] shadow-gold transition-all duration-300 hover:shadow-gold-strong hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{status === 'submitting' ? 'Sending Inquiry...' : 'Submit Inquiry'}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

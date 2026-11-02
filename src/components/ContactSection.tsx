import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, Send, Check, Copy, ArrowUpRight, RotateCcw } from 'lucide-react';
import { STUDIO_CONFIG, SERVICES_LIST } from '@/src/config/siteConfig';
import { Button } from '@/src/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/src/components/ui/dialog';

interface ContactSectionProps {
  selectedService?: string;
}

interface FormValues {
  name: string;
  businessName: string;
  email: string;
  projectType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedService,
}) => {
  const [formValues, setFormValues] = useState<FormValues>({
    name: '',
    businessName: '',
    email: '',
    projectType: 'Website Design & Development',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [dmModalOpen, setDmModalOpen] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setFormValues((prev) => ({ ...prev, projectType: selectedService }));
      setIsSubmitted(false);
    }
  }, [selectedService]);

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!formValues.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formValues.email.trim() || !emailPattern.test(formValues.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formValues.projectType.trim()) {
      nextErrors.projectType = 'Please select a project type.';
    }
    if (!formValues.message.trim() || formValues.message.trim().length < 10) {
      nextErrors.message = 'Please share a few details about your project (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
    }
  };

  const formattedBrief = [
    `Project Enquiry — ${STUDIO_CONFIG.brandName}`,
    `Name: ${formValues.name.trim()}`,
    `Business: ${formValues.businessName.trim() || 'Not specified'}`,
    `Email: ${formValues.email.trim()}`,
    `Project Type: ${formValues.projectType}`,
    `Vision / Message: ${formValues.message.trim()}`,
  ].join('\n');

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleSendDmClick = () => {
    if (STUDIO_CONFIG.instagramIsPlaceholder) {
      setDmModalOpen(true);
    } else {
      window.open(STUDIO_CONFIG.instagramUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="text-xs tracking-[0.2em] text-[hsl(var(--muted-foreground))] font-medium tabular-nums">
              05 / START A CONVERSATION
            </div>

            <h2
              id="contact-heading"
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[82px] font-normal leading-[0.98] tracking-[-0.02em] text-white"
              style={{ textWrap: 'balance' }}
            >
              Have an idea?{' '}
              <span className="block mt-1 italic text-white/70">
                Let's make it happen.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[hsl(var(--muted-foreground))] leading-relaxed max-w-xl">
              Tell us what you're building. We'd love to understand your vision
              and explore how we can bring it to life.
            </p>

            {/* Primary Direct Contact CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Button variant="default" size="lg" asChild>
                <a href={STUDIO_CONFIG.phoneHref} aria-label="Call Nexbot at 9016564885">
                  <PhoneCall className="h-4 w-4" />
                  <span>Call Nexbot</span>
                </a>
              </Button>

              <Button
                variant="glass"
                size="lg"
                type="button"
                onClick={handleSendDmClick}
              >
                <Send className="h-4 w-4 text-white/80" />
                <span>Send a DM</span>
              </Button>
            </div>

            {/* Direct Phone Details Block */}
            <div className="pt-8 border-t border-white/15 space-y-5">
              <div>
                <div className="text-xs tracking-[0.18em] text-white/50">
                  DIRECT VOICE CALL ONLY
                </div>
                <a
                  href={STUDIO_CONFIG.phoneHref}
                  className="mt-2 inline-flex items-center gap-3 font-display text-3xl sm:text-4xl text-white hover:text-white/80 transition-colors tabular-nums"
                >
                  <span>{STUDIO_CONFIG.phoneRaw}</span>
                  <ArrowUpRight className="h-5 w-5 text-white/50" />
                </a>
                <p className="mt-1.5 text-xs text-[hsl(var(--muted-foreground))]">
                  Direct telephone line for project enquiries and consultations.
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="text-xs tracking-[0.18em] text-white/50">
                  SOCIAL MEDIA DIRECT MESSAGE
                </div>
                <div className="mt-2 flex items-center justify-between gap-4">
                  <span className="text-sm text-white/85">
                    Reach out via Instagram Direct Message to discuss your project scope.
                  </span>
                  <button
                    type="button"
                    onClick={handleSendDmClick}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-white underline underline-offset-4 hover:text-white/80 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Send a DM</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Project Enquiry Brief Form */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="liquid-glass rounded-2xl p-6 sm:p-9">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-white/10 pb-4">
                    <h3 className="font-display text-2xl sm:text-3xl text-white font-normal">
                      Project Enquiry Brief
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[hsl(var(--muted-foreground))]">
                      Outline your project details below to prepare a structured brief, or contact Nexbot directly by phone or DM.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs tracking-[0.14em] text-white/75 mb-2"
                      >
                        NAME *
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        value={formValues.name}
                        onChange={(e) => {
                          setFormValues((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your full name"
                        className="w-full rounded-lg border border-[hsl(var(--input))] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-amber-300">{errors.name}</p>
                      )}
                    </div>

                    {/* Business Name */}
                    <div>
                      <label
                        htmlFor="enquiry-business"
                        className="block text-xs tracking-[0.14em] text-white/75 mb-2"
                      >
                        BUSINESS NAME
                      </label>
                      <input
                        id="enquiry-business"
                        type="text"
                        value={formValues.businessName}
                        onChange={(e) =>
                          setFormValues((prev) => ({
                            ...prev,
                            businessName: e.target.value,
                          }))
                        }
                        placeholder="Company or brand name"
                        className="w-full rounded-lg border border-[hsl(var(--input))] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Email */}
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs tracking-[0.14em] text-white/75 mb-2"
                      >
                        EMAIL *
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        value={formValues.email}
                        onChange={(e) => {
                          setFormValues((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@company.com"
                        className="w-full rounded-lg border border-[hsl(var(--input))] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-amber-300">{errors.email}</p>
                      )}
                    </div>

                    {/* Project Type */}
                    <div>
                      <label
                        htmlFor="enquiry-type"
                        className="block text-xs tracking-[0.14em] text-white/75 mb-2"
                      >
                        PROJECT TYPE *
                      </label>
                      <select
                        id="enquiry-type"
                        value={formValues.projectType}
                        onChange={(e) =>
                          setFormValues((prev) => ({
                            ...prev,
                            projectType: e.target.value,
                          }))
                        }
                        className="w-full rounded-lg border border-[hsl(var(--input))] bg-[#002336] px-4 py-3 text-sm text-white focus:border-white/50 focus:outline-none transition-colors"
                      >
                        {SERVICES_LIST.map((s) => (
                          <option key={s.projectTypeValue} value={s.projectTypeValue}>
                            {s.projectTypeValue}
                          </option>
                        ))}
                        <option value="Custom Digital Solution">
                          Custom Digital Solution
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs tracking-[0.14em] text-white/75 mb-2"
                    >
                      MESSAGE *
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      value={formValues.message}
                      onChange={(e) => {
                        setFormValues((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message)
                          setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Tell us about your business goals, timeline, and what you are looking to build..."
                      className="w-full rounded-lg border border-[hsl(var(--input))] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none transition-colors resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-amber-300">{errors.message}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[hsl(var(--muted-foreground))]">
                      Prefer immediate conversation? Call{' '}
                      <a
                        href={STUDIO_CONFIG.phoneHref}
                        className="text-white underline underline-offset-4 hover:text-white/80"
                      >
                        {STUDIO_CONFIG.phoneRaw}
                      </a>
                    </p>

                    <Button type="submit" variant="default" className="w-full sm:w-auto">
                      <span>Prepare Enquiry Brief</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              ) : (
                /* Transparent, Honest Submission State (No fake backend claim) */
                <div className="space-y-6 py-2">
                  <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                    <div>
                      <span className="text-xs tracking-[0.18em] text-emerald-300 font-medium">
                        BRIEF READY FOR DIRECT CONTACT
                      </span>
                      <h3 className="mt-1 font-display text-3xl text-white font-normal">
                        Your project summary is ready.
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-white transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                  </div>

                  <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                    To ensure your enquiry reaches us directly without a third-party form relay, copy your formatted project brief below to send via DM, or call Nexbot directly at{' '}
                    <a
                      href={STUDIO_CONFIG.phoneHref}
                      className="text-white underline underline-offset-4"
                    >
                      {STUDIO_CONFIG.phoneRaw}
                    </a>
                    .
                  </p>

                  <pre className="rounded-xl border border-white/10 bg-[#001826]/90 p-4 text-xs text-white/85 font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto">
                    {formattedBrief}
                  </pre>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                    <Button
                      type="button"
                      variant="default"
                      onClick={handleCopyBrief}
                      className="flex-1"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>Brief Copied to Clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </Button>

                    <Button variant="glass" asChild className="flex-1">
                      <a href={STUDIO_CONFIG.phoneHref}>
                        <PhoneCall className="h-4 w-4" />
                        <span>Call Nexbot ({STUDIO_CONFIG.phoneRaw})</span>
                      </a>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Configurable Social DM Modal */}
      <Dialog open={dmModalOpen} onOpenChange={setDmModalOpen}>
        <DialogContent className="max-w-lg bg-[#001f30] border-white/15 text-white">
          <DialogHeader>
            <div className="text-xs tracking-[0.18em] text-white/55">
              SOCIAL MEDIA DIRECT MESSAGE
            </div>
            <DialogTitle className="mt-1">Connect with Nexbot</DialogTitle>
            <DialogDescription className="pt-2">
              The Instagram DM link is configured via <code className="text-white/90 font-mono text-xs">STUDIO_CONFIG.instagramUrl</code> in <code className="text-white/90 font-mono text-xs">src/config/siteConfig.ts</code>. You can open Instagram below or call Nexbot directly.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-white/10">
            <Button variant="default" asChild className="flex-1">
              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Send className="h-4 w-4" />
                <span>Open Instagram</span>
              </a>
            </Button>
            <Button variant="glass" asChild className="flex-1">
              <a href={STUDIO_CONFIG.phoneHref}>
                <PhoneCall className="h-4 w-4" />
                <span>Call {STUDIO_CONFIG.phoneRaw}</span>
              </a>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES_LIST } from '@/src/config/siteConfig';
import { SectionHeader } from '@/src/components/ui/section-header';

interface ServicesSectionProps {
  onSelectService?: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleServiceClick = (serviceName: string) => {
    if (onSelectService) {
      onSelectService(serviceName);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader
          label="02 / WHAT WE DO"
          headline={
            <span id="services-heading">
              From ideas to{' '}
              <span className="italic text-white/72">digital experiences.</span>
            </span>
          }
          supportingText="We combine thoughtful design and technology to build digital solutions that serve real business needs."
        />

        {/* Editorial Interactive Service Rows */}
        <div className="mt-16 sm:mt-20 border-t border-white/15">
          {SERVICES_LIST.map((service, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => handleServiceClick(service.projectTypeValue)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleServiceClick(service.projectTypeValue);
                  }
                }}
                aria-label={`${service.title} — Enquire about this service`}
                className="group relative border-b border-white/15 py-9 sm:py-12 lg:py-14 transition-colors duration-200 hover:bg-white/[0.025] px-2 sm:px-6 -mx-2 sm:-mx-6 rounded-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start lg:items-center">
                  {/* Index Number */}
                  <div className="lg:col-span-2 flex items-center justify-between lg:justify-start">
                    <span className="font-mono text-sm sm:text-base tracking-[0.16em] text-white/50 group-hover:text-white transition-colors tabular-nums">
                      {service.number}
                    </span>
                    <span className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/80 group-hover:bg-white group-hover:text-[#002b42] transition-all duration-200">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* Large Editorial Service Title */}
                  <div className="lg:col-span-5">
                    <h3 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-normal text-white tracking-tight leading-[1.08] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">
                      {service.title}
                    </h3>
                  </div>

                  {/* Description & Capabilities */}
                  <div className="lg:col-span-4 space-y-3">
                    <p className="text-sm sm:text-base text-[hsl(var(--muted-foreground))] leading-relaxed group-hover:text-white/85 transition-colors">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-white/55">
                      {service.capabilities.map((cap, idx) => (
                        <React.Fragment key={cap}>
                          <span>{cap}</span>
                          {idx < service.capabilities.length - 1 && (
                            <span aria-hidden="true" className="text-white/30">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Elegant Desktop Arrow Indicator */}
                  <div className="hidden lg:flex lg:col-span-1 justify-end">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-200 ${
                        isHovered
                          ? 'border-white bg-white text-[#002b42] scale-105'
                          : 'border-white/15 bg-white/[0.02] text-white/75'
                      }`}
                    >
                      <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

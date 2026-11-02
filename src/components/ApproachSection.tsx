import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STAGES } from '@/src/config/siteConfig';
import { SectionHeader } from '@/src/components/ui/section-header';

export const ApproachSection: React.FC = () => {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="relative py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader
          label="03 / OUR PROCESS"
          headline={
            <span id="approach-heading">
              Good work begins with{' '}
              <span className="italic text-white/72">understanding.</span>
            </span>
          }
        />

        {/* Desktop Horizontal Process Layout / Mobile Vertical Layout */}
        <div className="mt-16 sm:mt-24 relative">
          {/* Desktop Connecting Hairline */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-0 right-0 h-[1px] bg-white/15"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8">
            {PROCESS_STAGES.map((stage, index) => (
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex flex-col pt-0 lg:pt-12 border-t border-white/15 lg:border-t-0"
              >
                {/* Stage Node Index */}
                <div className="lg:absolute lg:top-0 lg:left-0 inline-flex items-center gap-3 pt-6 lg:pt-0">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[hsl(201,100%,13%)] border border-white/25 font-mono text-xs tracking-[0.15em] text-white tabular-nums">
                    {stage.number}
                  </span>
                  <span className="text-xs tracking-[0.2em] text-white/45 lg:hidden">
                    STAGE {stage.number}
                  </span>
                </div>

                <div className="mt-5 lg:mt-6 pr-2">
                  <h3 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[hsl(var(--muted-foreground))] leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

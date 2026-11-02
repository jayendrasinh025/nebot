import React from 'react';
import { motion } from 'framer-motion';
import { STUDIO_CONFIG } from '@/src/config/siteConfig';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Section Label & Positioning */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-6"
          >
            <div className="text-xs tracking-[0.2em] text-[hsl(var(--muted-foreground))] font-medium tabular-nums">
              04 / THE STUDIO
            </div>

            <div className="pt-2 border-t border-white/15 space-y-2">
              <div className="font-display text-2xl text-white">
                {STUDIO_CONFIG.displayLogo}
              </div>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                {STUDIO_CONFIG.tagline}
              </p>
              <p className="text-xs tracking-[0.14em] text-white/50 pt-1">
                DIGITAL EXPERIENCE & TECHNOLOGY STUDIO · INDIA
              </p>
            </div>
          </motion.div>

          {/* Right Column: Editorial Statement & Authentic Studio Description */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 space-y-10"
          >
            <h2
              id="about-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-normal leading-[1.04] tracking-[-0.015em] text-white"
              style={{ textWrap: 'balance' }}
            >
              We believe every business deserves a{' '}
              <span className="italic text-white/72">
                meaningful digital presence.
              </span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-white/15 text-base sm:text-lg text-[hsl(var(--muted-foreground))] leading-relaxed">
              <p className="text-white/90">
                Nexbot Solutions is a digital studio focused on helping
                businesses turn ideas into practical, engaging and thoughtfully
                designed digital experiences.
              </p>
              <p>
                We bring together design, technology and business understanding
                to create websites and digital solutions that are built with
                purpose.
              </p>
            </div>

            {/* Studio Principles (Unboxed Editorial Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div>
                <span className="font-mono text-xs text-white/45 tabular-nums">
                  01
                </span>
                <h3 className="mt-2 font-display text-2xl text-white font-normal">
                  Thoughtful Design
                </h3>
                <p className="mt-1.5 text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                  Clear visual hierarchy and intentional interfaces tailored to
                  each brand's identity.
                </p>
              </div>

              <div>
                <span className="font-mono text-xs text-white/45 tabular-nums">
                  02
                </span>
                <h3 className="mt-2 font-display text-2xl text-white font-normal">
                  Modern Technology
                </h3>
                <p className="mt-1.5 text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                  Responsive, performant web architecture engineered for
                  reliability across devices.
                </p>
              </div>

              <div>
                <span className="font-mono text-xs text-white/45 tabular-nums">
                  03
                </span>
                <h3 className="mt-2 font-display text-2xl text-white font-normal">
                  Built for Business
                </h3>
                <p className="mt-1.5 text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                  Practical digital solutions focused on clarity, enquiries and
                  real-world usability.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

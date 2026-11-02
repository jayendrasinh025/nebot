import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, MessageSquare } from 'lucide-react';
import { Button } from '@/src/components/ui/button';

const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4';

export const Hero: React.FC = () => {
  const [videoFailed, setVideoFailed] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[hsl(201,100%,13%)] pt-24 sm:pt-28 pb-8 sm:pb-10 px-5 sm:px-6 lg:px-8"
    >
      {/* Fullscreen Background Video — sharp, full opacity, no blur or heavy dark overlay */}
      {!videoFailed ? (
        <video
          src={HERO_VIDEO_URL}
          autoPlay
          loop
          muted
          playsInline
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-100 z-0"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 w-full h-full z-0 bg-[hsl(201,100%,13%)]"
        />
      )}

      {/* Subtle bottom-only transition fade into the next section, keeping video center bright and clear */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 z-[1] bg-gradient-to-t from-[hsl(201,100%,13%)] via-[hsl(201,100%,13%)]/40 to-transparent pointer-events-none"
      />

      {/* Main Hero Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] flex-1 flex flex-col items-center justify-between text-center pt-6 sm:pt-10 pb-6">
        {/* Top / Center Editorial Block: Kicker, Headline, Description */}
        <div className="my-auto flex flex-col items-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 sm:mb-6 flex items-center gap-2.5 text-xs sm:text-sm tracking-[0.18em] text-white/85 font-normal drop-shadow-[0_1px_8px_rgba(0,18,30,0.45)]"
          >
            <span>NEXBOT SOLUTIONS</span>
            <span aria-hidden="true">·</span>
            <span className="text-white/70">INDIA</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-normal text-[48px] sm:text-[72px] lg:text-[112px] leading-[0.95] tracking-[-0.02em] text-white max-w-[1100px] mx-auto drop-shadow-[0_2px_20px_rgba(0,16,28,0.45)]"
            style={{ textWrap: 'balance' }}
          >
            Digital experiences.{' '}
            <span className="block mt-1.5 sm:mt-2 text-white/80 italic font-normal">
              Built to move you forward.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 sm:mt-8 max-w-[640px] px-2 sm:px-0 text-base sm:text-lg md:text-[19px] text-white/85 leading-[1.65] font-normal drop-shadow-[0_1px_12px_rgba(0,16,28,0.5)]"
          >
            We transform ambitious ideas into powerful digital experiences through
            thoughtful design, modern technology and intelligent solutions.
          </motion.p>

          {/* Lower CTA Stack — 48–60px spacing below description, stacked vertically with 16px gap */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 sm:mt-[56px] flex flex-col items-center justify-center gap-4 w-full max-w-[320px] sm:max-w-none px-2 sm:px-0"
          >
            <Button
              variant="default"
              size="lg"
              onClick={() => scrollToSection('work')}
              className="w-full sm:w-auto sm:min-w-[240px]"
            >
              <span>Explore Our Work</span>
              <ArrowDownRight className="h-4 w-4" />
            </Button>

            <Button
              variant="glass"
              size="lg"
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto sm:min-w-[240px]"
            >
              <span>Let's Talk</span>
              <MessageSquare className="h-4 w-4 text-white/80" />
            </Button>
          </motion.div>
        </div>

        {/* Bottom Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="relative z-10 mx-auto flex flex-col items-center pt-8 sm:pt-10"
        >
          <button
            type="button"
            onClick={() => scrollToSection('work')}
            className="group flex flex-col items-center gap-3 text-[11px] tracking-[0.26em] text-white/75 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm drop-shadow-[0_1px_6px_rgba(0,16,28,0.5)]"
          >
            <span>SCROLL TO EXPLORE</span>
            <span className="relative h-9 sm:h-10 w-[1px] overflow-hidden bg-white/25">
              <motion.span
                animate={{ y: ['-100%', '100%'] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 h-1/2 w-full bg-gradient-to-b from-transparent via-white to-transparent"
              />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

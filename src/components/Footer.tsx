import React from 'react';
import { ArrowUpRight, PhoneCall } from 'lucide-react';
import { NAV_LINKS, STUDIO_CONFIG } from '@/src/config/siteConfig';

interface FooterProps {
  activePage?: 'home' | 'privacy';
  onNavigateHome?: (targetSection?: string) => void;
  onNavigatePrivacy?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  activePage = 'home',
  onNavigateHome,
  onNavigatePrivacy,
}) => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const id = href.replace('#', '');
    if (activePage !== 'home' && onNavigateHome) {
      onNavigateHome(id);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrivacyClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onNavigatePrivacy) {
      onNavigatePrivacy();
    }
  };

  return (
    <footer className="relative border-t border-white/15 bg-[#001e2f] px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="/#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="inline-block font-display text-3xl sm:text-4xl text-white tracking-tight"
            >
              {STUDIO_CONFIG.displayLogo}
            </a>
            <p className="text-sm sm:text-base text-[hsl(var(--muted-foreground))] max-w-sm">
              {STUDIO_CONFIG.tagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs tracking-[0.18em] text-white/45">
              NAVIGATION
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/privacy-policy"
                  onClick={handlePrivacyClick}
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs tracking-[0.18em] text-white/45">
              DIRECT CONTACT
            </div>
            <div className="flex flex-col space-y-2 text-sm">
              <a
                href={STUDIO_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 text-white hover:text-white/80 transition-colors tabular-nums"
              >
                <PhoneCall className="h-3.5 w-3.5 text-white/60" />
                <span>{STUDIO_CONFIG.phoneRaw}</span>
              </a>
              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/75 hover:text-white transition-colors"
              >
                <span>Instagram DM</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-white/50" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Editorial Closing Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[hsl(var(--muted-foreground))]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>
              © {currentYear} {STUDIO_CONFIG.brandName}. All rights reserved.
            </p>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <a
              href="/privacy-policy"
              onClick={handlePrivacyClick}
              className="text-white/75 hover:text-white underline underline-offset-4 transition-colors"
            >
              Privacy Policy
            </a>
          </div>
          <p className="text-white/70 font-display text-sm tracking-wide italic">
            Designed with intention. Built with purpose.
          </p>
        </div>
      </div>
    </footer>
  );
};

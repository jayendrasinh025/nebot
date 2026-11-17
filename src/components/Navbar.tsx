import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, STUDIO_CONFIG } from '@/src/config/siteConfig';
import { Button } from '@/src/components/ui/button';
import { cn } from '@/src/lib/utils';

interface NavbarProps {
  activePage?: 'home' | 'privacy';
  onNavigateHome?: (targetSection?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage = 'home',
  onNavigateHome,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);

      if (activePage !== 'home') {
        setActiveSection('');
        return;
      }

      const sections = ['home', 'work', 'services', 'about', 'contact'];
      const scrollPosition = window.scrollY + 240;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(`#${sectionId}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  const scrollToTarget = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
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

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8 pt-3 sm:pt-5 pointer-events-none">
      <div
        className={cn(
          'mx-auto max-w-[1280px] pointer-events-auto rounded-full px-5 sm:px-7 h-14 sm:h-16 flex items-center justify-between gap-8 transition-all duration-300',
          isScrolled ? 'liquid-glass-nav' : 'liquid-glass'
        )}
      >
        {/* Zone 1: Brand Title (single text element, one line) */}
        <a
          href="/#home"
          onClick={(e) => scrollToTarget(e, '#home')}
          className="font-display text-2xl sm:text-[26px] tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-sm"
          aria-label="NEXBOT Solutions Home"
        >
          {STUDIO_CONFIG.displayLogo}
        </a>

        {/* Zone 2: Centered Navigation Links (clean typography, subtle hover underline) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => scrollToTarget(e, item.href)}
                className={cn(
                  'relative py-1 text-sm font-normal transition-colors duration-200 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-white after:transition-all after:duration-200',
                  isActive
                    ? 'text-white after:w-full'
                    : 'text-white/72 hover:text-white after:w-0 hover:after:w-full'
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="default"
            size="sm"
            onClick={(e) => scrollToTarget(e, '#contact')}
            className="hidden md:inline-flex h-10 px-5 text-xs font-medium"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden mx-auto mt-2 max-w-[1280px] pointer-events-auto liquid-glass-nav rounded-2xl p-6 border border-white/15"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => scrollToTarget(e, item.href)}
                  className={cn(
                    'flex items-center justify-between py-3 px-2 rounded-lg text-lg font-display tracking-wide transition-colors',
                    activeSection === item.href
                      ? 'text-white bg-white/[0.06]'
                      : 'text-white/75 hover:text-white hover:bg-white/[0.04]'
                  )}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-white/40" />
                </a>
              ))}
              <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
                <Button
                  variant="default"
                  onClick={(e) => scrollToTarget(e, '#contact')}
                  className="w-full justify-center"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

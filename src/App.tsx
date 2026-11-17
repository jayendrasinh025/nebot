/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from '@/src/components/Navbar';
import { Hero } from '@/src/components/Hero';
import { SelectedWork } from '@/src/components/SelectedWork';
import { ServicesSection } from '@/src/components/ServicesSection';
import { ApproachSection } from '@/src/components/ApproachSection';
import { AboutSection } from '@/src/components/AboutSection';
import { ContactSection } from '@/src/components/ContactSection';
import { Footer } from '@/src/components/Footer';
import { PrivacyPolicyPage } from '@/src/components/PrivacyPolicyPage';

type ActivePage = 'home' | 'privacy';

function getPageFromLocation(): ActivePage {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (
    path === '/privacy-policy' ||
    path === '/privacy' ||
    hash === '#privacy-policy'
  ) {
    return 'privacy';
  }
  return 'home';
}

export default function App() {
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );
  const [activePage, setActivePage] = useState<ActivePage>(() =>
    getPageFromLocation()
  );

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getPageFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (activePage === 'privacy') {
      document.title = 'Privacy Policy | Nexbot Solutions';
    } else {
      document.title =
        'Nexbot Solutions | Digital Experiences & Web Development';
    }
  }, [activePage]);

  const navigateToPrivacy = useCallback(() => {
    if (window.location.pathname !== '/privacy-policy') {
      window.history.pushState({}, '', '/privacy-policy');
    }
    setActivePage('privacy');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateToHome = useCallback((targetSection?: string) => {
    const nextUrl = targetSection && targetSection !== 'home' ? `/#${targetSection}` : '/';
    window.history.pushState({}, '', nextUrl);
    setActivePage('home');

    setTimeout(() => {
      if (targetSection && targetSection !== 'home') {
        const el = document.getElementById(targetSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 60);
  }, []);

  return (
    <div className="min-h-screen bg-[hsl(201,100%,13%)] text-white selection:bg-white selection:text-[#002b42]">
      <Navbar activePage={activePage} onNavigateHome={navigateToHome} />
      <main>
        {activePage === 'privacy' ? (
          <PrivacyPolicyPage onBackHome={navigateToHome} />
        ) : (
          <>
            <Hero />
            <SelectedWork />
            <ServicesSection onSelectService={setSelectedService} />
            <ApproachSection />
            <AboutSection />
            <ContactSection selectedService={selectedService} />
          </>
        )}
      </main>
      <Footer
        activePage={activePage}
        onNavigateHome={navigateToHome}
        onNavigatePrivacy={navigateToPrivacy}
      />
    </div>
  );
}

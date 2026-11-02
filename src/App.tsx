/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from '@/src/components/Navbar';
import { Hero } from '@/src/components/Hero';
import { SelectedWork } from '@/src/components/SelectedWork';
import { ServicesSection } from '@/src/components/ServicesSection';
import { ApproachSection } from '@/src/components/ApproachSection';
import { AboutSection } from '@/src/components/AboutSection';
import { ContactSection } from '@/src/components/ContactSection';
import { Footer } from '@/src/components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );

  return (
    <div className="min-h-screen bg-[hsl(201,100%,13%)] text-white selection:bg-white selection:text-[#002b42]">
      <Navbar />
      <main>
        <Hero />
        <SelectedWork />
        <ServicesSection onSelectService={setSelectedService} />
        <ApproachSection />
        <AboutSection />
        <ContactSection selectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}

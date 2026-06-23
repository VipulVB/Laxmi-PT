/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import WhyUs from './components/WhyUs';
import CBSEDept from './components/CBSEDept';
import JEEFoundation from './components/JEEFoundation';
import TeachingApproach from './components/TeachingApproach';
import ConfidenceSection from './components/ConfidenceSection';
import Courses from './components/Courses';
import EnquiryForm from './components/EnquiryForm';
import Footer from './components/Footer';
import BackgroundDecorations from './components/BackgroundDecorations';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-beige selection:bg-brand-gold selection:text-brand-navy relative font-sans overflow-x-hidden antialiased">
      {/* Moving background decorative elements */}
      <BackgroundDecorations />

      {/* Sticky Premium Header navigation */}
      <Header />

      {/* Main Container Layout */}
      <main id="main-content-flow">
        {/* Dark Royal-Navy Entrance featuring the interactive custom simulator */}
        <Hero />

        {/* Overlapping High-End Trust stats stripe */}
        <Stats />

        {/* Dynamic parents features grid */}
        <WhyUs />

        {/* Class reading checklist and PYQs core workflows */}
        <CBSEDept />

        {/* Foundation curricula pathways (JEE, NEET, Olympiads) */}
        <JEEFoundation />

        {/* Diagnostic assessment timeline milestones */}
        <TeachingApproach />

        {/* Emotional assurance center for parents */}
        <ConfidenceSection />

        {/* Specialized courses catalog with real-time seat states */}
        <Courses />

        {/* Local CRM enquiry dispatcher & communication channels */}
        <EnquiryForm />
      </main>

      {/* Premium floating WhatsApp action button */}
      <FloatingWhatsApp />

      {/* Structured educational citation footer */}
      <Footer />
    </div>
  );
}


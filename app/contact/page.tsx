'use client';
import React, { useState } from 'react';
import Header from '@/app/components/Header';
import Contact from '@/app/components/Contact';

export default function ContactPage() {
  const [activeSection, setActiveSection] = useState('contact');

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'home') {
      // Navigate to home page
      window.location.href = '/';
    }
    setActiveSection(sectionId);
  };

  return (
    <main className="min-h-screen bg-gray-900">
      <Header
        activeSection={activeSection}
        onSectionClick={scrollToSection}
      />
      <div className="pt-20"> {/* Add padding to account for fixed header */}
        <Contact />
      </div>
    </main>
  );
}
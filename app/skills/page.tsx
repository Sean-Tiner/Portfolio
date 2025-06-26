'use client';
import React, { useState } from 'react';
import Header from '@/app/components/Header';
import Skills from '@/app/components/Skills';

export default function SkillsPage() {
  const [activeSection, setActiveSection] = useState('skills');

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
        <Skills />
      </div>
    </main>
  );
}
'use client';
import React, { useState } from 'react';
import Header from '@/app/components/Header';
import Projects from '@/app/components/Projects';

export default function ProjectsPage() {
  const [activeSection, setActiveSection] = useState('projects');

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
        <Projects />
      </div>
    </main>
  );
}
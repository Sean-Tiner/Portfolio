'use client';
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setActiveSection(sectionId);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      // Since we only have the home section now, always set to home when scrolling
      if (scrollPosition < 100) {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-gray-900 dark:bg-gray-900 transition-colors duration-500">
      <Header
        activeSection={activeSection}
        onSectionClick={scrollToSection}
      />
      
      <div id="home">
        <Hero onScrollToSection={scrollToSection} />
      </div>

      <footer className="bg-black text-center py-8">
        <p className="text-gray-400">
          © 2025 Stephen Ochieng. Built with Next.js and TypeScript.
        </p>
      </footer>
    </main>
  );
}
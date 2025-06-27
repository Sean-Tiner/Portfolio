'use client';
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';

export default function Home() {
  // Simple scroll to top function for Hero component if needed
  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 dark:bg-gray-900 transition-colors duration-500">
      <Header />
      
      <div id="home" className="pt-16"> {/* Add padding for fixed header */}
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
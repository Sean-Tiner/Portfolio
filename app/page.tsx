'use client';

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ProfileSection from './components/ProfileSection';


export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

  // Function to scroll to a section
  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setActiveSection(sectionId);
  };

  // Track which section is currently visible
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop) {
          setActiveSection(section);
          break;
        }
        if (scrollPosition < 100) {
          setActiveSection('home');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-gray-900">
      <Header 
        activeSection={activeSection} 
        onSectionClick={scrollToSection} 
      />

      <div className="pt-6">
        <ProfileSection />
      </div>

      <div id="home"></div>
      
      <div id="home">
        <Hero onScrollToSection={scrollToSection} />
      </div>
      
      <About />
      <Skills />
      <Projects />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-black text-center py-8">
        <p className="text-gray-400">
          © 2025 Your Name. Built with Next.js and TypeScript.
        </p>
      </footer>
    </main>
  );

   
}
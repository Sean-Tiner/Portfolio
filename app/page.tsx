'use client';

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
//import ProfileSection from './components/ProfileSection';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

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
    <main className="min-h-screen bg-gray-900 dark:bg-gray-900 transition-colors duration-500">
      <Header
        activeSection={activeSection}
        onSectionClick={scrollToSection}
      />

      {/* <section className="bg-gradient-to-b from-gray-900 via-gray-800 to-transparent py-16">
        <ProfileSection />
      </section> */}


      <div id="home">
        <Hero onScrollToSection={scrollToSection} />
      </div>

      <About />
      <Skills />
      <Projects />
      <Contact />

      <footer className="bg-black text-center py-8">
        <p className="text-gray-400">
          © 2025 Stephen Ochieng. Built with Next.js and TypeScript.
        </p>
      </footer>
    </main>
  );
}

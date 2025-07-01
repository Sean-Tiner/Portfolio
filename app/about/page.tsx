'use client';
import React from 'react';
import Header from '@/app/components/Header';
import About from '@/app/components/About';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-900">
      <Header />
      <div className="pt-20"> {/* Add padding to account for fixed header */}
        <About />
      </div>
    </main>
  );
}
'use client';
import React from 'react';
import Header from '@/app/components/Header';
import Contact from '@/app/components/Contact';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-900">
      <Header />
      <div className="pt-20"> {/* Add padding to account for fixed header */}
        <Contact />
      </div>
    </main>
  );
}
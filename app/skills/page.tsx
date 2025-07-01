'use client';
import React from 'react';
import Header from '@/app/components/Header';
import Skills from '@/app/components/Skills';

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-gray-900">
      <Header />
      <div className="pt-20"> {/* Add padding to account for fixed header */}
        <Skills />
      </div>
    </main>
  );
}
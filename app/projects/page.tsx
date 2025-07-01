'use client';
import React from 'react';
import Header from '@/app/components/Header';
import Projects from '@/app/components/Projects';

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-gray-900">
      <Header />
      <div className="pt-20"> {/* Add padding to account for fixed header */}
        <Projects />
      </div>
    </main>
  );
}
// Hero.tsx (Fixed and Cleaned)
'use client';

import React from 'react';
import { ChevronDown, Download, ExternalLink } from 'lucide-react';
import { personalInfo } from '@/app/data/personal';
import ProfileSection from './ProfileSection';

interface HeroProps {
  onScrollToSection: (section: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onScrollToSection }) => {
  return (
    <section className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-gray-100 via-purple-100 to-violet-200 dark:from-gray-900 dark:via-purple-900 dark:to-violet-900 transition-colors duration-500">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-400 dark:bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-300 dark:bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-blue-300 dark:bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-6xl w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="w-full md:w-1/3 flex justify-center">
            <ProfileSection />
          </div>

          <div className="w-full md:w-2/3 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-black via-purple-700 to-purple-500 dark:from-white dark:via-purple-200 dark:to-purple-400 bg-clip-text text-transparent">
                {personalInfo.name}
              </span>
            </h1>

            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-700 dark:text-gray-200 mb-4">
              {personalInfo.title}
            </h2>

            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              {personalInfo.tagline}
            </p>

            <p className="text-base sm:text-lg text-purple-800 dark:text-purple-300 font-medium mb-6">
              {personalInfo.bio}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start md:items-center justify-center md:justify-start mb-8">
              <button
                onClick={() => onScrollToSection('projects')}
                className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25"
              >
                View My Work
                <ExternalLink className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={personalInfo.resumeUrl}
                download
                className="group px-8 py-4 border-2 border-purple-500 text-purple-600 dark:text-purple-400 dark:border-purple-400 font-semibold rounded-lg hover:bg-purple-500 hover:text-white transition-all duration-300 transform hover:scale-105"
              >
                Download Resume
                <Download className="inline-block ml-2 w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </a>
            </div>

            <button
              onClick={() => onScrollToSection('about')}
              className="animate-bounce text-purple-600 dark:text-purple-300 hover:text-white transition-colors"
              aria-label="Scroll to about section"
            >
              <ChevronDown size={32} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

'use client';

import React from 'react';
import { Code, Zap, Users, Target } from 'lucide-react';
import { personalInfo } from '@/app/data/personal';

const About: React.FC = () => {
  const highlights = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Clean Code",
      description: "Writing maintainable, scalable code with best practices"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Performance",
      description: "Optimizing applications for speed and efficiency"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Collaboration",
      description: "Working effectively in team environments"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Problem Solving",
      description: "Finding creative solutions to complex challenges"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Photo placeholder and stats */}
          <div className="space-y-8">
            {/* Profile photo placeholder */}
            <div className="w-64 h-64 mx-auto lg:mx-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <div className="w-60 h-60 bg-gray-700 rounded-full flex items-center justify-center">
                <span className="text-4xl text-gray-400">👨‍💻</span>
              </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-4 text-center lg:text-left">
              <div className="bg-gray-700 p-4 rounded-lg">
                <div className="text-2xl font-bold text-purple-400">2+</div>
                <div className="text-gray-300">Years Experience</div>
              </div>
              <div className="bg-gray-700 p-4 rounded-lg">
                <div className="text-2xl font-bold text-purple-400">10+</div>
                <div className="text-gray-300">Technologies</div>
              </div>
            </div>
          </div>

          {/* Right side - Bio and highlights */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-4">
                My Story
              </h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                {personalInfo.bio}
              </p>
              <p className="text-gray-300 leading-relaxed">
                I specialize in creating full-stack applications using modern technologies 
                like TypeScript, React, Next.js, and AdonisJS. My experience with Docker 
                and Kubernetes allows me to deploy scalable, production-ready applications.
              </p>
            </div>

            {/* Highlights grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="bg-gray-700 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <div className="text-purple-400 mr-3">{highlight.icon}</div>
                    <h4 className="font-semibold text-white">{highlight.title}</h4>
                  </div>
                  <p className="text-gray-400 text-sm">{highlight.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
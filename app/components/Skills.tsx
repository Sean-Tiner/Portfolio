'use client';

import React from 'react';
import { skills } from '@/app/data/skills';
import { Skill } from '@/types';

const Skills: React.FC = () => {
  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  // Category display names and colors
  const categoryInfo = {
    frontend: { name: 'Frontend', color: 'from-blue-400 to-blue-600' },
    backend: { name: 'Backend', color: 'from-green-400 to-green-600' },
    tools: { name: 'Tools & DevOps', color: 'from-purple-400 to-purple-600' },
    database: { name: 'Databases', color: 'from-orange-400 to-orange-600' }
  };

  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Here are the technologies and tools I work with to bring ideas to life
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(groupedSkills).map(([category, categorySkills]) => (
            <div key={category} className="bg-gray-800 rounded-lg p-6">
              <h3 className={`text-xl font-semibold mb-6 bg-gradient-to-r ${categoryInfo[category as keyof typeof categoryInfo].color} bg-clip-text text-transparent`}>
                {categoryInfo[category as keyof typeof categoryInfo].name}
              </h3>
              
              <div className="space-y-4">
                {categorySkills.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-white font-medium">{skill.name}</span>
                      
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full bg-gradient-to-r ${categoryInfo[skill.category].color} transition-all duration-1000 ease-out`}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
'use client';

import React from 'react';
import { Code, Zap, Users, Target, Download, Github, Linkedin, Twitter } from 'lucide-react';
//import { personalInfo } from '@/app/data/personal';
import Image from 'next/image';
import Link from 'next/link';


const About: React.FC = () => {
  const highlights = [
    { icon: <Code className="w-6 h-6" />, title: "Clean Code", description: "Writing maintainable, scalable code with best practices" },
    { icon: <Zap className="w-6 h-6" />, title: "Performance", description: "Optimizing applications for speed and efficiency" },
    { icon: <Users className="w-6 h-6" />, title: "Collaboration", description: "Working effectively in team environments" },
    { icon: <Target className="w-6 h-6" />, title: "Problem Solving", description: "Finding creative solutions to complex challenges" },
  ];

  const services = [
    "Frontend Development",
    "Backend Development",
    "Full Stack Solutions",
    "DevOps & Deployment"
  ];

  return (
    <section id="about" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Profile Photo and Quick Stats */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="w-64 h-64 mx-auto lg:mx-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full p-1">
              <div className="w-full h-full rounded-full overflow-hidden">
                <Image
                  src="/images/cvz.jpg"
                  alt="Stephen Ochieng"
                  width={256}
                  height={256}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800 p-4 rounded-lg">
                <div className="text-2xl font-bold text-purple-400">2+</div>
                <div className="text-gray-300">Years Experience</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <div className="text-2xl font-bold text-purple-400">10+</div>
                <div className="text-gray-300">Technologies</div>
              </div>
            </div>

            {/* Resume & Social Links */}
            <div className="flex justify-center lg:justify-start gap-4 mt-6">
              <a href="/resume.pdf" download className="bg-purple-600 px-4 py-2 rounded-full flex items-center gap-2 hover:bg-purple-700">
                <Download size={18} /> Download Resume
              </a>
              <a href="https://github.com/StephenOdhiamboOchieng" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">
                <Github />
              </a>
              <a href="https://www.linkedin.com/in/stephen-ochieng-92a52733a/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">
                <Linkedin />
              </a>
              <a href="https://twitter.com/yourhandle" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">
                <Twitter />
              </a>
            </div>
          </div>

          {/* Right Column: Bio & Highlights */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-4">My Story</h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                I’m an enthusiastic full-stack developer with more than 2 years of practical experience in creating scalable web applications. 
                My path in software development has been fueled by curiosity and a strong passion for tackling challenging problems.
              </p>
              <p className="text-gray-300 leading-relaxed">
                I specialize in creating full-stack applications using modern technologies 
                like TypeScript, React, Next.js, and AdonisJS. My experience with Docker 
                and Kubernetes allows me to deploy scalable, production-ready applications.
                I&apos;m passionate about tech because it offers endless learning and impact opportunities.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="bg-gray-800 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <div className="text-purple-400 mr-3">{highlight.icon}</div>
                    <h4 className="font-semibold">{highlight.title}</h4>
                  </div>
                  <p className="text-gray-400 text-sm">{highlight.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* What I Do Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-center mb-8">What I Do</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {services.map((service, i) => (
              <div key={i} className="bg-gray-800 p-4 rounded-lg text-gray-300 hover:bg-purple-600 hover:text-white transition">
                {service}
              </div>
            ))}
          </div>
        </div>

        {/* Personal Section */}
        <div className="mt-16 text-center max-w-2xl mx-auto">
          <h3 className="text-2xl font-semibold mb-4">When I&apos;m Not Coding</h3>
          <p className="text-gray-300">
            I enjoy cycling, mentoring young developers, and exploring local cafes in Nairobi. A fun fact: I once debugged a production bug using only logs and intuition—before my first cup of coffee!
          </p>
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center">
         <Link href="/#contact" passHref>
  <span className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-full text-lg transition cursor-pointer inline-block">
    Let&apos;s Connect
  </span>
</Link>


        </div>
      </div>
    </section>
  );
};

export default About;

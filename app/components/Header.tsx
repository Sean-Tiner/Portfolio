'use client'; // This tells Next.js this component runs in the browser

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

// Define what props this component accepts
interface HeaderProps {
  activeSection: string;
  onSectionClick: (section: string) => void;
}

// Create the Header component
const Header: React.FC<HeaderProps> = ({ activeSection, onSectionClick }) => {
  // State to track if mobile menu is open
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // List of navigation items
  const navItems = ['home', 'about', 'skills', 'projects', 'contact'];

  return (
    <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-lg z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Portfolio
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => onSectionClick(item)}
                className={`capitalize transition-colors cursor-pointer ${
                  activeSection === item 
                    ? 'text-purple-400' 
                    : 'text-white hover:text-purple-300'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-black/90 backdrop-blur-lg">
          <div className="px-4 py-4 space-y-4">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  onSectionClick(item);
                  setIsMenuOpen(false); // Close menu when item is clicked
                }}
                className="block w-full text-left capitalize text-white hover:text-purple-300 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
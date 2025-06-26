'use client';
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

// Define what props this component accepts
interface HeaderProps {
  activeSection: string;
  onSectionClick: (section: string) => void;
}

// Create the Header component
const Header: React.FC<HeaderProps> = ({ activeSection, onSectionClick }) => {
  // State to track if mobile menu is open
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // List of navigation items with their routes
  const navItems = [
    { name: 'home', route: null }, // home stays on same page
    { name: 'about', route: '/about' },
    { name: 'skills', route: '/skills' },
    { name: 'projects', route: '/projects' },
    { name: 'contact', route: '/contact' }
  ];

  const handleNavClick = (item: typeof navItems[0]) => {
    if (item.name === 'home') {
      // For home, use the existing scroll functionality
      onSectionClick('home');
    }
    // For other items, they'll open in new tabs via Link component
    setIsMenuOpen(false); // Close mobile menu
  };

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
              item.route ? (
                <Link
                  key={item.name}
                  href={item.route}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`capitalize transition-colors cursor-pointer ${
                    activeSection === item.name
                      ? 'text-purple-400'
                      : 'text-white hover:text-purple-300'
                  }`}
                >
                  {item.name}
                </Link>
              ) : (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item)}
                  className={`capitalize transition-colors cursor-pointer ${
                    activeSection === item.name
                      ? 'text-purple-400'
                      : 'text-white hover:text-purple-300'
                  }`}
                >
                  {item.name}
                </button>
              )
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
              item.route ? (
                <Link
                  key={item.name}
                  href={item.route}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-left capitalize text-white hover:text-purple-300 transition-colors"
                >
                  {item.name}
                </Link>
              ) : (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item)}
                  className="block w-full text-left capitalize text-white hover:text-purple-300 transition-colors"
                >
                  {item.name}
                </button>
              )
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
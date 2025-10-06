"use client";

import React, { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = [
    { name: "Design Studio", href: "#studio" },
    { name: "Collections", href: "#collections" },
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gray-900 shadow-xl shadow-indigo-900/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo/Brand Name */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center space-x-2">
              <Sparkles className="h-7 w-7 text-indigo-400" />
              <span className="text-3xl font-extrabold text-white tracking-wider">
                AI-Cloth
              </span>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex md:space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-lg font-medium text-gray-300 hover:text-indigo-400 transition duration-300 py-2 px-3 rounded-lg"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <button className="inline-flex items-center justify-center rounded-full border border-transparent bg-indigo-600 px-5 py-2 text-base font-semibold text-white shadow-lg hover:bg-indigo-700 transition duration-300 transform hover:scale-105 active:scale-95">
              Start Designing
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 transition duration-150"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMenuOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700 transition duration-300"
              >
                {item.name}
              </a>
            ))}
            <button
              onClick={() => setIsMenuOpen(false)}
              className="w-full mt-2 inline-flex items-center justify-center rounded-lg border border-transparent bg-indigo-600 px-4 py-2 text-base font-semibold text-white shadow-md hover:bg-indigo-700 transition duration-300"
            >
              Start Designing
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header

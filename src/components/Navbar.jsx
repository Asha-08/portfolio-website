import React, { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/70 dark:bg-background-dark/70 border-b border-gray-200 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <a
          className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary"
          href="#"
        >
          Amina<span className="text-primary">&lt;/&gt;</span>
        </a>
        <div className="flex items-center space-x-4">
          <button
            className="md:hidden text-gray-600 dark:text-gray-300 focus:outline-none"
            onClick={toggleMenu}
          >
            <span className="material-icons">
              {isMenuOpen ? "close" : "menu"}
            </span>
          </button>
          <div className="hidden md:flex space-x-6 text-sm font-medium text-gray-600 dark:text-gray-300">
            <a className="text-primary" href="#">
              Home
            </a>
            <a className="hover:text-primary transition-colors" href="#about">
              About
            </a>
            <a className="hover:text-primary transition-colors" href="#skills">
              Skills
            </a>
            <a
              className="hover:text-primary transition-colors"
              href="#projects"
            >
              Projects
            </a>
            <a className="hover:text-primary transition-colors" href="#contact">
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5 ${
          isMenuOpen
            ? "max-h-64 opacity-100 py-4"
            : "max-h-0 opacity-0 py-0 pointer-events-none"
        }`}
      >
        <div className="px-6 flex flex-col space-y-4">
          <a
            className="text-primary text-sm font-medium"
            href="#"
            onClick={closeMenu}
          >
            Home
          </a>
          <a
            className="text-gray-600 dark:text-gray-300 hover:text-primary text-sm font-medium transition-colors"
            href="#about"
            onClick={closeMenu}
          >
            About
          </a>
          <a
            className="text-gray-600 dark:text-gray-300 hover:text-primary text-sm font-medium transition-colors"
            href="#skills"
            onClick={closeMenu}
          >
            Skills
          </a>
          <a
            className="text-gray-600 dark:text-gray-300 hover:text-primary text-sm font-medium transition-colors"
            href="#projects"
            onClick={closeMenu}
          >
            Projects
          </a>
          <a
            className="text-gray-600 dark:text-gray-300 hover:text-primary text-sm font-medium transition-colors"
            href="#contact"
            onClick={closeMenu}
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

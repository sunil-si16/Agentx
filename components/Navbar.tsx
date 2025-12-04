// components/Navbar.tsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import ThemeToggle from './ThemeToggle';
import Button from './Button';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="bg-background shadow-lg dark:shadow-slate-800 sticky top-0 z-40 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center" onClick={handleLinkClick}>
              <img className="h-8 w-auto" src="https://picsum.photos/40/40" alt="WorldClass AI Logo" />
              <span className="ml-2 text-xl font-bold text-text">WorldClass AI</span>
            </Link>
          </div>
          <div className="hidden md:flex flex-grow justify-center items-center space-x-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-text-secondary hover:text-primary transition-colors duration-200 ${
                  location.pathname === link.path ? 'text-primary font-semibold' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <div className="hidden md:block">
              <Button size="sm" onClick={() => {/* Handle login */}} variant="secondary">Login</Button>
            </div>
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-text-secondary hover:text-text hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {isOpen ? (
                  <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-background dark:bg-slate-800 shadow-xl pb-3 transition-all duration-300 ease-in-out transform origin-top animate-fade-down">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={handleLinkClick}
                className={`block px-3 py-2 rounded-md text-base font-medium text-text-secondary hover:text-primary hover:bg-secondary ${
                  location.pathname === link.path ? 'bg-secondary text-primary' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="pt-4 pb-3 border-t border-secondary">
            <div className="px-5">
              <Button className="w-full" onClick={() => {/* Handle login */}} variant="secondary">Login</Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
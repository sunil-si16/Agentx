// components/Footer.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa'; // Using react-icons for social media

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary text-text-secondary py-8 mt-auto border-t border-secondary transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center">
              <img className="h-8 w-auto" src="https://picsum.photos/40/40" alt="WorldClass AI Logo" />
              <span className="ml-2 text-xl font-bold text-text">WorldClass AI</span>
            </Link>
            <p className="text-sm">
              Your hub for AI-powered SEO tools and intelligent automation. Elevate your digital presence with cutting-edge AI.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-lg font-semibold text-text mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm hover:text-primary transition-colors duration-200">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media and Contact */}
          <div>
            <h3 className="text-lg font-semibold text-text mb-4">Connect With Us</h3>
            <div className="flex space-x-4 mb-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-text-secondary hover:text-primary transition-colors duration-200">
                <FaTwitter className="h-6 w-6" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-text-secondary hover:text-primary transition-colors duration-200">
                <FaLinkedin className="h-6 w-6" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-text-secondary hover:text-primary transition-colors duration-200">
                <FaGithub className="h-6 w-6" />
              </a>
            </div>
            <p className="text-sm">Email: <a href="mailto:info@worldclassai.com" className="hover:text-primary transition-colors duration-200">info@worldclassai.com</a></p>
          </div>
        </div>

        <div className="border-t border-secondary mt-8 pt-8 text-center text-sm">
          &copy; {new Date().getFullYear()} WorldClass AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
// components/dashboard/DashboardSidebar.tsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { DASHBOARD_NAV_LINKS } from '../../constants';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface DashboardSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const DashboardSidebar: React.FC<DashboardSidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={onClose}
        ></div>
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-secondary shadow-lg z-30
          transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0 transition-transform duration-300 ease-in-out
          md:sticky md:top-16 md:h-[calc(100vh-64px)] overflow-y-auto pt-16 md:pt-8`}
      >
        <div className="flex justify-end p-4 md:hidden">
          <button onClick={onClose} className="text-text-secondary hover:text-text">
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>
        <nav className="p-4">
          <ul className="space-y-2">
            {DASHBOARD_NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  onClick={onClose}
                  className={`flex items-center p-3 rounded-lg text-text-secondary hover:bg-background hover:text-primary transition-colors duration-200
                    ${location.pathname === link.path ? 'bg-primary text-white hover:text-white' : ''}`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default DashboardSidebar;
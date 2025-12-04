// components/dashboard/DashboardLayout.tsx
import React, { ReactNode, useState } from 'react';
import DashboardSidebar from './DashboardSidebar';
import Navbar from '../Navbar';
import { Bars3Icon } from '@heroicons/react/24/outline';

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-background text-text transition-colors duration-300">
      <Navbar /> {/* Use the main Navbar */}
      <div className="flex flex-1 pt-16 md:pt-0"> {/* Adjust pt based on Navbar height */}
        {/* Mobile sidebar toggle */}
        <button
          className="md:hidden fixed top-16 left-0 z-30 p-4 bg-primary text-white rounded-br-lg shadow-lg"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          <Bars3Icon className="h-6 w-6" />
        </button>

        <DashboardSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <main className="flex-1 p-6 md:p-8 lg:p-10 md:ml-64 transition-all duration-300">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
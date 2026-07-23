import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';

export const DashboardLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#030509] text-slate-100 relative selection:bg-sky-500 selection:text-white">
      {/* PERSISTENT FLOATING COMMAND DOCK HEADER */}
      <Navbar />

      {/* DYNAMIC DASHBOARD SUB-PAGE CONTENT (RENDERED BELOW DOCK) */}
      <main className="min-h-screen aurora-bg bg-grid-pattern p-4 sm:p-6 lg:p-10 pt-36 sm:pt-40">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

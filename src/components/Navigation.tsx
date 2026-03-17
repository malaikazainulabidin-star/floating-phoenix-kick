"use client";

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bus, LayoutDashboard, ShieldCheck, PoundSterling, Map as MapIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const Navigation = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Home', icon: LayoutDashboard },
    { path: '/driver-app', label: 'Driver App', icon: Bus },
    { path: '/map', label: 'Live Map', icon: MapIcon },
    { path: '/invoices', label: 'Invoices', icon: PoundSterling },
    { path: '/admin', label: 'Admin', icon: ShieldCheck },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex justify-around items-center z-50 md:top-0 md:bottom-auto md:flex-col md:w-64 md:h-screen md:justify-start md:gap-4 md:pt-8">
      <div className="hidden md:flex items-center gap-2 mb-8 px-4">
        <Bus className="text-blue-600 w-8 h-8" />
        <span className="font-bold text-xl text-gray-900">GlosTransport</span>
      </div>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col md:flex-row items-center gap-1 md:gap-3 px-4 py-2 rounded-xl transition-all w-full",
              isActive 
                ? "text-blue-600 bg-blue-50 md:bg-blue-600 md:text-white" 
                : "text-gray-500 hover:bg-gray-100"
            )}
          >
            <Icon size={24} />
            <span className="text-xs md:text-base font-medium">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default Navigation;
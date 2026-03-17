"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

const Logo = ({ className, iconOnly = false }: LogoProps) => {
  return (
    <div className={cn("flex items-center gap-3 group cursor-pointer", className)}>
      <div className="relative w-12 h-12 flex items-center justify-center">
        {/* Background Shape with Gradient */}
        <div className="absolute inset-0 bg-gradient-to-tr from-teal-500 via-indigo-600 to-rose-500 rounded-2xl shadow-lg shadow-indigo-200 group-hover:rotate-6 transition-transform duration-300" />
        
        {/* Stylized SVG Icon */}
        <svg 
          viewBox="0 0 24 24" 
          fill="none" 
          className="w-7 h-7 text-white relative z-10"
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M6 3h12l-2 6H8l-2-6z" />
          <path d="M19 11l-7 10-7-10" />
          <circle cx="12" cy="11" r="2" />
        </svg>
      </div>

      {!iconOnly && (
        <div className="flex flex-col leading-none">
          <span className="text-2xl font-black tracking-tighter text-gray-900">
            He <span className="text-indigo-600">&</span> She
          </span>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-teal-600">
            Premium Saloon
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
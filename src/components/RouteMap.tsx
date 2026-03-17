"use client";

import React from 'react';
import { Card } from '@/components/ui/card';
import { MapPin, Navigation as NavIcon, Info, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

interface Stop {
  id: string;
  name: string;
  address: string;
  type: 'pickup' | 'dropoff' | 'school';
}

const RouteMap = ({ stops }: { stops: Stop[] }) => {
  return (
    <Card className="relative w-full h-[400px] bg-slate-100 overflow-hidden border-none shadow-inner">
      {/* Simulated Map Grid */}
      <div className="absolute inset-0 opacity-20" 
           style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      
      {/* Simulated Route Line */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <motion.path
          d="M 50 350 Q 150 300 200 200 T 350 50"
          fill="none"
          stroke="#3b82f6"
          strokeWidth="4"
          strokeDasharray="8 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      </svg>

      {/* Map Markers */}
      {stops.map((stop, index) => (
        <motion.div
          key={stop.id}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: index * 0.2 }}
          className="absolute"
          style={{ 
            left: `${20 + (index * 25)}%`, 
            top: `${80 - (index * 25)}%` 
          }}
        >
          <div className="relative group cursor-pointer">
            <div className={`p-2 rounded-full shadow-lg ${
              stop.type === 'school' ? 'bg-purple-600' : 'bg-blue-600'
            } text-white`}>
              {stop.type === 'school' ? <NavIcon size={16} /> : <MapPin size={16} />}
            </div>
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white px-2 py-1 rounded shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-[10px] font-bold text-gray-900">{stop.name}</p>
            </div>
          </div>
        </motion.div>
      ))}

      {/* Navigation Overlay */}
      <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-white/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
              <NavIcon size={20} className="rotate-45" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">Next Stop</p>
              <h4 className="font-bold text-gray-900">{stops[0]?.name}</h4>
              <p className="text-xs text-gray-500">{stops[0]?.address}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200">
              <Phone size={18} />
            </button>
            <button className="p-2 bg-blue-50 rounded-full text-blue-600 hover:bg-blue-100">
              <Info size={18} />
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default RouteMap;
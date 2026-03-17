"use client";

import React from 'react';
import Navigation from '@/components/Navigation';
import RouteMap from '@/components/RouteMap';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, MapPin, Clock, Navigation as NavIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LiveMap = () => {
  const navigate = useNavigate();
  
  const stops = [
    { id: '1', name: 'James Wilson', address: '12 High St, Cheltenham', type: 'pickup' as const },
    { id: '2', name: 'Sophie Taylor', address: '45 Park Rd, Gloucester', type: 'pickup' as const },
    { id: '3', name: 'Milestone School', address: 'Longlevens, Gloucester', type: 'school' as const },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pl-64">
      <Navigation />
      
      <header className="bg-white border-b border-gray-200 p-4 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 className="text-lg font-bold">Live Navigation</h1>
            <p className="text-xs text-gray-500">Route GL52-A • AM Session</p>
          </div>
        </div>
      </header>

      <main className="p-6 max-w-4xl mx-auto space-y-6">
        <RouteMap stops={stops} />

        <div className="grid gap-4">
          <h2 className="font-bold text-gray-900 flex items-center gap-2">
            <Clock size={18} className="text-blue-600" /> Route Sequence
          </h2>
          
          {stops.map((stop, i) => (
            <Card key={stop.id} className="p-4 border-none shadow-sm flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-xs">
                {i + 1}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900">{stop.name}</h4>
                <p className="text-xs text-gray-500">{stop.address}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-blue-600 uppercase">{stop.type}</p>
                <p className="text-[10px] text-gray-400">Est. 08:{15 + (i * 10)}</p>
              </div>
            </Card>
          ))}
        </div>

        <Button className="w-full py-6 bg-blue-600 hover:bg-blue-700 gap-2 text-lg">
          <NavIcon size={20} /> Start Turn-by-Turn
        </Button>
      </main>
    </div>
  );
};

export default LiveMap;
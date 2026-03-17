"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Bus, 
  Clock, 
  MapPin, 
  Phone, 
  AlertCircle, 
  MessageSquare,
  User,
  ChevronRight,
  Bell
} from 'lucide-react';
import { motion } from 'framer-motion';
import { showSuccess } from '@/utils/toast';
import { Link } from 'react-router-dom';

const ParentPortal = () => {
  const [isAbsentReported, setIsAbsentReported] = useState(false);

  const handleReportAbsence = () => {
    showSuccess("Absence reported to Driver and GCC Office");
    setIsAbsentReported(true);
  };

  return (
    <div className="min-h-screen bg-blue-50/30 pb-12">
      <header className="bg-white border-b border-gray-100 p-6 sticky top-0 z-20">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
              <Bus size={20} />
            </div>
            <h1 className="text-xl font-bold text-gray-900">Parent Portal</h1>
          </div>
          <Button variant="ghost" size="icon" className="relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </Button>
        </div>
      </header>

      <main className="p-4 max-w-md mx-auto space-y-6">
        {/* Live Tracking Card */}
        <Card className="p-6 border-none shadow-xl bg-white overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4">
            <Badge className="bg-green-100 text-green-700 border-none animate-pulse">Live Now</Badge>
          </div>
          
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Morning Pickup</h2>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
              <Clock size={32} />
            </div>
            <div>
              <p className="text-3xl font-black text-gray-900">08:12</p>
              <p className="text-sm text-gray-500 font-medium">Estimated Arrival</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="mt-1 w-2 h-2 rounded-full bg-blue-600 shadow-[0_0_0_4px_rgba(37,99,235,0.1)]"></div>
              <div>
                <p className="text-sm font-bold text-gray-900">Bus is 2 stops away</p>
                <p className="text-xs text-gray-500">Currently at: High Street, Cheltenham</p>
              </div>
            </div>
            <Link to="/map">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 gap-2 py-6 text-lg rounded-2xl">
                <MapPin size={20} /> Track Live Location
              </Button>
            </Link>
          </div>
        </Card>

        {/* Staff Info */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 border-none shadow-sm bg-white">
            <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Driver</p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600">
                <User size={16} />
              </div>
              <p className="text-sm font-bold text-gray-900">Robert D.</p>
            </div>
          </Card>
          <Card className="p-4 border-none shadow-sm bg-white">
            <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Assistant</p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                <User size={16} />
              </div>
              <p className="text-sm font-bold text-gray-900">Linda T.</p>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <h3 className="font-bold text-gray-900 px-1">Quick Actions</h3>
          
          <Button 
            variant="outline" 
            className={`w-full justify-between h-16 px-6 rounded-2xl border-none shadow-sm ${isAbsentReported ? 'bg-red-50 text-red-600' : 'bg-white'}`}
            onClick={handleReportAbsence}
            disabled={isAbsentReported}
          >
            <div className="flex items-center gap-3">
              <AlertCircle size={20} className={isAbsentReported ? 'text-red-600' : 'text-gray-400'} />
              <span className="font-bold">{isAbsentReported ? 'Absence Reported' : 'Report Absence Today'}</span>
            </div>
            <ChevronRight size={18} />
          </Button>

          <Button variant="outline" className="w-full justify-between h-16 px-6 rounded-2xl border-none shadow-sm bg-white">
            <div className="flex items-center gap-3">
              <MessageSquare size={20} className="text-gray-400" />
              <span className="font-bold">Message Transport Team</span>
            </div>
            <ChevronRight size={18} />
          </Button>

          <Button variant="outline" className="w-full justify-between h-16 px-6 rounded-2xl border-none shadow-sm bg-white" onClick={() => window.open('tel:01452425000')}>
            <div className="flex items-center gap-3">
              <Phone size={20} className="text-gray-400" />
              <span className="font-bold">Call GCC Office</span>
            </div>
            <ChevronRight size={18} />
          </Button>
        </div>

        <div className="text-center pt-8">
          <Link to="/" className="text-sm text-blue-600 font-bold">Switch to Main Menu</Link>
        </div>
      </main>
    </div>
  );
};

export default ParentPortal;
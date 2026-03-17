"use client";

import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bus, Clock, PoundSterling, CheckCircle2 } from 'lucide-react';

interface DailyRunProps {
  date: string;
  routeId: string;
  students: number;
  status: 'completed' | 'pending';
  amount: number;
}

const DailyRunCard = ({ date, routeId, students, status, amount }: DailyRunProps) => {
  return (
    <Card className="p-4 border-none shadow-sm hover:shadow-md transition-shadow bg-white">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 rounded-lg">
            <Bus className="text-blue-600" size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">{date}</p>
            <p className="text-xs text-gray-500">Route: {routeId}</p>
          </div>
        </div>
        <Badge variant={status === 'completed' ? 'default' : 'outline'} className={status === 'completed' ? 'bg-green-100 text-green-700 hover:bg-green-100 border-none' : ''}>
          {status === 'completed' && <CheckCircle2 size={12} className="mr-1" />}
          {status.toUpperCase()}
        </Badge>
      </div>
      
      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gray-50">
        <div className="text-center">
          <p className="text-[10px] text-gray-400 uppercase font-bold">Students</p>
          <p className="text-sm font-bold text-gray-700">{students}</p>
        </div>
        <div className="text-center border-x border-gray-50">
          <p className="text-[10px] text-gray-400 uppercase font-bold">Duration</p>
          <p className="text-sm font-bold text-gray-700">2h 15m</p>
        </div>
        <div className="text-center">
          <p className="text-[10px] text-gray-400 uppercase font-bold">Earnings</p>
          <p className="text-sm font-bold text-blue-600">£{amount.toFixed(2)}</p>
        </div>
      </div>
    </Card>
  );
};

export default DailyRunCard;
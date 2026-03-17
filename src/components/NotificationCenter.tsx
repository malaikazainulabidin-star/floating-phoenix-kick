"use client";

import React from 'react';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Bell, 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  Clock,
  Bus,
  ShieldAlert
} from 'lucide-react';

const NotificationCenter = () => {
  const notifications = [
    { 
      id: 1, 
      type: 'incident', 
      title: 'Behavioral Incident Reported', 
      desc: 'Route GL52-A: James Wilson. PA Linda T. has submitted a report.', 
      time: '2 mins ago',
      priority: 'high'
    },
    { 
      id: 2, 
      type: 'delay', 
      title: 'Traffic Delay', 
      desc: 'Route GL10-B is running 15 mins late due to roadworks on A417.', 
      time: '10 mins ago',
      priority: 'medium'
    },
    { 
      id: 3, 
      type: 'compliance', 
      title: 'Document Expiring Soon', 
      desc: 'Driver Sarah Jenkins: Taxi Badge expires in 14 days.', 
      time: '1 hour ago',
      priority: 'low'
    },
    { 
      id: 4, 
      type: 'system', 
      title: 'GCC Sync Successful', 
      desc: 'All student records updated from central database.', 
      time: '2 hours ago',
      priority: 'low'
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'incident': return <ShieldAlert className="text-red-600" size={18} />;
      case 'delay': return <Clock className="text-amber-600" size={18} />;
      case 'compliance': return <AlertTriangle className="text-blue-600" size={18} />;
      default: return <CheckCircle2 className="text-green-600" size={18} />;
    }
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="relative rounded-full border-gray-200">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
            2
          </span>
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md p-0">
        <SheetHeader className="p-6 border-b bg-gray-50">
          <SheetTitle className="flex items-center gap-2">
            <Bell size={20} className="text-blue-600" /> Live Alerts
          </SheetTitle>
        </SheetHeader>
        <div className="overflow-y-auto h-[calc(100vh-80px)] divide-y divide-gray-100">
          {notifications.map((n) => (
            <div key={n.id} className={`p-4 hover:bg-gray-50 transition-colors cursor-pointer ${n.priority === 'high' ? 'bg-red-50/30' : ''}`}>
              <div className="flex gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  n.type === 'incident' ? 'bg-red-100' : 
                  n.type === 'delay' ? 'bg-amber-100' : 
                  n.type === 'compliance' ? 'bg-blue-100' : 'bg-green-100'
                }`}>
                  {getIcon(n.type)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-sm font-bold text-gray-900">{n.title}</h4>
                    <span className="text-[10px] text-gray-400 font-medium">{n.time}</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">{n.desc}</p>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="outline" className="h-7 text-[10px] font-bold">Dismiss</Button>
                    <Button size="sm" className="h-7 text-[10px] font-bold bg-blue-600">View Details</Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default NotificationCenter;
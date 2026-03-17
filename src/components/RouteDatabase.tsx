"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Plus, 
  MoreVertical, 
  Map as MapIcon, 
  Users, 
  Clock, 
  Bus,
  Navigation,
  AlertCircle
} from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

const RouteDatabase = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const routes = [
    { 
      id: 'GL52-A', 
      name: 'Cheltenham - Milestone', 
      students: 3, 
      driver: 'Robert Davies', 
      pa: 'Linda Thompson',
      status: 'active',
      progress: 65,
      nextStop: 'Sophie Taylor'
    },
    { 
      id: 'GL10-B', 
      name: 'Stroud - Valley School', 
      students: 5, 
      driver: 'Sarah Jenkins', 
      pa: 'None',
      status: 'active',
      progress: 20,
      nextStop: 'Oliver Brown'
    },
    { 
      id: 'GL05-D', 
      name: 'Tewkesbury - Rural', 
      students: 2, 
      driver: 'Michael Owen', 
      pa: 'Karen Smith',
      status: 'delayed',
      progress: 40,
      nextStop: 'Leo Garcia'
    },
    { 
      id: 'GL01-C', 
      name: 'Gloucester - City Center', 
      students: 4, 
      driver: 'Unassigned', 
      pa: 'Unassigned',
      status: 'pending',
      progress: 0,
      nextStop: 'N/A'
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input 
            className="pl-10 bg-gray-50 border-none focus-visible:ring-blue-500" 
            placeholder="Search routes by ID or name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
          <Plus size={16} /> Create New Route
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {routes.map((route) => (
          <Card key={route.id} className="p-5 border-none shadow-sm hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${
                  route.status === 'active' ? 'bg-green-50 text-green-600' : 
                  route.status === 'delayed' ? 'bg-red-50 text-red-600' : 'bg-gray-50 text-gray-400'
                }`}>
                  <Bus size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{route.id}</h3>
                  <p className="text-xs text-gray-500">{route.name}</p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical size={16} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem className="gap-2"><Navigation size={14} /> Live Track</DropdownMenuItem>
                  <DropdownMenuItem className="gap-2"><Users size={14} /> Manage Students</DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 text-red-600"><AlertCircle size={14} /> Report Issue</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="space-y-1">
                <p className="text-[10px] text-gray-400 font-bold uppercase">Crew</p>
                <p className="text-xs font-medium text-gray-700 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> {route.driver}
                </p>
                <p className="text-xs font-medium text-gray-700 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" /> {route.pa}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-gray-400 font-bold uppercase">Status</p>
                <Badge variant={route.status === 'active' ? 'default' : route.status === 'delayed' ? 'destructive' : 'outline'} className="capitalize text-[10px] h-5">
                  {route.status}
                </Badge>
                {route.status === 'active' && (
                  <p className="text-[10px] text-blue-600 font-bold flex items-center gap-1 mt-1">
                    <Clock size={10} /> Next: {route.nextStop}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase">
                <span>Route Progress</span>
                <span>{route.progress}%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${
                    route.status === 'delayed' ? 'bg-red-500' : 'bg-blue-600'
                  }`}
                  style={{ width: `${route.progress}%` }}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default RouteDatabase;
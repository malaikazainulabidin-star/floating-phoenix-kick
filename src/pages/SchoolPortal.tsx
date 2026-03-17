"use client";

import React from 'react';
import Navigation from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  School, 
  Users, 
  Bus, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  Search,
  Filter,
  Download,
  ArrowRight
} from 'lucide-react';
import { Input } from '@/components/ui/input';

const SchoolPortal = () => {
  const arrivals = [
    { id: '1', name: 'James Wilson', route: 'GL52-A', status: 'arrived', time: '08:42' },
    { id: '2', name: 'Sophie Taylor', route: 'GL52-A', status: 'in-transit', eta: '08:55' },
    { id: '3', name: 'Oliver Brown', route: 'GL10-B', status: 'arrived', time: '08:38' },
    { id: '4', name: 'Emma Thompson', route: 'GL52-A', status: 'absent', reason: 'Illness' },
    { id: '5', name: 'Leo Garcia', route: 'GL05-D', status: 'in-transit', eta: '09:05' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pl-64">
      <Navigation />
      
      <header className="bg-white border-b border-gray-200 p-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-purple-100">
              <School size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Milestone School</h1>
              <p className="text-gray-500">Transport Coordination Dashboard</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Download size={16} /> Export Attendance
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 gap-2">
              <AlertTriangle size={16} /> Report Incident
            </Button>
          </div>
        </div>
      </header>

      <main className="p-6 max-w-5xl mx-auto space-y-6">
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="p-6 border-none shadow-sm bg-white">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-green-50 rounded-lg text-green-600">
                <CheckCircle2 size={20} />
              </div>
              <Badge variant="outline" className="text-green-600 border-green-100">On Track</Badge>
            </div>
            <h3 className="text-3xl font-bold text-gray-900">12 / 15</h3>
            <p className="text-sm text-gray-500 font-medium">Students Arrived</p>
          </Card>
          
          <Card className="p-6 border-none shadow-sm bg-white">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                <Bus size={20} />
              </div>
              <Badge variant="outline" className="text-blue-600 border-blue-100">2 Active</Badge>
            </div>
            <h3 className="text-3xl font-bold text-gray-900">3</h3>
            <p className="text-sm text-gray-500 font-medium">Buses In Transit</p>
          </Card>

          <Card className="p-6 border-none shadow-sm bg-white">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
                <Clock size={20} />
              </div>
              <Badge variant="outline" className="text-amber-600 border-amber-100">Next: 08:55</Badge>
            </div>
            <h3 className="text-3xl font-bold text-gray-900">09:15</h3>
            <p className="text-sm text-gray-500 font-medium">Final Expected Arrival</p>
          </Card>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <Input className="pl-10 bg-gray-50 border-none" placeholder="Search students or routes..." />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2"><Filter size={16} /> Filter</Button>
            <Button variant="outline" className="gap-2">AM Session <ArrowRight size={14} /></Button>
          </div>
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Student</th>
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Route</th>
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Status</th>
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Time / ETA</th>
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {arrivals.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
                          <Users size={16} />
                        </div>
                        <p className="font-bold text-gray-900">{student.name}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-100">{student.route}</Badge>
                    </td>
                    <td className="p-4">
                      {student.status === 'arrived' && <Badge className="bg-green-100 text-green-700 border-none">Arrived</Badge>}
                      {student.status === 'in-transit' && <Badge className="bg-blue-100 text-blue-700 border-none animate-pulse">In Transit</Badge>}
                      {student.status === 'absent' && <Badge variant="destructive" className="bg-red-100 text-red-700 border-none">Absent</Badge>}
                    </td>
                    <td className="p-4">
                      <p className="text-sm font-medium text-gray-700">
                        {student.time || student.eta || student.reason}
                      </p>
                    </td>
                    <td className="p-4">
                      <Button variant="ghost" size="sm" className="text-blue-600 font-bold">Details</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default SchoolPortal;
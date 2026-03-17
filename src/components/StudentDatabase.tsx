"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Filter, 
  Download, 
  Plus, 
  MoreVertical, 
  School, 
  MapPin, 
  User,
  Phone,
  AlertCircle
} from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

const StudentDatabase = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const students = [
    { id: 'STU-001', name: 'James Wilson', school: 'Milestone School', status: 'at-school', route: 'GL52-A', driver: 'Robert Davies', send: 'Wheelchair', contact: '07700 900111' },
    { id: 'STU-002', name: 'Sophie Taylor', school: 'Milestone School', status: 'in-transit', route: 'GL52-A', driver: 'Robert Davies', send: 'Visual', contact: '07700 900222' },
    { id: 'STU-003', name: 'Oliver Brown', school: 'Stroud Valley', status: 'pending', route: 'GL10-B', driver: 'Sarah Jenkins', send: 'Autism', contact: '07700 900333' },
    { id: 'STU-004', name: 'Emma Thompson', school: 'Milestone School', status: 'absent', route: 'GL52-A', driver: 'Robert Davies', send: 'Medical', contact: '07700 900444' },
    { id: 'STU-005', name: 'Leo Garcia', school: 'Valley School', status: 'at-school', route: 'GL05-D', driver: 'Michael Owen', send: 'Behavioral', contact: '07700 900555' },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'at-school': return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">At School</Badge>;
      case 'in-transit': return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none animate-pulse">In Transit</Badge>;
      case 'pending': return <Badge variant="outline" className="text-gray-500">Pending</Badge>;
      case 'absent': return <Badge variant="destructive" className="bg-red-100 text-red-700 hover:bg-red-100 border-none">Absent</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input 
            className="pl-10 bg-gray-50 border-none focus-visible:ring-blue-500" 
            placeholder="Search by name, ID, or school..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Button variant="outline" className="gap-2 border-gray-200">
            <Filter size={16} /> Filters
          </Button>
          <Button variant="outline" className="gap-2 border-gray-200">
            <Download size={16} /> Export CSV
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
            <Plus size={16} /> Add Student
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Student Details</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">School & Route</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">SEND Profile</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Live Status</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{student.name}</p>
                        <p className="text-[10px] text-gray-400 font-mono">{student.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
                      <School size={14} className="text-blue-500" /> {student.school}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1">
                      <MapPin size={12} /> Route: {student.route}
                    </div>
                  </td>
                  <td className="p-4">
                    <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-100 text-[10px]">
                      {student.send}
                    </Badge>
                    <p className="text-[10px] text-gray-400 mt-1 flex items-center gap-1">
                      <Phone size={10} /> {student.contact}
                    </p>
                  </td>
                  <td className="p-4">
                    {getStatusBadge(student.status)}
                  </td>
                  <td className="p-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreVertical size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2">View Profile</DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">Edit Details</DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">Change Route</DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 text-red-600">Report Issue</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <p>Showing 5 of 142 students</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled className="h-8">Previous</Button>
            <Button variant="outline" size="sm" className="h-8">Next</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default StudentDatabase;
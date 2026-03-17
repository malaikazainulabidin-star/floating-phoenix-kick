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
  UserPlus, 
  MoreVertical, 
  Truck, 
  ShieldCheck, 
  Mail, 
  Phone,
  Briefcase,
  FileCheck,
  ShieldAlert,
  Globe
} from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

const DriverDatabase = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const staff = [
    { 
      id: 'STF-9921', 
      name: 'Robert Davies', 
      role: 'Driver',
      email: 'robert.d@glostransport.co.uk',
      phone: '07700 900123',
      vehicle: 'RX21 KLY (Ford Transit)', 
      route: 'GL52-A',
      docs: { dbs: 'verified', license: 'verified', training: 'verified', safeguarding: 'verified', rtw: 'verified' },
      status: 'compliant' 
    },
    { 
      id: 'STF-8842', 
      name: 'Sarah Jenkins', 
      role: 'Driver',
      email: 's.jenkins@glostransport.co.uk',
      phone: '07700 900456',
      vehicle: 'GL20 BUS (Mercedes Sprinter)', 
      route: 'GL10-B',
      docs: { dbs: 'verified', license: 'verified', training: 'verified', safeguarding: 'verified', rtw: 'verified' },
      status: 'compliant' 
    },
    { 
      id: 'STF-7731', 
      name: 'Michael Owen', 
      role: 'Passenger Assistant',
      email: 'm.owen@glostransport.co.uk',
      phone: '07700 900789',
      vehicle: 'ST19 VAN (VW Crafter)', 
      route: 'GL05-D',
      docs: { dbs: 'pending', license: 'n/a', training: 'verified', safeguarding: 'verified', rtw: 'verified' },
      status: 'warning' 
    },
    { 
      id: 'STF-6621', 
      name: 'Linda Thompson', 
      role: 'Passenger Assistant',
      email: 'l.thompson@glostransport.co.uk',
      phone: '07700 900321',
      vehicle: 'RX21 KLY (Ford Transit)', 
      route: 'GL52-A',
      docs: { dbs: 'verified', license: 'n/a', training: 'verified', safeguarding: 'pending', rtw: 'verified' },
      status: 'warning' 
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input 
            className="pl-10 bg-gray-50 border-none focus-visible:ring-purple-500" 
            placeholder="Search staff by name, ID, or role..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Button variant="outline" className="gap-2 border-gray-200">
            <Filter size={16} /> Filters
          </Button>
          <Button variant="outline" className="gap-2 border-gray-200">
            <Download size={16} /> Export Staff List
          </Button>
          <Button className="bg-purple-600 hover:bg-purple-700 gap-2">
            <UserPlus size={16} /> Add Staff Member
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Staff Information</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Role & Assignment</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Compliance Matrix</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {staff.map((member) => (
                <tr key={member.id} className="hover:bg-purple-50/30 transition-colors group">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                        member.role === 'Driver' ? 'bg-blue-600' : 'bg-purple-600'
                      }`}>
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{member.name}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-[10px] text-gray-400 flex items-center gap-1"><Mail size={10} /> {member.email}</span>
                          <span className="text-[10px] text-gray-400 flex items-center gap-1"><Phone size={10} /> {member.phone}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1.5 text-sm font-bold text-gray-700">
                      {member.role}
                    </div>
                    <Badge variant="outline" className="text-[10px] bg-gray-50 text-gray-600 border-gray-200 mt-1">
                      Route: {member.route || 'Unassigned'}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="outline" className={`text-[8px] px-1 h-4 ${member.docs.dbs === 'verified' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                        DBS
                      </Badge>
                      <Badge variant="outline" className={`text-[8px] px-1 h-4 ${member.docs.safeguarding === 'verified' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                        SAFE
                      </Badge>
                      <Badge variant="outline" className={`text-[8px] px-1 h-4 ${member.docs.rtw === 'verified' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                        RTW
                      </Badge>
                      {member.role === 'Driver' && (
                        <Badge variant="outline" className={`text-[8px] px-1 h-4 ${member.docs.license === 'verified' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                          DL
                        </Badge>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <Badge 
                      variant={member.status === 'compliant' ? 'default' : member.status === 'warning' ? 'outline' : 'destructive'} 
                      className={`capitalize ${member.status === 'compliant' ? 'bg-green-600' : ''}`}
                    >
                      {member.status.replace('-', ' ')}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreVertical size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2"><Briefcase size={14} /> Assign Job</DropdownMenuItem>
                        <DropdownMenuItem className="gap-2"><FileCheck size={14} /> Verify Docs</DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 text-red-600">Flag Issue</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <p>Showing {staff.length} staff members</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled className="h-8">Previous</Button>
            <Button variant="outline" size="sm" className="h-8">Next</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default DriverDatabase;
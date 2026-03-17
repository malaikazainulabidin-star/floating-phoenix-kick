"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  UserPlus, 
  MoreVertical, 
  ShieldCheck, 
  Mail, 
  Lock,
  Key,
  Eye
} from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

const StaffDatabase = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const officeStaff = [
    { id: 'ADM-001', name: 'Sarah Miller', role: 'Transport Manager', email: 's.miller@gcc.gov.uk', access: 'Super Admin', status: 'active' },
    { id: 'ADM-002', name: 'David Chen', role: 'Compliance Officer', email: 'd.chen@gcc.gov.uk', access: 'Compliance', status: 'active' },
    { id: 'ADM-003', name: 'Karen White', role: 'Finance Lead', email: 'k.white@gcc.gov.uk', access: 'Billing', status: 'active' },
    { id: 'ADM-004', name: 'Tom Harris', role: 'Dispatcher', email: 't.harris@gcc.gov.uk', access: 'Operations', status: 'away' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input 
            className="pl-10 bg-gray-50 border-none focus-visible:ring-slate-500" 
            placeholder="Search office staff..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button className="bg-slate-800 hover:bg-slate-900 gap-2">
          <UserPlus size={16} /> Invite Admin
        </Button>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase">Admin User</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase">Role</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase">Access Level</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase">Status</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {officeStaff.map((staff) => (
              <tr key={staff.id} className="hover:bg-gray-50 transition-colors group">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-bold">
                      {staff.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{staff.name}</p>
                      <p className="text-[10px] text-gray-400 flex items-center gap-1"><Mail size={10} /> {staff.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-sm font-medium text-gray-700">{staff.role}</td>
                <td className="p-4">
                  <Badge variant="outline" className="bg-slate-50 text-slate-700 border-slate-200 gap-1">
                    <Lock size={10} /> {staff.access}
                  </Badge>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${staff.status === 'active' ? 'bg-green-500' : 'bg-amber-500'}`} />
                    <span className="text-xs capitalize text-gray-600">{staff.status}</span>
                  </div>
                </td>
                <td className="p-4">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100">
                        <MoreVertical size={16} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="gap-2"><Eye size={14} /> View Logs</DropdownMenuItem>
                      <DropdownMenuItem className="gap-2"><Key size={14} /> Reset Password</DropdownMenuItem>
                      <DropdownMenuItem className="gap-2 text-red-600">Revoke Access</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

export default StaffDatabase;
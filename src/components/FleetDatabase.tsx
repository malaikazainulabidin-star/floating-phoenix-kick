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
  Truck, 
  Calendar, 
  ShieldAlert,
  Wrench,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Gavel
} from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

const FleetDatabase = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const vehicles = [
    { 
      reg: 'RX21 KLY', 
      make: 'Ford Transit', 
      type: '8-Seater Minibus',
      capacity: 8,
      features: ['Wheelchair Lift', 'AC'],
      status: 'active',
      compliance: { 
        mot: '12/05/2025', 
        insurance: '30/09/2024', 
        service: '15/01/2024', 
        lola: 'verified',
        taxiPlate: 'PHV-1022',
        authority: 'Gloucester City'
      }
    },
    { 
      reg: 'GL20 BUS', 
      make: 'Mercedes Sprinter', 
      type: '12-Seater Minibus',
      capacity: 12,
      features: ['Step Access', 'AC'],
      status: 'active',
      compliance: { 
        mot: '01/11/2024', 
        insurance: '15/12/2024', 
        service: '20/06/2024', 
        lola: 'n/a',
        taxiPlate: 'PHV-2044',
        authority: 'Cheltenham Borough'
      }
    },
    { 
      reg: 'ST19 VAN', 
      make: 'VW Crafter', 
      type: 'Wheelchair Accessible',
      capacity: 6,
      features: ['Ramp', 'Winch'],
      status: 'maintenance',
      compliance: { 
        mot: 'Expired', 
        insurance: '01/01/2025', 
        service: 'Due Now', 
        lola: 'expired',
        taxiPlate: 'PHV-3099',
        authority: 'Stroud District'
      }
    },
    { 
      reg: 'CH23 TAX', 
      make: 'Toyota Proace', 
      type: 'MPV',
      capacity: 4,
      features: ['Standard'],
      status: 'active',
      compliance: { 
        mot: '22/08/2025', 
        insurance: '22/08/2024', 
        service: '10/02/2024', 
        lola: 'n/a',
        taxiPlate: 'TX-4421',
        authority: 'Gloucester City'
      }
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input 
            className="pl-10 bg-gray-50 border-none focus-visible:ring-blue-500" 
            placeholder="Search by registration, plate or authority..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Button variant="outline" className="gap-2 border-gray-200">
            <Filter size={16} /> Filters
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
            <Plus size={16} /> Add Vehicle
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Vehicle Details</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Licensing & Plate</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Compliance Dates</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {vehicles.map((v) => (
                <tr key={v.reg} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600">
                        <Truck size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 font-mono">{v.reg}</p>
                        <p className="text-xs text-gray-500">{v.make}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1.5 text-sm font-bold text-gray-700">
                      <FileText size={14} className="text-blue-500" /> {v.compliance.taxiPlate}
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-gray-500 mt-1">
                      <Gavel size={12} /> {v.compliance.authority}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-[10px]">
                        <span className="text-gray-400 w-12">MOT:</span>
                        <span className={v.compliance.mot === 'Expired' ? 'text-red-600 font-bold' : 'text-gray-700'}>
                          {v.compliance.mot}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px]">
                        <span className="text-gray-400 w-12">Insurance:</span>
                        <span className="text-gray-700">{v.compliance.insurance}</span>
                      </div>
                      {v.compliance.lola !== 'n/a' && (
                        <div className="flex items-center gap-2 text-[10px]">
                          <span className="text-gray-400 w-12">Lifting:</span>
                          <Badge variant="outline" className={`text-[8px] h-3 px-1 ${v.compliance.lola === 'verified' ? 'text-green-600 border-green-100' : 'text-red-600 border-red-100'}`}>
                            {v.compliance.lola.toUpperCase()}
                          </Badge>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <Badge 
                      className={v.status === 'active' ? 'bg-green-100 text-green-700 hover:bg-green-100 border-none' : 'bg-amber-100 text-amber-700 hover:bg-amber-100 border-none'}
                    >
                      {v.status === 'active' ? <CheckCircle2 size={12} className="mr-1" /> : <Wrench size={12} className="mr-1" />}
                      {v.status.toUpperCase()}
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
                        <DropdownMenuItem className="gap-2">View History</DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">Log Maintenance</DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">Update Compliance</DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 text-red-600">Report Fault</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default FleetDatabase;
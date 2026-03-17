"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Bus, MapPin, Calendar, Clock } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

interface JobAssignmentProps {
  driverName: string;
  onComplete: (routeId: string) => void;
}

const JobAssignment = ({ driverName, onComplete }: JobAssignmentProps) => {
  const [route, setRoute] = useState('');
  const [vehicle, setVehicle] = useState('');

  const handleAssign = () => {
    if (!route || !vehicle) return;
    showSuccess(`Route ${route} assigned to ${driverName}`);
    onComplete(route);
  };

  return (
    <div className="space-y-6 py-4">
      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
          {driverName.charAt(0)}
        </div>
        <div>
          <p className="text-xs text-blue-600 font-bold uppercase">Assigning Job To</p>
          <p className="font-bold text-blue-900">{driverName}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label className="text-sm font-bold text-gray-700">Select Route</Label>
          <Select onValueChange={setRoute}>
            <SelectTrigger className="bg-white">
              <SelectValue placeholder="Choose an available route..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="GL52-A">GL52-A (Cheltenham - Milestone)</SelectItem>
              <SelectItem value="GL10-B">GL10-B (Stroud - Valley School)</SelectItem>
              <SelectItem value="GL01-C">GL01-C (Gloucester - City Center)</SelectItem>
              <SelectItem value="GL05-D">GL05-D (Tewkesbury - Rural)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-bold text-gray-700">Assign Vehicle</Label>
          <Select onValueChange={setVehicle}>
            <SelectTrigger className="bg-white">
              <SelectValue placeholder="Select vehicle from fleet..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="RX21 KLY">RX21 KLY (Ford Transit - 8 Seater)</SelectItem>
              <SelectItem value="GL20 BUS">GL20 BUS (Mercedes Sprinter - 12 Seater)</SelectItem>
              <SelectItem value="ST19 VAN">ST19 VAN (VW Crafter - Wheelchair Access)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
            <p className="text-[10px] text-gray-400 font-bold uppercase mb-1 flex items-center gap-1">
              <Calendar size={10} /> Start Date
            </p>
            <p className="text-sm font-bold text-gray-700">Immediate</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
            <p className="text-[10px] text-gray-400 font-bold uppercase mb-1 flex items-center gap-1">
              <Clock size={10} /> Shift Type
            </p>
            <p className="text-sm font-bold text-gray-700">AM & PM Split</p>
          </div>
        </div>
      </div>

      <Button 
        className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg gap-2"
        onClick={handleAssign}
        disabled={!route || !vehicle}
      >
        <Bus size={20} /> Confirm Assignment
      </Button>
    </div>
  );
};

export default JobAssignment;
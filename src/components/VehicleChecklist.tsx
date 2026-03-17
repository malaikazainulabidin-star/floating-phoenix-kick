"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ShieldCheck, AlertCircle } from 'lucide-react';

interface VehicleChecklistProps {
  onComplete: () => void;
}

const VehicleChecklist = ({ onComplete }: VehicleChecklistProps) => {
  const [checks, setChecks] = useState({
    brakes: false,
    lights: false,
    tyres: false,
    seatbelts: false,
    wheelchair_lift: false,
    first_aid_kit: false,
  });

  // Wheelchair lift is now optional and doesn't block the 'Start Route' button
  const allChecked = Object.entries(checks)
    .filter(([key]) => key !== 'wheelchair_lift')
    .every(([_, value]) => value);

  const handleToggle = (id: keyof typeof checks) => {
    setChecks(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <Card className="p-6 border-none shadow-lg bg-white">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-100 rounded-lg">
          <ShieldCheck className="text-blue-600" size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Pre-Trip Safety Check</h2>
          <p className="text-sm text-gray-500">Required by Gloucestershire CC before starting</p>
        </div>
      </div>

      <div className="space-y-4 mb-8">
        {Object.entries(checks).map(([key, value]) => (
          <div key={key} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100">
            <Checkbox 
              id={key} 
              checked={value} 
              onCheckedChange={() => handleToggle(key as keyof typeof checks)}
            />
            <Label htmlFor={key} className="text-sm font-medium capitalize cursor-pointer flex-1">
              {key.replace('_', ' ')} {key === 'wheelchair_lift' && <span className="text-gray-400 font-normal text-xs ml-1">(Optional)</span>}
            </Label>
          </div>
        ))}
      </div>

      {!allChecked && (
        <div className="flex items-start gap-2 p-3 bg-amber-50 rounded-lg mb-6">
          <AlertCircle size={16} className="text-amber-600 mt-0.5" />
          <p className="text-xs text-amber-800">All mandatory safety items must be verified before you can access the route details.</p>
        </div>
      )}

      <Button 
        className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg" 
        disabled={!allChecked}
        onClick={onComplete}
      >
        Confirm & Start Route
      </Button>
    </Card>
  );
};

export default VehicleChecklist;
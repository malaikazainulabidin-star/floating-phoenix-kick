"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ShieldCheck, AlertCircle, UserCheck, HeartPulse, FileText } from 'lucide-react';

interface PASafetyCheckProps {
  onComplete: () => void;
}

const PASafetyCheck = ({ onComplete }: PASafetyCheckProps) => {
  const [checks, setChecks] = useState({
    id_badge: false,
    first_aid_kit: false,
    student_profiles: false,
    safeguarding_ready: false,
    mobile_charged: false,
  });

  const allChecked = Object.values(checks).every(value => value);

  const handleToggle = (id: keyof typeof checks) => {
    setChecks(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <Card className="p-6 border-none shadow-lg bg-white">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-purple-100 rounded-lg">
          <UserCheck className="text-purple-600" size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">PA Readiness Check</h2>
          <p className="text-sm text-gray-500">Safeguarding verification for today's route</p>
        </div>
      </div>

      <div className="space-y-4 mb-8">
        <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100">
          <Checkbox id="id_badge" checked={checks.id_badge} onCheckedChange={() => handleToggle('id_badge')} />
          <Label htmlFor="id_badge" className="text-sm font-medium cursor-pointer flex-1 flex items-center gap-2">
            <ShieldCheck size={14} className="text-purple-500" /> GCC ID Badge Visible
          </Label>
        </div>
        <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100">
          <Checkbox id="first_aid_kit" checked={checks.first_aid_kit} onCheckedChange={() => handleToggle('first_aid_kit')} />
          <Label htmlFor="first_aid_kit" className="text-sm font-medium cursor-pointer flex-1 flex items-center gap-2">
            <HeartPulse size={14} className="text-purple-500" /> First Aid Kit Present
          </Label>
        </div>
        <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100">
          <Checkbox id="student_profiles" checked={checks.student_profiles} onCheckedChange={() => handleToggle('student_profiles')} />
          <Label htmlFor="student_profiles" className="text-sm font-medium cursor-pointer flex-1 flex items-center gap-2">
            <FileText size={14} className="text-purple-500" /> Student SEND Profiles Reviewed
          </Label>
        </div>
        <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100">
          <Checkbox id="safeguarding_ready" checked={checks.safeguarding_ready} onCheckedChange={() => handleToggle('safeguarding_ready')} />
          <Label htmlFor="safeguarding_ready" className="text-sm font-medium cursor-pointer flex-1">
            Safeguarding Protocols Confirmed
          </Label>
        </div>
        <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100">
          <Checkbox id="mobile_charged" checked={checks.mobile_charged} onCheckedChange={() => handleToggle('mobile_charged')} />
          <Label htmlFor="mobile_charged" className="text-sm font-medium cursor-pointer flex-1">
            Emergency Mobile Charged
          </Label>
        </div>
      </div>

      {!allChecked && (
        <div className="flex items-start gap-2 p-3 bg-amber-50 rounded-lg mb-6">
          <AlertCircle size={16} className="text-amber-600 mt-0.5" />
          <p className="text-xs text-amber-800">Please verify all safeguarding items to proceed to the route.</p>
        </div>
      )}

      <Button 
        className="w-full bg-purple-600 hover:bg-purple-700 py-6 text-lg" 
        disabled={!allChecked}
        onClick={onComplete}
      >
        Confirm & Start Session
      </Button>
    </Card>
  );
};

export default PASafetyCheck;
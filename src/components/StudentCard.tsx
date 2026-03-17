"use client";

import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface StudentProps {
  student: {
    id: string;
    name: string;
    address: string;
    phone: string;
    requirements: string;
    status: 'pending' | 'picked-up' | 'absent';
    time?: string;
  };
  onStatusChange: (id: string, status: 'picked-up' | 'absent') => void;
}

const StudentCard = ({ student, onStatusChange }: StudentProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-4"
    >
      <Card className="p-4 border-l-4 border-l-blue-500 shadow-sm">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="font-bold text-lg text-gray-900">{student.name}</h3>
            <div className="flex items-center text-gray-500 text-sm mt-1">
              <MapPin size={14} className="mr-1" />
              {student.address}
            </div>
          </div>
          {student.status !== 'pending' && (
            <Badge variant={student.status === 'picked-up' ? 'default' : 'destructive'} className="capitalize">
              {student.status.replace('-', ' ')}
            </Badge>
          )}
        </div>

        <div className="bg-amber-50 p-2 rounded-lg mb-4 flex items-start gap-2">
          <AlertCircle size={16} className="text-amber-600 mt-0.5 shrink-0" />
          <p className="text-xs text-amber-800 font-medium">{student.requirements}</p>
        </div>

        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 gap-2"
            onClick={() => window.open(`tel:${student.phone}`)}
          >
            <Phone size={14} /> Call
          </Button>
          
          {student.status === 'pending' && (
            <>
              <Button 
                variant="destructive" 
                size="sm" 
                className="flex-1 gap-2"
                onClick={() => onStatusChange(student.id, 'absent')}
              >
                Absent
              </Button>
              <Button 
                variant="default" 
                size="sm" 
                className="flex-1 gap-2 bg-green-600 hover:bg-green-700"
                onClick={() => onStatusChange(student.id, 'picked-up')}
              >
                <CheckCircle2 size={14} /> Pick Up
              </Button>
            </>
          )}
        </div>
        
        {student.time && (
          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center text-xs text-gray-400">
            <Clock size={12} className="mr-1" />
            Logged at {student.time}
          </div>
        )}
      </Card>
    </motion.div>
  );
};

export default StudentCard;
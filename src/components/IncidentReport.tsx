"use client";

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertTriangle, Send } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const IncidentReport = () => {
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showSuccess("Incident report submitted to Admin and GCC");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="fixed bottom-24 right-6 rounded-full w-14 h-14 shadow-xl bg-white border-red-100 text-red-600 hover:bg-red-50 z-40 md:bottom-6">
          <AlertTriangle size={24} />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle size={20} /> Report Incident
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Incident Type</label>
            <Select required>
              <SelectTrigger>
                <SelectValue placeholder="Select type..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="behavioral">Behavioral Issue</SelectItem>
                <SelectItem value="medical">Medical Concern</SelectItem>
                <SelectItem value="traffic">Traffic/Delay</SelectItem>
                <SelectItem value="vehicle">Vehicle Fault</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Details</label>
            <Textarea 
              placeholder="Describe what happened..." 
              className="min-h-[120px]"
              required
            />
          </div>
          <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 gap-2">
            <Send size={16} /> Submit Report
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default IncidentReport;
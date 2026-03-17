"use client";

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import StudentCard from '@/components/StudentCard';
import VehicleChecklist from '@/components/VehicleChecklist';
import IncidentReport from '@/components/IncidentReport';
import ChatDrawer from '@/components/ChatDrawer';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { User, ShieldCheck, Calendar, Info, Settings, Map as MapIcon } from 'lucide-react';
import { showSuccess } from '@/utils/toast';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';

const MOCK_STUDENTS = [
  { id: '1', name: 'James Wilson', address: '12 High St, Cheltenham', phone: '07700900123', requirements: 'Wheelchair access required. Needs quiet environment.', status: 'pending' as const },
  { id: '2', name: 'Sophie Taylor', address: '45 Park Rd, Gloucester', phone: '07700900456', requirements: 'Visual impairment. Assist to the door.', status: 'pending' as const },
  { id: '3', name: 'Oliver Brown', address: '78 Oak Ln, Stroud', phone: '07700900789', requirements: 'Autism spectrum. Prefers front seat.', status: 'pending' as const },
];

const DriverApp = () => {
  const [amStudents, setAmStudents] = useState(MOCK_STUDENTS);
  const [pmStudents, setPmStudents] = useState(MOCK_STUDENTS.map(s => ({ ...s, status: 'pending' as const })));
  const [isVerified, setIsVerified] = useState(false);
  const [activeTab, setActiveTab] = useState('AM');

  const handleStatusChange = (id: string, status: 'picked-up' | 'absent', session: 'AM' | 'PM') => {
    const setter = session === 'AM' ? setAmStudents : setPmStudents;
    setter(prev => prev.map(s => 
      s.id === id ? { ...s, status, time: format(new Date(), 'HH:mm') } : s
    ));
    
    const studentName = (session === 'AM' ? amStudents : pmStudents).find(s => s.id === id)?.name;
    const actionText = status === 'picked-up' ? (session === 'AM' ? 'Picked up' : 'Dropped off') : 'Marked absent';
    showSuccess(`${actionText}: ${studentName}`);
  };

  const currentStudents = activeTab === 'AM' ? amStudents : pmStudents;
  const completedCount = currentStudents.filter(s => s.status !== 'pending').length;

  if (!isVerified) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="w-full max-w-md">
          <VehicleChecklist onComplete={() => setIsVerified(true)} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pl-64">
      <Navigation />
      <IncidentReport />
      <ChatDrawer />
      
      <header className="bg-white border-b border-gray-200 p-6 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Route GL52-A</h1>
            <p className="text-gray-500 flex items-center gap-2">
              <Calendar size={14} /> {format(new Date(), 'EEEE, do MMMM')}
            </p>
          </div>
          <Link to="/map">
            <Button variant="outline" className="gap-2 border-blue-200 text-blue-600 hover:bg-blue-50">
              <MapIcon size={18} /> View Map
            </Button>
          </Link>
        </div>
      </header>

      <main className="p-6 max-w-2xl mx-auto">
        <Link to="/driver-profile">
          <Card className="p-4 mb-6 bg-blue-600 text-white border-none shadow-lg hover:bg-blue-700 transition-colors cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <User size={24} />
              </div>
              <div>
                <p className="text-blue-100 text-sm">Logged in as</p>
                <h2 className="font-bold text-lg">Robert Davies</h2>
                <p className="text-xs text-blue-200">Vehicle: Ford Transit (RX21 KLY)</p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <ShieldCheck className="text-green-300" size={24} />
                <Settings className="text-white/50 group-hover:text-white transition-colors" size={20} />
              </div>
            </div>
          </Card>
        </Link>

        <Tabs defaultValue="AM" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="AM" className="text-lg py-3">AM Pickup</TabsTrigger>
            <TabsTrigger value="PM" className="text-lg py-3">PM Dropoff</TabsTrigger>
          </TabsList>
          
          <TabsContent value="AM" className="mt-0 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-700">Morning Route</h3>
              <div className="flex items-center gap-1 text-xs text-blue-600 font-medium">
                <Info size={12} /> Tap student for full SEND details
              </div>
            </div>
            {amStudents.map(student => (
              <div key={student.id} className="relative">
                <Link to={`/student/${student.id}`} className="absolute top-4 right-4 z-10 text-blue-500 hover:text-blue-700">
                  <Info size={20} />
                </Link>
                <StudentCard 
                  student={student} 
                  onStatusChange={(id, status) => handleStatusChange(id, status, 'AM')}
                />
              </div>
            ))}
          </TabsContent>
          
          <TabsContent value="PM" className="mt-0 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-700">Afternoon Route</h3>
              <div className="flex items-center gap-1 text-xs text-blue-600 font-medium">
                <Info size={12} /> Tap student for full SEND details
              </div>
            </div>
            {pmStudents.map(student => (
              <div key={student.id} className="relative">
                <Link to={`/student/${student.id}`} className="absolute top-4 right-4 z-10 text-blue-500 hover:text-blue-700">
                  <Info size={20} />
                </Link>
                <StudentCard 
                  student={student} 
                  onStatusChange={(id, status) => handleStatusChange(id, status, 'PM')}
                />
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default DriverApp;
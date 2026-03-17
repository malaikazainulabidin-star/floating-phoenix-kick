"use client";

import React, { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import StudentDatabase from '@/components/StudentDatabase';
import DriverDatabase from '@/components/DriverDatabase';
import StaffDatabase from '@/components/StaffDatabase';
import FleetDatabase from '@/components/FleetDatabase';
import RouteDatabase from '@/components/RouteDatabase';
import BroadcastCenter from '@/components/BroadcastCenter';
import NotificationCenter from '@/components/NotificationCenter';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, 
  Bus, 
  ShieldCheck, 
  FileCheck, 
  Truck,
  RefreshCw,
  Wifi,
  UserCog,
  Activity,
  MessageSquare,
  Map as MapIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { showSuccess, showLoading, dismissToast } from '@/utils/toast';

const AdminDashboard = () => {
  const [isVerifying, setIsVerifying] = useState(false);
  const [lastSync, setLastSync] = useState(new Date());
  const [isSyncing, setIsSyncing] = useState(false);
  const [liveLogs, setLiveLogs] = useState([
    { id: 1, driver: 'Robert Davies', student: 'James Wilson', action: 'Picked Up', time: '08:12', status: 'verified' },
    { id: 2, driver: 'Sarah Jenkins', student: 'Emma Thompson', action: 'Absent', time: '08:15', status: 'verified' },
    { id: 3, driver: 'Michael Owen', student: 'Leo Garcia', action: 'Picked Up', time: '08:22', status: 'pending' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsSyncing(true);
      
      setTimeout(() => {
        setIsSyncing(false);
        setLastSync(new Date());
        
        const actions = ['Picked Up', 'Dropped Off', 'Arrived at School', 'Safety Check Complete'];
        const drivers = ['Robert Davies', 'Sarah Jenkins', 'Michael Owen', 'Linda Thompson'];
        const students = ['James Wilson', 'Sophie Taylor', 'Oliver Brown', 'Emma Thompson'];
        
        const newLog = {
          id: Date.now(),
          driver: drivers[Math.floor(Math.random() * drivers.length)],
          student: students[Math.floor(Math.random() * students.length)],
          action: actions[Math.floor(Math.random() * actions.length)],
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: Math.random() > 0.2 ? 'verified' : 'pending'
        };
        
        setLiveLogs(prev => [newLog, ...prev].slice(0, 10));
      }, 1500);
    }, 15000);
    
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: 'Active Routes', value: '24', icon: Bus, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Total Students', value: '142', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Fleet Health', value: '92%', icon: Truck, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'GCC Compliant', value: '96%', icon: ShieldCheck, color: 'text-blue-600', bg: 'bg-blue-50' },
  ];

  const handleAutoVerify = () => {
    setIsVerifying(true);
    const toastId = showLoading("Running GCC Document Auto-Verification...");
    setTimeout(() => {
      setIsVerifying(false);
      dismissToast(toastId);
      showSuccess("All pending documents verified against GCC database");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pl-64">
      <Navigation />
      
      <header className="bg-white border-b border-gray-200 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Gloucestershire Transport Admin</h1>
              <p className="text-gray-500">Special Educational Needs & Disabilities (SEND) Oversight</p>
            </div>
            <div className="flex gap-3 items-center">
              <NotificationCenter />
              <Button className="bg-blue-600 hover:bg-blue-700 gap-2" onClick={handleAutoVerify} disabled={isVerifying}>
                <FileCheck size={16} /> Auto-Verify Docs
              </Button>
            </div>
          </div>
          
          <div className="flex items-center gap-4 p-2 bg-blue-50/50 rounded-lg border border-blue-100">
            <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-wider">
              <Wifi size={12} className={isSyncing ? "animate-pulse" : ""} />
              Live Sync Active
            </div>
            <div className="h-4 w-px bg-blue-200" />
            <div className="text-[10px] text-blue-500">
              Last data received from Driver/PA apps: <span className="font-bold">{lastSync.toLocaleTimeString()}</span>
            </div>
            {isSyncing && (
              <RefreshCw size={10} className="animate-spin text-blue-400 ml-auto" />
            )}
          </div>
        </div>
      </header>

      <main className="p-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <Card key={i} className="p-4 border-none shadow-sm">
              <div className={`${stat.bg} w-10 h-10 rounded-lg flex items-center justify-center mb-3`}>
                <stat.icon className={stat.color} size={20} />
              </div>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="students" className="w-full">
          <TabsList className="mb-6 bg-white p-1 rounded-xl shadow-sm border border-gray-100 flex-wrap h-auto">
            <TabsTrigger value="students" className="rounded-lg px-4 gap-2">
              <Users size={14} /> Students
            </TabsTrigger>
            <TabsTrigger value="routes" className="rounded-lg px-4 gap-2">
              <MapIcon size={14} /> Routes
            </TabsTrigger>
            <TabsTrigger value="broadcast" className="rounded-lg px-4 gap-2">
              <MessageSquare size={14} /> Broadcast
            </TabsTrigger>
            <TabsTrigger value="crew" className="rounded-lg px-4 gap-2">
              <Bus size={14} /> Field Crew
            </TabsTrigger>
            <TabsTrigger value="staff" className="rounded-lg px-4 gap-2">
              <UserCog size={14} /> Office Staff
            </TabsTrigger>
            <TabsTrigger value="fleet" className="rounded-lg px-4 gap-2">
              <Truck size={14} /> Fleet
            </TabsTrigger>
            <TabsTrigger value="logs" className="rounded-lg px-4 gap-2">
              <Activity size={14} /> Live Feed
            </TabsTrigger>
          </TabsList>

          <TabsContent value="students">
            <StudentDatabase />
          </TabsContent>

          <TabsContent value="routes">
            <RouteDatabase />
          </TabsContent>

          <TabsContent value="broadcast">
            <BroadcastCenter />
          </TabsContent>

          <TabsContent value="crew">
            <DriverDatabase />
          </TabsContent>

          <TabsContent value="staff">
            <StaffDatabase />
          </TabsContent>

          <TabsContent value="fleet">
            <FleetDatabase />
          </TabsContent>

          <TabsContent value="logs">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Activity size={20} className="text-blue-600" /> Real-Time Activity Feed
                </h2>
                <Card className="overflow-hidden border-none shadow-sm">
                  <div className="divide-y divide-gray-100">
                    {liveLogs.map((log) => (
                      <div key={log.id} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                            log.action.includes('Picked') ? 'bg-blue-600' : 
                            log.action.includes('School') ? 'bg-green-600' : 'bg-gray-400'
                          }`}>
                            {log.driver.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{log.driver}</p>
                            <p className="text-sm text-gray-500">
                              <span className="font-bold text-blue-600">{log.action}</span>: {log.student}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900">{log.time}</p>
                          <Badge variant={log.status === 'verified' ? 'default' : 'outline'} className="text-[10px] h-5">
                            {log.status.toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900 mb-4">System Health</h2>
                <Card className="p-4 border-none shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Field App Sync</span>
                    <div className="flex items-center gap-1 text-green-500 text-xs font-bold">
                      <Wifi size={12} /> Connected
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">GCC API Link</span>
                    <Badge className="bg-green-100 text-green-700 border-none text-[10px]">Stable</Badge>
                  </div>
                  <hr className="border-gray-100" />
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-xs text-blue-700 font-medium mb-1">Data Integrity</p>
                    <p className="text-sm font-bold text-blue-900">100% Synchronized</p>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AdminDashboard;
"use client";

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import DocumentUpload from '@/components/DocumentUpload';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  ShieldCheck, 
  FileText, 
  Truck, 
  LogOut,
  AlertCircle,
  RefreshCw,
  ExternalLink,
  ShieldAlert,
  Globe,
  Gavel
} from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const DriverProfile = () => {
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, string>>({});
  const [isSyncing, setIsSyncing] = useState(false);
  const [complianceStatus, setComplianceStatus] = useState<'verified' | 'pending' | 'action-required'>('verified');

  const staffData = {
    name: 'Robert Davies',
    id: 'STF-9921',
    role: 'Driver',
    vehicle: {
      make: 'Ford Transit',
      reg: 'RX21 KLY',
      lastService: '15/01/2024',
      insuranceExpiry: '30/09/2024'
    }
  };

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      showSuccess("Compliance status synced with GCC Portal");
      setComplianceStatus('verified');
    }, 2000);
  };

  const handleUploadComplete = (label: string, expiry?: string) => {
    setUploadedDocs(prev => ({ ...prev, [label]: expiry || 'Verified' }));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pl-64">
      <Navigation />
      
      <header className="bg-white border-b border-gray-200 p-6">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">My Staff Profile</h1>
          <Button variant="ghost" className="text-red-600 hover:text-red-700 hover:bg-red-50">
            <LogOut size={18} className="mr-2" /> Logout
          </Button>
        </div>
      </header>

      <main className="p-6 max-w-2xl mx-auto space-y-6">
        <Card className={`p-4 border-none shadow-sm flex items-center justify-between ${
          complianceStatus === 'verified' ? 'bg-green-600 text-white' : 'bg-amber-500 text-white'
        }`}>
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <ShieldCheck size={24} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider opacity-80">GCC Compliance Status</p>
              <h3 className="text-lg font-bold">
                {complianceStatus === 'verified' ? 'Fully Compliant' : 'Verification Pending'}
              </h3>
            </div>
          </div>
          <Button 
            variant="secondary" 
            size="sm" 
            className="bg-white/20 hover:bg-white/30 border-none text-white gap-2"
            onClick={handleSync}
            disabled={isSyncing}
          >
            <RefreshCw size={14} className={isSyncing ? "animate-spin" : ""} />
            {isSyncing ? "Syncing..." : "Sync with GCC"}
          </Button>
        </Card>

        <Card className="p-6 border-none shadow-sm flex items-center gap-6">
          <div className="w-24 h-24 bg-blue-600 rounded-2xl flex items-center justify-center text-white">
            <User size={48} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{staffData.name}</h2>
            <p className="text-gray-500">Staff ID: {staffData.id}</p>
            <div className="flex gap-2 mt-2">
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none">{staffData.role}</Badge>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">Active</Badge>
            </div>
          </div>
        </Card>

        <Tabs defaultValue="documents" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="documents">Compliance Docs</TabsTrigger>
            <TabsTrigger value="vehicle">Vehicle Details</TabsTrigger>
          </TabsList>

          <TabsContent value="documents" className="space-y-6">
            <Card className="p-6 border-none shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <FileText size={20} className="text-blue-600" /> Required Documents
                </h3>
                <Badge variant="outline" className="text-blue-600">
                  {Object.keys(uploadedDocs).length}/10 Uploaded
                </Badge>
              </div>

              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <DocumentUpload label="Driving License (Front)" onUploadComplete={handleUploadComplete} />
                  <DocumentUpload label="Driving License (Back)" onUploadComplete={handleUploadComplete} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <DocumentUpload label="Taxi Badge (Front)" onUploadComplete={handleUploadComplete} />
                  <DocumentUpload label="Taxi Badge (Back)" onUploadComplete={handleUploadComplete} />
                </div>
                <DocumentUpload label="Enhanced DBS Certificate" onUploadComplete={handleUploadComplete} />
                <DocumentUpload label="Right to Work in UK" onUploadComplete={handleUploadComplete} />
                <DocumentUpload label="Safeguarding Training" onUploadComplete={handleUploadComplete} />
                <DocumentUpload label="First Aid Qualification" onUploadComplete={handleUploadComplete} />
                <DocumentUpload label="PATS Training Certificate" onUploadComplete={handleUploadComplete} />
                <DocumentUpload label="Vehicle Insurance Policy" onUploadComplete={handleUploadComplete} />
              </div>

              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 flex gap-3">
                <AlertCircle className="text-blue-600 shrink-0" size={20} />
                <div className="space-y-1">
                  <p className="text-xs text-blue-800 font-bold">Licensing Authority Compliance</p>
                  <p className="text-[10px] text-blue-700 leading-relaxed">
                    Drivers must ensure their Taxi Badge and Licensing Authority details are kept up to date. Failure to provide valid documentation will result in immediate suspension from the GCC network.
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="vehicle" className="space-y-6">
            <Card className="p-6 border-none shadow-sm space-y-4">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <Truck size={20} className="text-blue-600" /> Assigned Vehicle
              </h3>
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-blue-900 font-bold text-lg">{staffData.vehicle.make}</p>
                    <p className="text-blue-700 font-mono font-bold">{staffData.vehicle.reg}</p>
                  </div>
                  <Badge className="bg-blue-600">Primary</Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-blue-600/60 text-xs uppercase font-bold">Last Service</p>
                    <p className="text-blue-900 font-medium">{staffData.vehicle.lastService}</p>
                  </div>
                  <div>
                    <p className="text-blue-600/60 text-xs uppercase font-bold">Insurance Due</p>
                    <p className="text-blue-900 font-medium">{staffData.vehicle.insuranceExpiry}</p>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-center">
          <Button variant="link" className="text-xs text-gray-400 gap-1">
            View GCC Transport Policy <ExternalLink size={10} />
          </Button>
        </div>
      </main>
    </div>
  );
};

export default DriverProfile;
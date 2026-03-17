"use client";

import React from 'react';
import Navigation from '@/components/Navigation';
import DailyRunCard from '@/components/DailyRunCard';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  PoundSterling, 
  Download, 
  Calendar, 
  TrendingUp,
  FileText,
  ArrowUpRight
} from 'lucide-react';

const Invoices = () => {
  const dailyRuns = [
    { date: 'Mon, 12 May', routeId: 'GL52-A', students: 3, status: 'completed' as const, amount: 45.00 },
    { date: 'Tue, 13 May', routeId: 'GL52-A', students: 3, status: 'completed' as const, amount: 45.00 },
    { date: 'Wed, 14 May', routeId: 'GL52-A', students: 2, status: 'completed' as const, amount: 45.00 },
    { date: 'Thu, 15 May', routeId: 'GL52-A', students: 3, status: 'pending' as const, amount: 45.00 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pl-64">
      <Navigation />
      
      <header className="bg-white border-b border-gray-200 p-6">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Earnings & Invoices</h1>
          <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
            <Download size={18} /> Export Monthly Report
          </Button>
        </div>
      </header>

      <main className="p-6 max-w-4xl mx-auto space-y-6">
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="p-6 border-none shadow-sm bg-blue-600 text-white">
            <p className="text-blue-100 text-sm font-medium mb-1">This Month</p>
            <h3 className="text-3xl font-bold">£1,240.00</h3>
            <div className="flex items-center gap-1 text-blue-200 text-xs mt-2">
              <TrendingUp size={14} /> +12% from last month
            </div>
          </Card>
          <Card className="p-6 border-none shadow-sm bg-white">
            <p className="text-gray-500 text-sm font-medium mb-1">Pending Payment</p>
            <h3 className="text-3xl font-bold text-gray-900">£180.00</h3>
            <p className="text-xs text-amber-600 mt-2 font-medium">Processing by GCC</p>
          </Card>
          <Card className="p-6 border-none shadow-sm bg-white">
            <p className="text-gray-500 text-sm font-medium mb-1">Total Runs</p>
            <h3 className="text-3xl font-bold text-gray-900">28</h3>
            <p className="text-xs text-gray-400 mt-2">Current billing cycle</p>
          </Card>
        </div>

        <Tabs defaultValue="daily" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="daily">Daily Runs</TabsTrigger>
            <TabsTrigger value="monthly">Monthly Invoices</TabsTrigger>
          </TabsList>

          <TabsContent value="daily" className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-bold text-gray-900">Recent Activity</h2>
              <Button variant="ghost" size="sm" className="text-blue-600">View All</Button>
            </div>
            <div className="grid gap-4">
              {dailyRuns.map((run, i) => (
                <DailyRunCard key={i} {...run} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="monthly">
            <Card className="border-none shadow-sm overflow-hidden">
              <div className="divide-y divide-gray-100">
                {[
                  { month: 'April 2024', amount: '£1,450.00', status: 'Paid', date: '05/05/2024' },
                  { month: 'March 2024', amount: '£1,320.00', status: 'Paid', date: '04/04/2024' },
                  { month: 'February 2024', amount: '£1,180.00', status: 'Paid', date: '03/03/2024' },
                ].map((inv, i) => (
                  <div key={i} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">
                        <FileText size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{inv.month}</p>
                        <p className="text-xs text-gray-500">Processed on {inv.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="font-bold text-gray-900">{inv.amount}</p>
                        <span className="text-[10px] font-bold text-green-600 uppercase">{inv.status}</span>
                      </div>
                      <Button variant="ghost" size="icon">
                        <Download size={18} className="text-gray-400" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Invoices;
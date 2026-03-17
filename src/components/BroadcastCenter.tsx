"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Send, 
  MessageSquare, 
  Users, 
  AlertTriangle, 
  CheckCircle2,
  Smartphone,
  MessageCircle
} from 'lucide-react';
import { showSuccess, showLoading, dismissToast } from '@/utils/toast';

const BroadcastCenter = () => {
  const [message, setMessage] = useState('');
  const [target, setTarget] = useState<'all' | 'selected'>('all');
  const [channels, setChannels] = useState({ app: true, whatsapp: false });
  const [selectedRoutes, setSelectedRoutes] = useState<string[]>([]);

  const routes = [
    { id: 'GL52-A', driver: 'Robert Davies' },
    { id: 'GL10-B', driver: 'Sarah Jenkins' },
    { id: 'GL05-D', driver: 'Michael Owen' },
    { id: 'GL01-C', driver: 'Unassigned' },
  ];

  const handleSend = () => {
    if (!message.trim()) return;
    
    const toastId = showLoading("Sending broadcast...");
    
    setTimeout(() => {
      dismissToast(toastId);
      showSuccess(`Update sent to ${target === 'all' ? 'all active routes' : selectedRoutes.length + ' selected routes'}`);
      setMessage('');
      setSelectedRoutes([]);
    }, 1500);
  };

  const toggleRoute = (id: string) => {
    setSelectedRoutes(prev => 
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    );
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2 p-6 border-none shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <MessageSquare size={20} className="text-blue-600" /> Compose Broadcast
          </h2>
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-100">
            Priority: High
          </Badge>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-sm font-bold text-gray-700">Message Content</Label>
            <Textarea 
              placeholder="e.g. Heavy traffic on A417. Please expect 15 min delays for all Cheltenham routes." 
              className="min-h-[150px] bg-gray-50 border-none focus-visible:ring-blue-500"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <p className="text-[10px] text-gray-400">Character count: {message.length}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 space-y-3">
              <Label className="text-xs font-bold uppercase text-gray-400">Delivery Channels</Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="app" 
                    checked={channels.app} 
                    onCheckedChange={(checked) => setChannels(prev => ({ ...prev, app: !!checked }))}
                  />
                  <Label htmlFor="app" className="text-sm flex items-center gap-2 cursor-pointer">
                    <Smartphone size={14} className="text-blue-600" /> In-App Notification
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="whatsapp" 
                    checked={channels.whatsapp} 
                    onCheckedChange={(checked) => setChannels(prev => ({ ...prev, whatsapp: !!checked }))}
                  />
                  <Label htmlFor="whatsapp" className="text-sm flex items-center gap-2 cursor-pointer">
                    <MessageCircle size={14} className="text-green-600" /> WhatsApp Message
                  </Label>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 space-y-3">
              <Label className="text-xs font-bold uppercase text-gray-400">Target Audience</Label>
              <div className="flex flex-col gap-2">
                <Button 
                  variant={target === 'all' ? 'default' : 'outline'} 
                  size="sm" 
                  className="justify-start gap-2"
                  onClick={() => setTarget('all')}
                >
                  <Users size={14} /> All Active Routes
                </Button>
                <Button 
                  variant={target === 'selected' ? 'default' : 'outline'} 
                  size="sm" 
                  className="justify-start gap-2"
                  onClick={() => setTarget('selected')}
                >
                  <CheckCircle2 size={14} /> Select Specific
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Button 
          className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg gap-2"
          disabled={!message.trim() || (target === 'selected' && selectedRoutes.length === 0)}
          onClick={handleSend}
        >
          <Send size={20} /> Send Broadcast Now
        </Button>
      </Card>

      <Card className="p-6 border-none shadow-sm">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Users size={18} className="text-blue-600" /> 
          {target === 'all' ? 'Recipients (All)' : 'Select Recipients'}
        </h3>
        
        <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
          {routes.map((route) => (
            <div 
              key={route.id}
              onClick={() => target === 'selected' && toggleRoute(route.id)}
              className={`p-3 rounded-xl border transition-all cursor-pointer ${
                target === 'all' ? 'bg-gray-50 border-transparent opacity-70' :
                selectedRoutes.includes(route.id) ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-100 hover:border-blue-100'
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-bold text-sm text-gray-900">{route.id}</p>
                  <p className="text-xs text-gray-500">{route.driver}</p>
                </div>
                {target === 'selected' && selectedRoutes.includes(route.id) && (
                  <CheckCircle2 size={16} className="text-blue-600" />
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-100 flex gap-3">
          <AlertTriangle className="text-amber-600 shrink-0" size={18} />
          <p className="text-[10px] text-amber-800 leading-relaxed">
            <strong>Important:</strong> Mass updates are logged for audit purposes. Ensure traffic information is verified before broadcasting to avoid route confusion.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default BroadcastCenter;
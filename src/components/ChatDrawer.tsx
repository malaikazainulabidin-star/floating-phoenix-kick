"use client";

import React, { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MessageSquare, Send, User, ShieldCheck } from 'lucide-react';
import { format } from 'date-fns';

const ChatDrawer = () => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'GCC Admin', text: 'Good morning Robert, route GL52-A is clear today.', time: '07:45', type: 'received' },
    { id: 2, sender: 'You', text: 'Thanks, just starting the vehicle checks now.', time: '07:48', type: 'sent' },
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setMessages([...messages, {
      id: Date.now(),
      sender: 'You',
      text: input,
      time: format(new Date(), 'HH:mm'),
      type: 'sent'
    }]);
    setInput('');
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-xl bg-blue-600 border-none text-white hover:bg-blue-700 z-40">
          <MessageSquare size={24} />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col p-0">
        <SheetHeader className="p-6 border-b bg-blue-600 text-white">
          <SheetTitle className="text-white flex items-center gap-2">
            <ShieldCheck size={20} /> GCC Support Chat
          </SheetTitle>
          <p className="text-xs text-blue-100">Direct line to Gloucestershire Transport Office</p>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.type === 'sent' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                msg.type === 'sent' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-white text-gray-900 shadow-sm rounded-tl-none'
              }`}>
                <p className="font-bold text-[10px] mb-1 opacity-70">{msg.sender}</p>
                <p>{msg.text}</p>
                <p className="text-[10px] mt-1 text-right opacity-50">{msg.time}</p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="p-4 bg-white border-t flex gap-2">
          <Input 
            placeholder="Type a message..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="rounded-full bg-gray-100 border-none"
          />
          <Button type="submit" size="icon" className="rounded-full bg-blue-600 hover:bg-blue-700 shrink-0">
            <Send size={18} />
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  );
};

export default ChatDrawer;
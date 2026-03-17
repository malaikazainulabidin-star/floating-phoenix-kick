"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Upload, 
  Image as ImageIcon, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Loader2, 
  ArrowRightLeft,
  Save,
  Type,
  Calendar,
  Clock,
  User,
  Phone,
  XCircle
} from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';

const Admin = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [beforePreview, setBeforePreview] = useState<string | null>(null);
  const [afterPreview, setAfterPreview] = useState<string | null>(null);

  // Mock services state
  const [services, setServices] = useState([
    { id: 1, name: 'Haircut & Styling (Men)', price: '1500', category: 'Men' },
    { id: 2, name: 'Beard Grooming', price: '800', category: 'Men' },
    { id: 3, name: 'Haircut & Blowdry (Women)', price: '3500', category: 'Women' },
    { id: 4, name: 'Hydra Facial', price: '6000', category: 'Women' },
    { id: 5, name: 'Bridal Makeup', price: '35000', category: 'Women' },
  ]);

  // Mock bookings state
  const [bookings, setBookings] = useState([
    { id: 1, name: 'Ayesha Khan', phone: '0300 1234567', date: '2024-05-20', time: '14:00', service: 'Bridal Makeup', status: 'pending' },
    { id: 2, name: 'Zaid Ahmed', phone: '0321 9876543', date: '2024-05-21', time: '11:30', service: 'Haircut & Styling', status: 'confirmed' },
    { id: 3, name: 'Sana Malik', phone: '0345 5556667', date: '2024-05-20', time: '16:45', service: 'Hydra Facial', status: 'pending' },
  ]);

  const [newService, setNewService] = useState({ name: '', price: '', category: 'Women' });

  const handleUpdateService = (id: number, field: string, value: string) => {
    setServices(services.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleAddService = () => {
    if (!newService.name || !newService.price) return;
    setServices([...services, { ...newService, id: Date.now() }]);
    setNewService({ name: '', price: '', category: 'Women' });
    showSuccess("New service added to the list!");
  };

  const handleDeleteService = (id: number) => {
    setServices(services.filter(s => s.id !== id));
    showSuccess("Service removed.");
  };

  const handleBookingAction = (id: number, action: 'confirmed' | 'cancelled') => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: action } : b));
    showSuccess(`Booking ${action}!`);
  };

  const handleSaveAll = () => {
    showSuccess("All changes saved successfully!");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'single' | 'before' | 'after') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        if (type === 'single') setPreview(result);
        if (type === 'before') setBeforePreview(result);
        if (type === 'after') setAfterPreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setPreview(null);
      setBeforePreview(null);
      setAfterPreview(null);
      showSuccess("Content uploaded successfully!");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <div>
            <h1 className="text-4xl font-black text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-500 font-medium">Manage your salon's content, pricing, and bookings.</p>
          </div>
          <Button variant="outline" className="rounded-xl border-teal-200 text-teal-700" onClick={() => window.location.href = '/'}>
            View Live Site
          </Button>
        </div>

        <Tabs defaultValue="gallery" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-12 max-w-md bg-white p-1 rounded-2xl shadow-sm">
            <TabsTrigger value="gallery" className="rounded-xl font-bold">Gallery</TabsTrigger>
            <TabsTrigger value="services" className="rounded-xl font-bold">Prices & Content</TabsTrigger>
            <TabsTrigger value="bookings" className="rounded-xl font-bold">Bookings</TabsTrigger>
          </TabsList>

          <TabsContent value="gallery" className="space-y-12">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Standard Upload */}
              <Card className="p-8 border-none shadow-xl bg-white rounded-[32px]">
                <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                  <ImageIcon size={20} className="text-teal-600" /> Standard Upload
                </h3>
                <div className="space-y-6">
                  <div 
                    className="border-2 border-dashed border-teal-100 rounded-2xl p-4 text-center hover:bg-teal-50 transition-colors cursor-pointer relative overflow-hidden aspect-video flex flex-col items-center justify-center"
                    onClick={() => document.getElementById('pic-upload')?.click()}
                  >
                    {preview ? (
                      <img src={preview} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <>
                        <Upload size={40} className="text-teal-200 mb-2" />
                        <p className="text-xs text-gray-400 font-bold">Upload single photo</p>
                      </>
                    )}
                  </div>
                  <input type="file" id="pic-upload" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'single')} />
                  <Button className="w-full bg-teal-600 rounded-xl py-6 font-black" disabled={!preview || isUploading} onClick={handleUpload}>
                    Add to Gallery
                  </Button>
                </div>
              </Card>

              {/* Before & After Upload */}
              <Card className="p-8 border-none shadow-xl bg-white rounded-[32px]">
                <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                  <ArrowRightLeft size={20} className="text-indigo-600" /> Before & After
                </h3>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div 
                      className="border-2 border-dashed border-indigo-100 rounded-2xl p-4 text-center hover:bg-indigo-50 transition-colors cursor-pointer relative overflow-hidden aspect-square flex flex-col items-center justify-center"
                      onClick={() => document.getElementById('before-upload')?.click()}
                    >
                      {beforePreview ? (
                        <img src={beforePreview} alt="Before" className="absolute inset-0 w-full h-full object-cover" />
                      ) : (
                        <p className="text-[10px] text-gray-400 font-bold">Before Photo</p>
                      )}
                    </div>
                    <div 
                      className="border-2 border-dashed border-indigo-100 rounded-2xl p-4 text-center hover:bg-indigo-50 transition-colors cursor-pointer relative overflow-hidden aspect-square flex flex-col items-center justify-center"
                      onClick={() => document.getElementById('after-upload')?.click()}
                    >
                      {afterPreview ? (
                        <img src={afterPreview} alt="After" className="absolute inset-0 w-full h-full object-cover" />
                      ) : (
                        <p className="text-[10px] text-gray-400 font-bold">After Photo</p>
                      )}
                    </div>
                  </div>
                  <input type="file" id="before-upload" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'before')} />
                  <input type="file" id="after-upload" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'after')} />
                  <Button className="w-full bg-indigo-600 rounded-xl py-6 font-black" disabled={!beforePreview || !afterPreview || isUploading} onClick={handleUpload}>
                    Save Transformation
                  </Button>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="services" className="space-y-8">
            {/* Add New Service */}
            <Card className="p-8 border-none shadow-xl bg-white rounded-[32px]">
              <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                <Plus size={20} className="text-teal-600" /> Add New Service
              </h3>
              <div className="grid md:grid-cols-4 gap-4 items-end">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-gray-400">Service Name</Label>
                  <Input 
                    placeholder="e.g. Hair Coloring" 
                    value={newService.name}
                    onChange={(e) => setNewService({...newService, name: e.target.value})}
                    className="rounded-xl border-gray-100"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-gray-400">Price (Rs.)</Label>
                  <Input 
                    type="number" 
                    placeholder="1500" 
                    value={newService.price}
                    onChange={(e) => setNewService({...newService, price: e.target.value})}
                    className="rounded-xl border-gray-100"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-gray-400">Category</Label>
                  <select 
                    className="w-full p-2.5 rounded-xl border border-gray-100 bg-white text-sm font-bold outline-none focus:ring-2 focus:ring-teal-500"
                    value={newService.category}
                    onChange={(e) => setNewService({...newService, category: e.target.value})}
                  >
                    <option>Women</option>
                    <option>Men</option>
                    <option>Unisex</option>
                  </select>
                </div>
                <Button className="bg-teal-600 rounded-xl py-6 font-black" onClick={handleAddService}>
                  Add Service
                </Button>
              </div>
            </Card>

            {/* Manage Existing Services */}
            <Card className="p-8 border-none shadow-xl bg-white rounded-[32px]">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-black text-gray-900">Manage Content & Prices</h3>
                <Button className="bg-indigo-600 rounded-xl gap-2 px-8" onClick={handleSaveAll}>
                  <Save size={18} /> Save All Changes
                </Button>
              </div>
              
              <div className="space-y-4">
                {services.map((service) => (
                  <div key={service.id} className="grid md:grid-cols-12 items-center p-4 bg-gray-50 rounded-2xl gap-4 group">
                    <div className="md:col-span-5 space-y-1">
                      <Label className="text-[10px] font-bold uppercase text-gray-400">Service Name</Label>
                      <div className="relative">
                        <Type className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={14} />
                        <Input 
                          value={service.name} 
                          onChange={(e) => handleUpdateService(service.id, 'name', e.target.value)}
                          className="pl-9 rounded-xl border-transparent bg-white focus:bg-white font-bold text-gray-900"
                        />
                      </div>
                    </div>
                    <div className="md:col-span-3 space-y-1">
                      <Label className="text-[10px] font-bold uppercase text-gray-400">Category</Label>
                      <select 
                        className="w-full p-2.5 rounded-xl border-transparent bg-white text-sm font-bold outline-none focus:ring-2 focus:ring-teal-500"
                        value={service.category}
                        onChange={(e) => handleUpdateService(service.id, 'category', e.target.value)}
                      >
                        <option>Women</option>
                        <option>Men</option>
                        <option>Unisex</option>
                      </select>
                    </div>
                    <div className="md:col-span-3 space-y-1">
                      <Label className="text-[10px] font-bold uppercase text-gray-400">Price (Rs.)</Label>
                      <Input 
                        type="number" 
                        value={service.price} 
                        onChange={(e) => handleUpdateService(service.id, 'price', e.target.value)}
                        className="rounded-xl border-transparent bg-white focus:bg-white font-black text-teal-600"
                      />
                    </div>
                    <div className="md:col-span-1 flex justify-end pt-5">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full"
                        onClick={() => handleDeleteService(service.id)}
                      >
                        <Trash2 size={18} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-black text-gray-900">Appointment Requests</h3>
              <Badge className="bg-indigo-100 text-indigo-700 border-none px-4 py-1">
                {bookings.filter(b => b.status === 'pending').length} New Requests
              </Badge>
            </div>

            <div className="grid gap-4">
              {bookings.map((booking) => (
                <Card key={booking.id} className="p-6 border-none shadow-sm bg-white rounded-[32px] hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row justify-between gap-6">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400 shrink-0">
                        <User size={24} />
                      </div>
                      <div>
                        <h4 className="font-black text-gray-900 text-lg">{booking.name}</h4>
                        <div className="flex flex-wrap gap-4 mt-1">
                          <span className="text-xs text-gray-500 flex items-center gap-1"><Phone size={12} /> {booking.phone}</span>
                          <span className="text-xs text-teal-600 font-bold uppercase tracking-widest">{booking.service}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col md:items-end justify-center gap-2">
                      <div className="flex gap-4 text-sm font-bold text-gray-700">
                        <span className="flex items-center gap-1"><Calendar size={14} className="text-indigo-500" /> {booking.date}</span>
                        <span className="flex items-center gap-1"><Clock size={14} className="text-indigo-500" /> {booking.time}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        {booking.status === 'pending' ? (
                          <>
                            <Button 
                              size="sm" 
                              className="bg-teal-600 rounded-xl gap-1 px-4"
                              onClick={() => handleBookingAction(booking.id, 'confirmed')}
                            >
                              <CheckCircle2 size={14} /> Confirm
                            </Button>
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              className="text-red-500 hover:bg-red-50 rounded-xl gap-1 px-4"
                              onClick={() => handleBookingAction(booking.id, 'cancelled')}
                            >
                              <XCircle size={14} /> Cancel
                            </Button>
                          </>
                        ) : (
                          <Badge className={booking.status === 'confirmed' ? 'bg-green-100 text-green-700 border-none' : 'bg-red-100 text-red-700 border-none'}>
                            {booking.status.toUpperCase()}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
};

export default Admin;
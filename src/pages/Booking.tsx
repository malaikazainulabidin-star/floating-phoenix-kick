"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Clock, User, Phone, CheckCircle2 } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const Booking = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showSuccess("Appointment request sent! We will call you shortly.");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-white pt-20">
        <Navbar />
        <main className="max-w-md mx-auto px-4 py-32 text-center">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h1 className="text-3xl font-bold mb-4">Thank You!</h1>
          <p className="text-gray-600 mb-8">Your booking request has been received. Our team will contact you to confirm the time.</p>
          <Button onClick={() => window.location.href = '/'} className="bg-teal-600 rounded-full px-8">
            Back to Home
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <Navbar />
      
      <main className="max-w-3xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Book Appointment</h1>
          <p className="text-gray-500">Fill in the details below and we'll handle the rest.</p>
        </div>

        <Card className="p-8 border-none shadow-xl bg-white rounded-3xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-sm font-bold text-gray-700">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <Input className="pl-10 rounded-xl border-gray-200" placeholder="Enter your name" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-bold text-gray-700">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <Input className="pl-10 rounded-xl border-gray-200" placeholder="03XX XXXXXXX" required />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-sm font-bold text-gray-700">Preferred Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <Input type="date" className="pl-10 rounded-xl border-gray-200" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-bold text-gray-700">Preferred Time</Label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <Input type="time" className="pl-10 rounded-xl border-gray-200" required />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-bold text-gray-700">Service Category</Label>
              <Select required>
                <SelectTrigger className="rounded-xl border-gray-200">
                  <SelectValue placeholder="Select a service..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hair">Haircut & Styling</SelectItem>
                  <SelectItem value="skin">Skin Care / Facial</SelectItem>
                  <SelectItem value="makeup">Makeup & Bridal</SelectItem>
                  <SelectItem value="grooming">Men's Grooming</SelectItem>
                  <SelectItem value="other">Other Services</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 py-6 text-lg rounded-xl shadow-lg shadow-teal-100">
              Request Appointment
            </Button>
          </form>
        </Card>

        <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
          <div className="p-4">
            <h4 className="font-bold text-gray-900 mb-1">Opening Hours</h4>
            <p className="text-sm text-gray-500">11:00 AM - 09:00 PM</p>
          </div>
          <div className="p-4">
            <h4 className="font-bold text-gray-900 mb-1">Location</h4>
            <p className="text-sm text-gray-500">China Scheme, Lahore</p>
          </div>
          <div className="p-4">
            <h4 className="font-bold text-gray-900 mb-1">Call Us</h4>
            <div className="flex flex-col text-sm text-gray-500">
              <span>+92 346 8908801</span>
              <span>+92 300 3500922</span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Booking;
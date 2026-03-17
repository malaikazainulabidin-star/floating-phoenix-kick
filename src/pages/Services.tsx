"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sparkles, Heart, User, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
  const menServices = [
    { name: 'Haircut & Styling', price: 'Rs. 1,500', desc: 'Precision cut tailored to your face shape.', color: 'border-l-indigo-500' },
    { name: 'Beard Grooming', price: 'Rs. 800', desc: 'Trim, shape, and hot towel treatment.', color: 'border-l-blue-500' },
    { name: 'Men\'s Facial', price: 'Rs. 2,500', desc: 'Deep cleansing and hydration for men\'s skin.', color: 'border-l-teal-500' },
    { name: 'Groom Package', price: 'Rs. 15,000', desc: 'Complete makeover for your big day.', color: 'border-l-amber-500' },
  ];

  const womenServices = [
    { name: 'Haircut & Blowdry', price: 'Rs. 3,500', desc: 'Modern styles and professional finish.', color: 'border-l-rose-500' },
    { name: 'Hair Coloring', price: 'Rs. 8,000+', desc: 'Balayage, highlights, or full color.', color: 'border-l-pink-500' },
    { name: 'Hydra Facial', price: 'Rs. 6,000', desc: 'Advanced skin rejuvenation treatment.', color: 'border-l-purple-500' },
    { name: 'Bridal Makeup', price: 'Rs. 35,000', desc: 'Exquisite bridal look by senior artists.', color: 'border-l-rose-600' },
  ];

  const packages = [
    { 
      name: "The Glow Up", 
      price: "Rs. 8,500", 
      items: ["Hydra Facial", "Hair Styling", "Manicure & Pedicure"],
      color: "from-teal-500 to-indigo-600"
    },
    { 
      name: "Bridal Bliss", 
      price: "Rs. 45,000", 
      items: ["Bridal Makeup", "Hair Styling", "Pre-Bridal Facial", "Nail Art"],
      color: "from-rose-500 to-pink-600"
    },
    { 
      name: "The Gentleman", 
      price: "Rs. 4,500", 
      items: ["Haircut", "Beard Sculpting", "Express Facial", "Head Massage"],
      color: "from-indigo-600 to-blue-700"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      <Navbar />
      
      <header className="bg-gradient-to-r from-teal-600 via-indigo-600 to-rose-500 py-24 text-center text-white">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto px-4"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-6">Our Services</h1>
          <p className="text-white/90 text-xl font-medium">Premium beauty and grooming treatments for everyone.</p>
        </motion.div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-20">
        <Tabs defaultValue="women" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-16 max-w-md mx-auto bg-gray-100 p-1.5 rounded-[24px]">
            <TabsTrigger value="women" className="rounded-[20px] py-4 font-black data-[state=active]:bg-rose-500 data-[state=active]:text-white transition-all">
              <Heart size={18} className="mr-2" /> For Her
            </TabsTrigger>
            <TabsTrigger value="men" className="rounded-[20px] py-4 font-black data-[state=active]:bg-indigo-600 data-[state=active]:text-white transition-all">
              <User size={18} className="mr-2" /> For Him
            </TabsTrigger>
          </TabsList>

          <TabsContent value="women" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid md:grid-cols-2 gap-8">
              {womenServices.map((service, i) => (
                <Card key={i} className={`p-8 border-none border-l-8 ${service.color} bg-white shadow-xl hover:shadow-2xl transition-all rounded-[32px]`}>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-black text-2xl text-gray-900">{service.name}</h3>
                    <span className="text-rose-600 font-black text-lg">{service.price}</span>
                  </div>
                  <p className="text-gray-500 font-medium text-lg">{service.desc}</p>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="men" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid md:grid-cols-2 gap-8">
              {menServices.map((service, i) => (
                <Card key={i} className={`p-8 border-none border-l-8 ${service.color} bg-white shadow-xl hover:shadow-2xl transition-all rounded-[32px]`}>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-black text-2xl text-gray-900">{service.name}</h3>
                    <span className="text-indigo-600 font-black text-lg">{service.price}</span>
                  </div>
                  <p className="text-gray-500 font-medium text-lg">{service.desc}</p>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Special Packages */}
        <section className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">Special Packages</h2>
            <p className="text-gray-500 font-bold">Bundled services for the ultimate experience.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="h-full"
              >
                <Card className={`p-8 border-none shadow-2xl bg-gradient-to-br ${pkg.color} text-white rounded-[48px] h-full flex flex-col`}>
                  <h3 className="text-3xl font-black mb-2">{pkg.name}</h3>
                  <p className="text-white/80 font-black text-xl mb-8">{pkg.price}</p>
                  <ul className="space-y-4 mb-10 flex-1">
                    {pkg.items.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3 font-bold">
                        <CheckCircle2 size={20} className="text-white/60" /> {item}
                      </li>
                    ))}
                  </ul>
                  <a href="/booking">
                    <button className="w-full bg-white text-gray-900 py-4 rounded-2xl font-black hover:bg-gray-100 transition-colors">
                      Book Package
                    </button>
                  </a>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <div className="mt-32 bg-gradient-to-br from-teal-50 to-indigo-50 rounded-[60px] p-10 md:p-20 flex flex-col lg:flex-row items-center gap-12 shadow-inner">
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">Ready for a transformation?</h2>
            <p className="text-gray-600 text-xl mb-10 font-medium">Book your appointment today and experience the best salon services in Lahore.</p>
            <a href="/booking">
              <button className="bg-gradient-to-r from-teal-600 to-indigo-600 text-white px-12 py-6 rounded-[24px] font-black text-xl hover:scale-105 transition-transform shadow-xl shadow-teal-100">
                Book Now
              </button>
            </a>
          </div>
          <div className="w-full lg:w-1/3 aspect-square bg-white rounded-[40px] flex items-center justify-center shadow-2xl rotate-6">
            <Sparkles size={100} className="text-amber-500 animate-pulse" />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
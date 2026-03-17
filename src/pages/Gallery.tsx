"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRightLeft, Sparkles } from 'lucide-react';

const Gallery = () => {
  const images = {
    hair: [
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800",
    ],
    makeup: [
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1526045431048-f857369aba09?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800",
    ],
    interior: [
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
    ]
  };

  const transformations = [
    { 
      before: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=400", 
      after: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=400",
      title: "Vibrant Red Transformation"
    },
    { 
      before: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=400", 
      after: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=400",
      title: "Bridal Glow Up"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      <Navbar />
      
      <header className="bg-gradient-to-r from-teal-600 to-indigo-600 py-24 text-center text-white">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto px-4"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-6">Our Portfolio</h1>
          <p className="text-teal-50 text-xl font-medium">A glimpse into the transformations we create every day.</p>
        </motion.div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-20">
        {/* Transformations Section */}
        <section className="mb-32">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
              <ArrowRightLeft size={24} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-gray-900">Transformations</h2>
              <p className="text-gray-500 font-bold">Real results from our expert stylists.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {transformations.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="flex gap-2 bg-gray-50 p-4 rounded-[40px] shadow-inner">
                  <div className="flex-1 aspect-[3/4] rounded-[32px] overflow-hidden relative">
                    <img src={item.before} alt="Before" className="w-full h-full object-cover" />
                    <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Before</div>
                  </div>
                  <div className="flex-1 aspect-[3/4] rounded-[32px] overflow-hidden relative">
                    <img src={item.after} alt="After" className="w-full h-full object-cover" />
                    <div className="absolute top-4 left-4 bg-teal-500 backdrop-blur-md text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">After</div>
                  </div>
                </div>
                <h4 className="mt-6 text-xl font-black text-gray-900 text-center group-hover:text-teal-600 transition-colors">{item.title}</h4>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Standard Gallery Tabs */}
        <Tabs defaultValue="hair" className="w-full">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center">
                <Sparkles size={24} />
              </div>
              <div>
                <h2 className="text-3xl font-black text-gray-900">Gallery</h2>
                <p className="text-gray-500 font-bold">Explore our work by category.</p>
              </div>
            </div>
            <TabsList className="bg-gray-100 p-1.5 rounded-2xl">
              <TabsTrigger value="hair" className="rounded-xl px-8 py-2 font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">Hair</TabsTrigger>
              <TabsTrigger value="makeup" className="rounded-xl px-8 py-2 font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">Makeup</TabsTrigger>
              <TabsTrigger value="interior" className="rounded-xl px-8 py-2 font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">Salon</TabsTrigger>
            </TabsList>
          </div>

          {Object.entries(images).map(([key, categoryImages]) => (
            <TabsContent key={key} value={key} className="animate-in fade-in zoom-in duration-500">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {categoryImages.map((src, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ y: -10 }}
                    className="aspect-[3/4] rounded-[32px] overflow-hidden shadow-lg bg-gray-100 border-4 border-white"
                  >
                    <img src={src} alt={`${key} work`} className="w-full h-full object-cover" />
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </main>

      <Footer />
    </div>
  );
};

export default Gallery;
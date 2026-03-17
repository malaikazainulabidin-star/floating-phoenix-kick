"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Award, Users, ShieldCheck, Star, Instagram, Twitter } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const experts = [
    { name: "Zainab Ali", role: "Senior Makeup Artist", image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&q=80&w=400", color: "bg-rose-500" },
    { name: "Hamza Sheikh", role: "Master Barber", image: "https://images.unsplash.com/photo-1503443207922-dff7d543fd0e?auto=format&fit=crop&q=80&w=400", color: "bg-indigo-600" },
    { name: "Maria Khan", role: "Skin Specialist", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400", color: "bg-teal-600" },
    { name: "Ali Raza", role: "Hair Stylist", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400", color: "bg-amber-500" }
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      <Navbar />
      
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="text-teal-600 font-black uppercase tracking-widest text-sm">Our Story</span>
              <h1 className="text-4xl md:text-6xl font-black text-gray-900 mt-4 mb-6 leading-tight">Redefining Beauty in Lahore</h1>
              <p className="text-gray-600 text-lg leading-relaxed mb-6 font-medium">
                Founded in 2015, He and She Saloon has grown to become one of Lahore's most trusted names in unisex grooming. We believe that everyone deserves to look and feel their best.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed font-medium">
                Our team of expert stylists and therapists are dedicated to providing personalized care using the finest international products and the latest techniques.
              </p>
            </motion.div>
            <div className="relative">
              <div className="aspect-[4/5] bg-teal-100 rounded-[60px] overflow-hidden shadow-2xl rotate-2">
                <img 
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800" 
                  alt="Salon Interior" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-8 rounded-3xl shadow-2xl border border-teal-50 -rotate-2">
                <p className="text-4xl font-black text-teal-600">10+</p>
                <p className="text-sm text-gray-500 font-black uppercase tracking-wider">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Experts */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">Meet Our Experts</h2>
            <p className="text-gray-500 font-bold">The creative minds behind your transformation.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {experts.map((expert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden border-none shadow-xl rounded-[40px] group bg-white">
                  <div className="aspect-[3/4] relative overflow-hidden">
                    <img src={expert.image} alt={expert.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8 gap-4">
                      <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-900 hover:bg-teal-500 hover:text-white transition-colors">
                        <Instagram size={18} />
                      </button>
                      <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-900 hover:bg-teal-500 hover:text-white transition-colors">
                        <Twitter size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="p-6 text-center">
                    <h4 className="text-xl font-black text-gray-900 mb-1">{expert.name}</h4>
                    <p className="text-sm font-bold text-teal-600 uppercase tracking-widest">{expert.role}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900">Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Users, title: 'Expert Team', desc: 'Certified professionals with years of training.', color: 'text-teal-600', bg: 'bg-teal-50' },
              { icon: ShieldCheck, title: 'Hygiene First', desc: 'Strict sterilization and clean environment.', color: 'text-indigo-600', bg: 'bg-indigo-50' },
              { icon: Award, title: 'Premium Products', desc: 'We use only top-tier international brands.', color: 'text-rose-600', bg: 'bg-rose-50' },
              { icon: Star, title: 'Customer Love', desc: 'Thousands of happy clients across Lahore.', color: 'text-amber-600', bg: 'bg-amber-50' },
            ].map((item, i) => (
              <Card key={i} className="p-8 text-center border-none shadow-sm bg-white hover:shadow-md transition-all rounded-[32px]">
                <div className={`w-14 h-14 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                  <item.icon size={28} />
                </div>
                <h4 className="font-black text-gray-900 mb-3">{item.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
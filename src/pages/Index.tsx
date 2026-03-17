"use client";

import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, Sparkles, Star, MapPin, Phone, ArrowRight, Heart, User, Quote, ShieldCheck, Award, Users, ArrowRightLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index = () => {
  const testimonials = [
    { name: "Ayesha Khan", role: "Bridal Client", text: "The best bridal makeup experience in Lahore. They truly understood my vision and made me feel like a queen.", color: "bg-rose-50" },
    { name: "Zaid Ahmed", role: "Regular Client", text: "Professional staff and great atmosphere. Their beard grooming and haircuts are top-notch.", color: "bg-indigo-50" },
    { name: "Sana Malik", role: "Skin Care Client", text: "The Hydra Facial results were amazing. My skin has never felt better. Highly recommend!", color: "bg-teal-50" }
  ];

  const features = [
    { icon: Users, title: "Expert Stylists", desc: "Our team is trained in the latest international trends.", color: "text-teal-600", bg: "bg-teal-50" },
    { icon: ShieldCheck, title: "Hygiene First", desc: "Strict sterilization protocols for your safety.", color: "text-indigo-600", bg: "bg-indigo-50" },
    { icon: Award, title: "Premium Products", desc: "We use only the finest brands like L'Oréal and Janssen.", color: "text-rose-600", bg: "bg-rose-50" },
    { icon: Star, title: "Vibrant Vibe", desc: "A colorful, energetic space designed for your comfort.", color: "text-amber-600", bg: "bg-amber-50" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-bl from-teal-50 via-rose-50 to-indigo-50 -z-10 rounded-l-[120px] hidden lg:block opacity-70"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white shadow-sm border border-teal-100 text-teal-700 rounded-full text-sm font-black mb-6">
                <Sparkles size={16} className="text-amber-500" /> Lahore's Most Vibrant Saloon
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-tight mb-6">
                Your Style, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-indigo-600 to-rose-600">Our Masterpiece</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed font-medium">
                Step into a world of color and expertise. Premium grooming and beauty treatments designed for the modern individual.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/booking">
                  <Button className="bg-gradient-to-r from-teal-600 to-indigo-600 hover:scale-105 transition-transform text-white px-10 py-8 rounded-2xl text-lg font-black shadow-xl shadow-teal-200 w-full sm:w-auto border-none">
                    Book Appointment
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="outline" className="border-2 border-teal-200 text-teal-700 px-10 py-8 rounded-2xl text-lg font-black hover:bg-teal-50 w-full sm:w-auto">
                    View Services
                  </Button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-[60px] overflow-hidden shadow-2xl border-[12px] border-white rotate-3">
                <img 
                  src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1000" 
                  alt="Salon Experience" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-8 rounded-3xl shadow-2xl hidden md:block border border-teal-50 -rotate-3">
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex text-amber-400">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <span className="font-black text-gray-900">4.9/5</span>
                </div>
                <p className="text-sm text-gray-500 font-bold">2,000+ Happy Clients</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 border-none shadow-sm hover:shadow-md transition-all bg-white rounded-[32px] h-full">
                  <div className={`w-14 h-14 ${feature.bg} ${feature.color} rounded-2xl flex items-center justify-center mb-6`}>
                    <feature.icon size={28} />
                  </div>
                  <h4 className="text-xl font-black text-gray-900 mb-3">{feature.title}</h4>
                  <p className="text-gray-500 font-medium text-sm leading-relaxed">{feature.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Transformations Teaser */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-indigo-600 font-black uppercase tracking-widest text-xs mb-4">
                <ArrowRightLeft size={14} /> Real Results
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900">Recent Transformations</h2>
            </div>
            <Link to="/gallery">
              <Button variant="link" className="text-teal-600 font-black text-lg gap-2 p-0">
                View Full Gallery <ArrowRight size={20} />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="flex gap-2 bg-gray-50 p-4 rounded-[48px] shadow-inner group-hover:shadow-xl transition-all duration-500">
                <div className="flex-1 aspect-[3/4] rounded-[36px] overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=400" alt="Before" className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Before</div>
                </div>
                <div className="flex-1 aspect-[3/4] rounded-[36px] overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=400" alt="After" className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-teal-500 backdrop-blur-md text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">After</div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="flex gap-2 bg-gray-50 p-4 rounded-[48px] shadow-inner group-hover:shadow-xl transition-all duration-500">
                <div className="flex-1 aspect-[3/4] rounded-[36px] overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=400" alt="Before" className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Before</div>
                </div>
                <div className="flex-1 aspect-[3/4] rounded-[36px] overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=400" alt="After" className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-teal-500 backdrop-blur-md text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">After</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">Choose Your Vibe</h2>
            <p className="text-gray-500 font-bold">Expertly crafted services for every gender.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10">
            <Link to="/services" className="group">
              <Card className="p-10 border-none shadow-xl hover:shadow-2xl transition-all bg-gradient-to-br from-rose-500 to-pink-600 rounded-[48px] overflow-hidden relative text-white h-full">
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-md text-white rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                    <Heart size={32} fill="currentColor" />
                  </div>
                  <h3 className="text-4xl font-black mb-4">For Her</h3>
                  <p className="text-rose-50 mb-8 text-lg font-medium">Bridal makeup, advanced skin care, and trend-setting hair styles.</p>
                  <div className="inline-flex items-center gap-2 bg-white text-rose-600 px-6 py-3 rounded-full font-black text-sm">
                    Explore Services <ArrowRight size={18} />
                  </div>
                </div>
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
              </Card>
            </Link>

            <Link to="/services" className="group">
              <Card className="p-10 border-none shadow-xl hover:shadow-2xl transition-all bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[48px] overflow-hidden relative text-white h-full">
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-md text-white rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                    <User size={32} fill="currentColor" />
                  </div>
                  <h3 className="text-4xl font-black mb-4">For Him</h3>
                  <p className="text-indigo-50 mb-8 text-lg font-medium">Precision cuts, beard sculpting, and professional men's grooming.</p>
                  <div className="inline-flex items-center gap-2 bg-white text-indigo-600 px-6 py-3 rounded-full font-black text-sm">
                    Explore Services <ArrowRight size={18} />
                  </div>
                </div>
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Loved by Lahore</h2>
            <p className="text-gray-500 font-bold">Don't just take our word for it.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <Card key={i} className={`p-8 border-none ${t.color} rounded-[40px] relative shadow-sm hover:shadow-md transition-shadow`}>
                <Quote className="text-gray-200 absolute top-6 right-8" size={48} />
                <div className="flex text-amber-400 mb-6">
                  {[1,2,3,4,5].map(star => <Star key={star} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-800 font-bold italic mb-8 leading-relaxed text-lg">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center font-black text-gray-400">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-black text-gray-900">{t.name}</h4>
                    <p className="text-xs text-teal-600 font-black uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-teal-600 via-indigo-600 to-rose-500 rounded-[60px] p-10 md:p-20 text-white flex flex-col lg:flex-row justify-between items-center gap-12 shadow-2xl">
            <div className="text-center lg:text-left">
              <h2 className="text-4xl md:text-6xl font-black mb-6">Ready to Shine?</h2>
              <p className="text-white/90 text-xl mb-10 font-medium">Book your slot at Lahore's most vibrant unisex saloon.</p>
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4 justify-center lg:justify-start">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <span className="font-bold">China Scheme, Lahore, Pakistan</span>
                </div>
                <div className="flex items-center gap-4 justify-center lg:justify-start">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <Phone size={20} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold">+92 346 8908801</span>
                    <span className="font-bold">+92 300 3500922</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-auto">
              <Link to="/booking">
                <Button className="bg-white text-indigo-600 hover:scale-105 transition-transform px-16 py-10 rounded-[32px] text-2xl font-black w-full shadow-2xl border-none">
                  Book Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <MadeWithDyad />
    </div>
  );
};

export default Index;
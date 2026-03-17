"use client";

import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-teal-50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Logo className="mb-6" />
            <p className="text-gray-500 text-sm leading-relaxed">
              Lahore's premier unisex destination for premium hair, skin, and beauty treatments. Experience luxury and style in the heart of the city.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/services" className="hover:text-teal-600 transition-colors">Our Services</Link></li>
              <li><Link to="/about" className="hover:text-teal-600 transition-colors">About Us</Link></li>
              <li><Link to="/booking" className="hover:text-teal-600 transition-colors">Book Appointment</Link></li>
              <li><Link to="/admin" className="hover:text-teal-600 transition-colors flex items-center gap-1"><Lock size={12} /> Admin</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-teal-600 shrink-0" />
                <span>H9X6+9RC, China Scheme, Lahore, 54000, Pakistan</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-teal-600 shrink-0" />
                <div className="flex flex-col">
                  <span>+92 346 8908801</span>
                  <span>+92 300 3500922</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-teal-600 shrink-0" />
                <span>malaikazainulabidin@gmail.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white border border-teal-100 rounded-full flex items-center justify-center text-teal-600 hover:bg-teal-600 hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white border border-teal-100 rounded-full flex items-center justify-center text-teal-600 hover:bg-teal-600 hover:text-white transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-teal-100 pt-8 text-center">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} He and She Saloon Lahore. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
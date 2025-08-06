"use client";

import React from 'react';
import { Mail, Phone, Twitter, Facebook, MessageCircle, Shield, FileText, HelpCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navigationLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' },
  ];

  const supportLinks = [
    { name: 'FAQ', href: '#', icon: HelpCircle },
    { name: 'Privacy Policy', href: '#', icon: Shield },
    { name: 'Terms of Service', href: '#', icon: FileText },
  ];

  const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: '#', color: 'hover:text-blue-400' },
    { name: 'Facebook', icon: Facebook, href: '#', color: 'hover:text-blue-600' },
    { name: 'WhatsApp', icon: MessageCircle, href: '#', color: 'hover:text-green-400' },
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Branding Section */}
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-700 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">CV</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-green-100">Civic Voices</h3>
              </div>
            </div>
            <p className="text-green-200 text-sm italic leading-relaxed">
              "Empowering Kericho County's Public Participation"
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-green-100">Quick Links</h4>
            <nav className="space-y-2">
              {navigationLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-gray-300 hover:text-green-300 transition-colors duration-200 text-sm"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Support & Legal */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-green-100">Support</h4>
            <nav className="space-y-2">
              {supportLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="flex items-center space-x-2 text-gray-300 hover:text-green-300 transition-colors duration-200 text-sm group"
                >
                  <link.icon size={14} className="group-hover:text-green-400" />
                  <span>{link.name}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Contact & County Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-green-100">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-gray-300 text-sm">
                <Mail size={14} className="text-green-400" />
                <span>info@civicvoices.co.ke</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300 text-sm">
                <Phone size={14} className="text-green-400" />
                <span>+254 XXX XXX XXX</span>
              </div>
            </div>
          </div>
        </div>

        {/* County Official Platform Banner */}
        <div className="border-t border-slate-700 pt-6 mb-6">
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center shadow-md">
                <Shield size={20} className="text-white" />
              </div>
              <span className="text-blue-200 text-sm font-medium">
                Official Platform for Kericho County Public Feedback
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-700 pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            
            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              © {currentYear} Civic Voices. All rights reserved.
            </div>

            {/* Social Media */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-400 text-sm hidden sm:block">Follow us:</span>
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className={`p-2 rounded-full bg-slate-700 text-gray-300 transition-all duration-200 hover:bg-slate-600 ${social.color} hover:scale-105`}
                  >
                    <social.icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative gradient line */}
      <div className="h-1 bg-gradient-to-r from-green-500 via-blue-500 to-green-500"></div>
    </footer>
  );
};

export default Footer;
import React from 'react';
import { CONTACT_INFO, SOCIAL_LINKS, NAV_ITEMS } from '../constants';
import { Briefcase } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-gray-800 pb-12 mb-8">
          
          {/* Brand */}
          <div className="space-y-6">
            <a href="#" className="flex items-center space-x-2">
              <Briefcase className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold text-white tracking-tight">
                WebFolio <span className="text-primary">Bazar</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed text-gray-400">
              আপনার পরিচয়কে নতুন করে সাজিয়ে তুলুন। আমরা আপনার কেরিয়ারের জন্য সেরা পোর্টফোলিও তৈরি করতে প্রতিশ্রুতিবদ্ধ।
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">দ্রুত লিংক</h4>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-primary transition-colors duration-200 block">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">যোগাযোগ</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">ইমেইল</span>
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-white hover:text-primary transition-colors">
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">ফোন</span>
                <a href="tel:+8801XXXXXXXXX" className="text-white hover:text-primary transition-colors">
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">ঠিকানা</span>
                <span className="text-white">{CONTACT_INFO.address}</span>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">আমাদের অনুসরণ করুন</h4>
            <div className="flex space-x-4">
              {SOCIAL_LINKS.map((link, index) => {
                const Icon = link.icon;
                return (
                  <a 
                    key={index} 
                    href={link.href} 
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary hover:text-gray-900 transition-all duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="text-center text-sm text-gray-500">
          <p>&copy; {currentYear} WebFolio Bazar. সর্বস্বত্ব সংরক্ষিত।</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

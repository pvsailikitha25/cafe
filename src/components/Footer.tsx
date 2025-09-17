import React from 'react';
import { Coffee, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-amber-900 text-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Coffee className="h-8 w-8 text-amber-300" />
              <h3 className="text-2xl font-bold">Brew & Bite</h3>
            </div>
            <p className="text-amber-200 leading-relaxed mb-4">
              Where every cup tells a story and every bite creates a memory. 
              Experience the perfect blend of artisan coffee and gourmet cuisine.
            </p>
            <div className="flex items-center gap-2 text-amber-200">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-400 fill-current" />
              <span>for coffee lovers everywhere</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-300">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-amber-200 hover:text-white transition-colors">Home</a></li>
              <li><a href="#menu" className="text-amber-200 hover:text-white transition-colors">Menu</a></li>
              <li><a href="#about" className="text-amber-200 hover:text-white transition-colors">About</a></li>
              <li><a href="#contact" className="text-amber-200 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-300">Contact</h4>
            <ul className="space-y-2 text-amber-200">
              <li>Shop No. 15, Khan Market</li>
              <li>New Delhi, Delhi</li>
              <li>110003, India</li>
              <li>+91 98765 43210</li>
              <li>hello@brewandbite.in</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-amber-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-amber-200 text-sm">
            © 2024 Brew & Bite. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-amber-200 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-amber-200 hover:text-white text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React from 'react';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-serif text-3xl font-bold text-gradient-gold mb-4">Élégance</h3>
            <p className="text-cream-200 mb-6 leading-relaxed">
              Crafting extraordinary fragrances that capture the essence of luxury and sophistication since 1998.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gold-400 hover:text-gold-300 transition-colors duration-300">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gold-400 hover:text-gold-300 transition-colors duration-300">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gold-400 hover:text-gold-300 transition-colors duration-300">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Collections', 'New Arrivals', 'Best Sellers', 'Limited Editions', 'Gift Sets'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-cream-200 hover:text-gold-400 transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Customer Care */}
          <div>
            <h4 className="font-semibold text-white text-lg mb-4">Customer Care</h4>
            <ul className="space-y-2">
              {['Contact Us', 'Shipping Info', 'Returns & Exchanges', 'Size Guide', 'FAQ'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-cream-200 hover:text-gold-400 transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white text-lg mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center text-cream-200">
                <MapPin className="w-5 h-5 text-gold-400 mr-3 flex-shrink-0" />
                <span className="text-sm">123 Luxury Lane, Paris, France</span>
              </div>
              <div className="flex items-center text-cream-200">
                <Phone className="w-5 h-5 text-gold-400 mr-3 flex-shrink-0" />
                <span className="text-sm">+33 1 42 86 87 88</span>
              </div>
              <div className="flex items-center text-cream-200">
                <Mail className="w-5 h-5 text-gold-400 mr-3 flex-shrink-0" />
                <span className="text-sm">hello@elegance-perfumes.com</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-cream-300 text-sm">
              © 2024 Élégance Perfumes. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-cream-300 hover:text-gold-400 text-sm transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-cream-300 hover:text-gold-400 text-sm transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-cream-300 hover:text-gold-400 text-sm transition-colors duration-300">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
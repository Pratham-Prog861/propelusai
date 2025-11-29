import React from 'react';
import { Twitter, Linkedin, Youtube, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-propelus-navy text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-propelus-primary to-propelus-secondary flex items-center justify-center text-white font-bold text-lg">
                    P
                </div>
                <span className="font-bold text-xl">PropelusAI</span>
            </div>
            <p className="text-gray-400 text-sm max-w-xs mb-6">
              Empowering businesses with intelligent automation and world-class infrastructure.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Youtube size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-sm">Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-propelus-secondary transition-colors">Websites</a></li>
              <li><a href="#" className="hover:text-propelus-secondary transition-colors">Mobile Apps</a></li>
              <li><a href="#" className="hover:text-propelus-secondary transition-colors">Marketing</a></li>
              <li><a href="#" className="hover:text-propelus-secondary transition-colors">Automation</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-sm">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-propelus-secondary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-propelus-secondary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-propelus-secondary transition-colors">Partners</a></li>
              <li><a href="#" className="hover:text-propelus-secondary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-sm">Resources</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-propelus-secondary transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-propelus-secondary transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-propelus-secondary transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-propelus-secondary transition-colors">Community</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div>© 2025 PropelusAI. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

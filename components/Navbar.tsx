import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      const headerOffset = 85; // Adjusts for the fixed header height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'AI Demo', href: '#demo' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Resources', href: '#case-studies' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-propelus-primary to-propelus-secondary flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:shadow-lg transition-all duration-300">
            P
          </div>
          <span className={`font-bold text-xl tracking-tight transition-colors ${scrolled ? 'text-propelus-navy' : 'text-propelus-navy'}`}>
            Propelus<span className="text-propelus-primary">AI</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-propelus-text">
          {navLinks.map((link) => (
            <a 
              key={link.label}
              href={link.href} 
              onClick={(e) => scrollToSection(e, link.href)}
              className="hover:text-propelus-primary transition-colors relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-propelus-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-propelus-navy font-medium text-sm hover:text-propelus-primary transition-colors">
            Sign in
          </button>
          <button className="bg-propelus-primary text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-md shadow-propelus-primary/20 hover:shadow-lg hover:shadow-propelus-primary/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
            Start Free
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-propelus-navy"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl p-6 flex flex-col gap-4 animate-fade-in-up">
          {navLinks.map((link) => (
            <a 
              key={link.label}
              href={link.href} 
              onClick={(e) => scrollToSection(e, link.href)} 
              className="text-lg font-medium text-propelus-navy py-2 border-b border-gray-50"
            >
              {link.label}
            </a>
          ))}
          <button className="bg-propelus-primary text-white w-full py-3 rounded-lg font-semibold mt-4">
            Start Free Trial
          </button>
        </div>
      )}
    </nav>
  );
};
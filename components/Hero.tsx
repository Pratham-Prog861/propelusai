import React, { useEffect, useState } from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';

export const Hero: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-white">
      {/* Animated Dotted Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Base Grid */}
        <div 
          className="absolute inset-0 opacity-[0.2]"
          style={{
            backgroundImage: 'radial-gradient(#635BFF 1.5px, transparent 1.5px)',
            backgroundSize: '24px 24px'
          }}
        ></div>
        
        {/* Pulsing Overlay Grid for Animation Effect */}
        <div 
          className="absolute inset-0 opacity-[0.15] animate-pulse"
          style={{
            backgroundImage: 'radial-gradient(#00D4FF 1.5px, transparent 1.5px)',
            backgroundSize: '32px 32px',
            backgroundPosition: '12px 12px',
            animationDuration: '4s'
          }}
        ></div>

        {/* Soft fade out at the bottom to blend with next section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
        {/* Badge */}
        <div 
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-propelus-primary/5 border border-propelus-primary/10 text-propelus-navy text-sm font-medium mb-8 transition-all duration-700 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-propelus-success opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-propelus-success"></span>
          </span>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-propelus-secondary to-propelus-accent font-bold">
            v2.5 AI Models Now Live
          </span>
        </div>

        {/* Headline */}
        <h1 
          className={`text-5xl md:text-7xl font-bold tracking-tight text-propelus-navy mb-6 max-w-4xl mx-auto leading-[1.1] transition-all duration-700 delay-100 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        >
          Build, Grow, and <span className="text-transparent bg-clip-text bg-gradient-to-r from-propelus-primary to-propelus-secondary animate-gradient-x bg-[length:200%_200%]">Automate</span> Your Business
        </h1>

        {/* Subheadline */}
        <p 
          className={`text-lg md:text-xl text-propelus-gray max-w-2xl mx-auto mb-10 transition-all duration-700 delay-200 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        >
          From stunning websites to intelligent lead generation—everything you need to scale your business, powered by cutting-edge AI technology.
        </p>

        {/* CTAs */}
        <div 
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-300 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        >
          <button className="w-full sm:w-auto px-8 py-4 bg-propelus-primary text-white rounded-full font-semibold text-lg hover:bg-indigo-600 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2 group">
            Start Your Project
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button className="w-full sm:w-auto px-8 py-4 bg-white text-propelus-navy border border-gray-200 rounded-full font-semibold text-lg hover:bg-gray-50 transition-all duration-200 flex items-center justify-center gap-2 group shadow-sm">
            <PlayCircle size={18} className="text-propelus-primary group-hover:scale-110 transition-transform" />
            See How It Works
          </button>
        </div>

      </div>
    </section>
  );
};
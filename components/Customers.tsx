import React from 'react';

const LOGOS = [
  { name: "Acme Corp", font: "font-serif", color: "text-gray-600" },
  { name: "GlobalBank", font: "font-sans tracking-tighter", color: "text-gray-800" },
  { name: "UntitledUI", font: "font-mono", color: "text-gray-700" },
  { name: "NextGen", font: "italic font-bold", color: "text-gray-900" },
  { name: "Starlight", font: "font-sans font-light", color: "text-gray-600" },
  { name: "Quantum", font: "font-mono font-bold", color: "text-gray-800" },
  { name: "BoltShift", font: "font-sans font-black italic", color: "text-gray-700" },
  { name: "FeatherDev", font: "font-serif italic", color: "text-gray-600" },
];

export const Customers: React.FC = () => {
  return (
    <section className="py-12 bg-white border-b border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <p className="text-sm text-gray-400 font-medium uppercase tracking-wider">
          Trusted by 500+ businesses globally
        </p>
      </div>

      <div className="relative w-full overflow-hidden mask-linear-fade">
        {/* Gradient Masks for fading edges */}
        <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        {/* Sliding Track - Duplicate the list for seamless looping */}
        <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
          {[...LOGOS, ...LOGOS, ...LOGOS].map((logo, index) => (
            <div 
              key={index} 
              className="flex items-center justify-center min-w-[200px] md:min-w-[250px] px-8 opacity-50 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0 cursor-pointer"
            >
              <span className={`text-2xl md:text-3xl ${logo.font} ${logo.color}`}>
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
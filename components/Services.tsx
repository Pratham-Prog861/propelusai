import React, { useEffect, useState } from 'react';
import { SERVICES } from '../constants';
import { ArrowRight } from 'lucide-react';
import { CardSkeleton } from './Skeleton';

export const Services: React.FC = () => {
  // Simulate a quick data fetch for the app-like feel
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800); // Short delay to show skeleton
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-24 bg-propelus-cream" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-propelus-navy mb-4">
            Everything Your Business Needs
          </h2>
          <p className="text-lg text-propelus-gray max-w-2xl mx-auto">
            More productivity. Fewer tools. Seamlessly integrated AI solutions working together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading 
            ? Array(6).fill(0).map((_, i) => (
                <div key={i} className="h-full">
                  <CardSkeleton />
                </div>
              ))
            : SERVICES.map((service, index) => (
            <div 
              key={index}
              className="group bg-white rounded-xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-propelus-primary/5 hover:-translate-y-2 transition-all duration-300 ease-out cursor-pointer relative overflow-hidden h-full flex flex-col animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Stripe-like top border accent on hover */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-propelus-primary to-propelus-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

              <div className={`w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-white group-hover:shadow-md transition-all duration-300`}>
                <service.icon className={`w-6 h-6 ${service.color}`} />
              </div>

              <h3 className="text-xl font-semibold text-propelus-navy mb-3 group-hover:text-propelus-primary transition-colors">
                {service.title}
              </h3>
              
              <p className="text-propelus-gray text-base leading-relaxed mb-6 flex-1">
                {service.description}
              </p>

              <div className="flex items-center gap-2 text-sm font-semibold text-propelus-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 mt-auto">
                Learn more <ArrowRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Target, Lightbulb, Users, Heart } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section className="py-24 bg-propelus-cream border-t border-gray-100" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Narrative & Stats */}
          <div>
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-propelus-primary/10 text-propelus-primary text-sm font-medium mb-6">
              <Users size={14} />
              About Us
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-propelus-navy mb-6 leading-tight">
              We're building the operating system for <span className="text-transparent bg-clip-text bg-gradient-to-r from-propelus-primary to-propelus-secondary">automated growth</span>.
            </h2>
            <p className="text-xl text-propelus-gray leading-relaxed mb-8">
              PropelusAI sits at the intersection of technical excellence and approachable design. We believe that powerful AI tools shouldn't require a PhD to operate. We help businesses scale without the complexity.
            </p>
            
            <div className="flex flex-wrap gap-8 border-t border-gray-200 pt-8">
               <div className="flex flex-col gap-1">
                 <span className="text-3xl font-bold text-propelus-navy">500+</span>
                 <span className="text-sm text-gray-500 font-medium">Clients Served</span>
               </div>
               <div className="w-px bg-gray-200 h-12 hidden sm:block"></div>
               <div className="flex flex-col gap-1">
                 <span className="text-3xl font-bold text-propelus-navy">99.9%</span>
                 <span className="text-sm text-gray-500 font-medium">Uptime Guarantee</span>
               </div>
               <div className="w-px bg-gray-200 h-12 hidden sm:block"></div>
               <div className="flex flex-col gap-1">
                 <span className="text-3xl font-bold text-propelus-navy">24/7</span>
                 <span className="text-sm text-gray-500 font-medium">Expert Support</span>
               </div>
            </div>
          </div>

          {/* Right Column: Mission & Vision Cards */}
          <div className="grid gap-6">
            {/* Mission Card */}
            <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-propelus-secondary mb-6 group-hover:bg-propelus-secondary group-hover:text-white transition-colors duration-300">
                <Target size={24} />
              </div>
              <h3 className="text-2xl font-bold text-propelus-navy mb-3">Our Mission</h3>
              <p className="text-propelus-gray leading-relaxed">
                To democratize access to enterprise-grade artificial intelligence, enabling businesses of all sizes to compete on a global stage with tools that were previously accessible only to tech giants. We exist to level the playing field.
              </p>
            </div>

            {/* Vision Card */}
            <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-propelus-primary mb-6 group-hover:bg-propelus-primary group-hover:text-white transition-colors duration-300">
                <Lightbulb size={24} />
              </div>
              <h3 className="text-2xl font-bold text-propelus-navy mb-3">Our Vision</h3>
              <p className="text-propelus-gray leading-relaxed">
                A world where technology adapts to humans, not the other way around. We envision a future where business growth is automated, predictable, and beautifully simple—liberating founders to focus on creativity and strategy.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
import React from 'react';
import { CASE_STUDIES } from '../constants';
import { ArrowRight, TrendingUp } from 'lucide-react';

export const CaseStudies: React.FC = () => {
  return (
    <section className="py-24 bg-white" id="case-studies">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-propelus-navy mb-4">
            Real Results from Real Businesses
          </h2>
          <p className="text-lg text-propelus-gray max-w-2xl mx-auto">
            See how companies are using PropelusAI to automate operations and accelerate growth.
          </p>
        </div>

        <div className="space-y-32">
          {CASE_STUDIES.map((study) => (
            <div 
              key={study.id} 
              className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${
                study.reverse ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Text Content */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-8 w-1 bg-gradient-to-b from-propelus-primary to-propelus-secondary rounded-full"></div>
                  <span className="font-bold text-propelus-navy uppercase tracking-wider text-sm">
                    {study.company}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-500 text-sm">{study.industry}</span>
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold text-propelus-navy mb-6 leading-tight">
                  {study.title}
                </h3>

                <div className="space-y-6 mb-8">
                  <div>
                    <h4 className="font-semibold text-propelus-navy mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                      The Challenge
                    </h4>
                    <p className="text-propelus-gray leading-relaxed text-lg">
                      {study.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-propelus-navy mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-propelus-success"></span>
                      The Solution
                    </h4>
                    <p className="text-propelus-gray leading-relaxed text-lg">
                      {study.solution}
                    </p>
                  </div>
                </div>

                {/* Metrics Grid - Stripe Style */}
                <div className="grid grid-cols-3 gap-6 py-8 border-t border-gray-100 mb-8">
                  {study.metrics.map((metric, idx) => (
                    <div key={idx} className="group">
                      <div className="flex items-center gap-2 text-gray-400 mb-2 group-hover:text-propelus-primary transition-colors">
                        <metric.icon size={16} />
                        <span className="text-xs font-semibold uppercase tracking-wide">{metric.label}</span>
                      </div>
                      <div className="text-2xl md:text-3xl font-bold text-propelus-navy">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>

                <button className="text-propelus-primary font-semibold flex items-center gap-2 group hover:gap-3 transition-all">
                  Read full case study <ArrowRight size={18} />
                </button>
              </div>

              {/* Visual Asset */}
              <div className="flex-1 w-full">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl group cursor-pointer">
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-propelus-navy/10 group-hover:bg-transparent transition-all duration-500 z-10"></div>
                  
                  <img 
                    src={study.image} 
                    alt={study.title}
                    className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Floating UI Element Mockup */}
                  <div className={`absolute bottom-6 ${study.reverse ? 'right-6' : 'left-6'} bg-white/90 backdrop-blur-md p-4 rounded-lg shadow-lg max-w-xs z-20 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100`}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        <TrendingUp size={16} />
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Growth Rate</div>
                        <div className="font-bold text-propelus-navy">+124% this week</div>
                      </div>
                    </div>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 w-3/4"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
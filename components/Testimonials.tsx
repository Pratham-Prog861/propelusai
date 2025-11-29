import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden" id="testimonials">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-propelus-navy mb-4">
            Trusted by Top Teams
          </h2>
          <p className="text-lg text-propelus-gray max-w-2xl mx-auto">
            Join thousands of businesses that trust PropelusAI to automate their growth.
          </p>
        </div>

        {/* Marquee Container */}
        <div className="relative w-full overflow-hidden mask-linear-fade">
          {/* Gradient Masks for fading edges */}
          <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

          {/* Sliding Track - Duplicate the list for seamless looping */}
          {/* 
            animate-scroll moves from translateX(0) to translateX(-50%). 
            We double the content ([...list, ...list]), so when it hits -50%, 
            the second half is in the exact position of the start of the first half, 
            creating a seamless loop.
          */}
          <div className="flex w-max animate-scroll hover:[animation-play-state:paused] gap-6 py-4">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((testimonial, index) => (
              <div 
                key={index} 
                className="w-[300px] md:w-[400px] flex-shrink-0"
              >
                <div className="bg-propelus-cream p-8 rounded-2xl h-full border border-gray-100 relative hover:shadow-lg hover:-translate-y-1 transition-all duration-300 mx-2">
                  <Quote className="text-propelus-primary/20 mb-6 w-10 h-10" fill="currentColor" />
                  
                  <p className="text-propelus-navy text-lg leading-relaxed mb-6 font-medium line-clamp-4">
                    "{testimonial.quote}"
                  </p>
                  
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-propelus-secondary to-propelus-primary flex items-center justify-center text-white font-bold text-sm shrink-0">
                      {testimonial.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-propelus-navy text-sm">{testimonial.author}</div>
                      <div className="text-xs text-propelus-gray">
                        {testimonial.role}, {testimonial.company}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
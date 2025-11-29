import React, { useState } from 'react';
import { FAQ_ITEMS } from '../constants';
import { Plus, Minus } from 'lucide-react';

export const FAQ: React.FC = () => {
  // Track open state by index. -1 means all closed.
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white border-t border-gray-100" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-propelus-navy mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-propelus-gray">
            Everything you need to know about the product and billing.
          </p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div 
                key={index}
                className="border-b border-gray-100 last:border-0"
              >
                <button
                  onClick={() => toggleIndex(index)}
                  className="w-full flex items-center justify-between py-6 text-left focus:outline-none group"
                >
                  <span className={`text-lg font-medium transition-colors ${isOpen ? 'text-propelus-primary' : 'text-propelus-navy group-hover:text-propelus-primary'}`}>
                    {item.question}
                  </span>
                  <div className={`p-1 rounded-full transition-all duration-300 ${isOpen ? 'bg-propelus-primary/10 text-propelus-primary rotate-180' : 'bg-gray-50 text-gray-400 group-hover:bg-propelus-primary/10 group-hover:text-propelus-primary'}`}>
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </div>
                </button>
                
                <div 
                  className={`grid transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-propelus-gray leading-relaxed pr-8">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
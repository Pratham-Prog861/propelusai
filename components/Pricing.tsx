import React, { useState, useEffect, useRef } from 'react';
import { PRICING_TIERS } from '../constants';
import { Check, Info } from 'lucide-react';

// Animated Number Component
const AnimatedPrice = ({ value }: { value: number }) => {
  const [displayValue, setDisplayValue] = useState(value);
  const startVal = useRef(value);
  const startTime = useRef<number | null>(null);

  useEffect(() => {
    startVal.current = displayValue;
    startTime.current = null;
    
    const duration = 600; // ms

    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp;
      const progress = Math.min((timestamp - startTime.current) / duration, 1);
      
      // Cubic ease out for smooth settling
      const ease = 1 - Math.pow(1 - progress, 3);
      
      const current = Math.round(startVal.current + (value - startVal.current) * ease);
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [value]);

  return <>{displayValue}</>;
};

const getFeatureDescription = (feature: string): string => {
  if (feature.includes("Website")) return "AI generates responsive, SEO-optimized layouts automatically.";
  if (feature.includes("Analytics")) return "Real-time dashboard with visitor insights and conversion tracking.";
  if (feature.includes("Content")) return "Generate blog posts, social captions, and emails with one click.";
  if (feature.includes("Support")) return "Access to our team of experts for implementation help.";
  if (feature.includes("Funnel")) return "Automated sequences that nurture leads based on behavior.";
  if (feature.includes("Domain")) return "Connect your own .com domain with automatic SSL.";
  if (feature.includes("Team")) return "Invite members with role-based access control.";
  if (feature.includes("Model")) return "Train the AI on your specific brand voice and data.";
  if (feature.includes("SSO")) return "Enterprise-grade Single Sign-On integration.";
  if (feature.includes("API")) return "Full programmatic access to our automation engine.";
  return "AI-powered feature designed to automate your workflow.";
};

export const Pricing: React.FC = () => {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="py-24 bg-white" id="pricing">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-propelus-navy mb-4">
            Transparent Pricing, Maximum Value
          </h2>
          <p className="text-lg text-propelus-gray mb-8">
            Choose the plan that fits your growth stage.
          </p>

          {/* Animated Toggle */}
          <div 
            className="relative inline-flex items-center bg-gray-100 p-1 rounded-full cursor-pointer select-none ring-1 ring-inset ring-gray-200" 
            onClick={() => setAnnual(!annual)}
          >
            {/* Sliding Pill - Spring Animation */}
            <div 
              className={`absolute top-1 bottom-1 rounded-full bg-white shadow-sm transition-all duration-500 ${
                annual ? 'left-[calc(50%+2px)] w-[calc(50%-4px)]' : 'left-1 w-[calc(50%-4px)]'
              }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            ></div>

            {/* Buttons */}
            <button className={`relative z-10 px-8 py-2 text-sm font-medium transition-colors duration-300 ${!annual ? 'text-propelus-navy' : 'text-gray-500'}`}>
              Monthly
            </button>
            <button className={`relative z-10 px-8 py-2 text-sm font-medium transition-colors duration-300 ${annual ? 'text-propelus-navy' : 'text-gray-500'}`}>
              Yearly <span className="text-xs text-green-600 font-bold ml-1">-20%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PRICING_TIERS.map((tier, index) => {
            const price = annual ? Math.floor(tier.price * 0.8) : tier.price;
            
            return (
              <div 
                key={index}
                className={`relative rounded-2xl p-8 border transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${
                  tier.isPopular 
                    ? 'bg-propelus-cream border-propelus-primary shadow-lg scale-105 z-10' 
                    : 'bg-white border-gray-100 hover:-translate-y-2'
                }`}
              >
                {tier.isPopular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-propelus-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-md">
                    Most Popular
                  </div>
                )}

                <h3 className="text-xl font-bold text-propelus-navy mb-2">{tier.name}</h3>
                <p className="text-sm text-propelus-gray mb-6 h-10">{tier.description}</p>
                
                {/* Price Display */}
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-bold text-propelus-navy flex">
                    $<AnimatedPrice value={price} />
                  </span>
                  <span className="text-gray-400 font-medium">/mo</span>
                </div>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-600 group/feature">
                      <div className="mt-0.5 rounded-full bg-green-100 p-0.5 text-green-600 shrink-0">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className="flex-1">{feature}</span>
                      
                      {/* Tooltip Icon */}
                      <div className="relative group/tooltip">
                        <Info size={14} className="text-gray-300 hover:text-propelus-primary cursor-help transition-colors" />
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 bg-propelus-navy text-white text-xs leading-snug rounded-lg opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all duration-200 z-20 pointer-events-none shadow-xl transform translate-y-2 group-hover/tooltip:translate-y-0">
                           {getFeatureDescription(feature)}
                           {/* Arrow */}
                           <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-propelus-navy"></div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <button 
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
                    tier.isPopular
                      ? 'bg-propelus-primary text-white hover:bg-indigo-600 shadow-md hover:shadow-lg'
                      : 'bg-white border-2 border-propelus-primary text-propelus-primary hover:bg-propelus-primary/5'
                  }`}
                >
                  {tier.buttonText}
                </button>
              </div>
            );
          })}
        </div>
        
        <div className="mt-12 text-center">
            <a href="#" className="text-sm text-propelus-gray underline hover:text-propelus-primary flex items-center justify-center gap-1 transition-colors">
                <Info size={14} />
                Need a custom enterprise solution? Calculate your needs here.
            </a>
        </div>
      </div>
    </section>
  );
};
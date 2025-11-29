import React, { useState, useEffect, useRef } from 'react';
import { USE_CASES } from '../constants';
import { generateAIContent } from '../services/geminiService';
import { Sparkles, ArrowRight, RefreshCw, Copy, Check } from 'lucide-react';
import { TextSkeleton } from './Skeleton';

export const AIDemo: React.FC = () => {
  const [activeTab, setActiveTab] = useState(USE_CASES[0].id);
  const [topic, setTopic] = useState('');
  
  // 'fullResult' holds the complete text from API
  const [fullResult, setFullResult] = useState('');
  // 'displayedResult' holds what is currently shown (for typewriter effect)
  const [displayedResult, setDisplayedResult] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const typingIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentUseCase = USE_CASES.find(u => u.id === activeTab)!;

  // Clear typing interval on unmount or when generating new content
  useEffect(() => {
    return () => {
      if (typingIntervalRef.current) clearInterval(typingIntervalRef.current);
    };
  }, []);

  // Effect to handle typewriter animation
  useEffect(() => {
    if (isTyping && fullResult) {
      let currentIndex = 0;
      // Reset displayed result
      setDisplayedResult('');
      
      // Clear any existing interval
      if (typingIntervalRef.current) clearInterval(typingIntervalRef.current);

      typingIntervalRef.current = setInterval(() => {
        setDisplayedResult((prev) => fullResult.slice(0, currentIndex + 1));
        currentIndex++;
        
        if (currentIndex >= fullResult.length) {
          setIsTyping(false);
          if (typingIntervalRef.current) clearInterval(typingIntervalRef.current);
        }
      }, 15); // Speed of typing (ms per char)
    }
  }, [isTyping, fullResult]);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    
    setLoading(true);
    setFullResult('');
    setDisplayedResult('');
    setIsTyping(false);
    
    // Minimum loading time to show off the skeleton interaction (perceived performance)
    const startTime = Date.now();
    
    try {
      const prompt = `${currentUseCase.promptTemplate} "${topic}"`;
      const text = await generateAIContent(prompt);
      
      const elapsed = Date.now() - startTime;
      const minLoadingTime = 1500; // 1.5s delay to show animation
      
      if (elapsed < minLoadingTime) {
        await new Promise(resolve => setTimeout(resolve, minLoadingTime - elapsed));
      }

      setFullResult(text);
      setLoading(false);
      setIsTyping(true); // Trigger typewriter effect
    } catch (e) {
      setLoading(false);
      // Even if everything fails, show a generic error rather than crashing
      setFullResult("An unexpected error occurred. Please try again.");
      setIsTyping(true);
    }
  };

  const handleCopy = () => {
    if (!fullResult) return;
    navigator.clipboard.writeText(fullResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Change tab handler
  const handleTabChange = (id: string) => {
    setActiveTab(id);
    setFullResult('');
    setDisplayedResult('');
    setTopic('');
    setIsTyping(false);
    if (typingIntervalRef.current) clearInterval(typingIntervalRef.current);
  };

  return (
    <section className="py-24 bg-propelus-navy relative overflow-hidden" id="demo">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Controls */}
          <div className="text-white sticky top-24">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-propelus-success/20 text-propelus-success text-sm font-medium mb-6">
              <Sparkles size={14} />
              Interactive Demo
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              See AI-Powered Automation in Action
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Experience how PropelusAI handles the busywork. Select a use case and watch the magic happen.
            </p>

            {/* Custom Tab Selector */}
            <div className="bg-white/10 backdrop-blur-sm p-1 rounded-xl flex flex-wrap gap-1 mb-8">
              {USE_CASES.map((useCase) => (
                <button
                  key={useCase.id}
                  onClick={() => handleTabChange(useCase.id)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeTab === useCase.id 
                      ? 'bg-white text-propelus-navy shadow-lg scale-[1.02]' 
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <useCase.icon size={16} />
                  <span className="hidden sm:inline">{useCase.label}</span>
                </button>
              ))}
            </div>

            {/* Input Area */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 transition-all duration-300 focus-within:bg-white/10 focus-within:border-propelus-success/50">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                {currentUseCase.label} Topic
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Remote work benefits, New coffee product..."
                  className="flex-1 bg-transparent border-b border-gray-600 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-propelus-success transition-colors"
                  onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                />
                <button
                  onClick={handleGenerate}
                  disabled={loading || !topic}
                  className={`p-3 rounded-lg flex items-center justify-center transition-all duration-200 ${
                    loading || !topic 
                      ? 'bg-gray-700 text-gray-500 cursor-not-allowed' 
                      : 'bg-propelus-success text-propelus-navy hover:bg-white hover:scale-105 shadow-lg shadow-propelus-success/20'
                  }`}
                >
                  {loading ? <RefreshCw className="animate-spin" size={20} /> : <ArrowRight size={20} />}
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Try: "Eco-friendly packaging" or "AI in healthcare"
              </p>
            </div>
          </div>

          {/* Right Column: Results Display */}
          <div className="relative">
            {/* Glow Effect */}
            <div className={`absolute -inset-1 bg-gradient-to-r from-propelus-primary to-propelus-secondary rounded-2xl blur opacity-30 transition-opacity duration-500 ${loading ? 'opacity-60' : 'opacity-30'}`}></div>
            
            <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden min-h-[500px] flex flex-col border border-white/20">
              {/* Window Header */}
              <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="flex items-center gap-2">
                    {(loading || isTyping) && <span className="text-xs font-medium text-propelus-primary animate-pulse">{loading ? 'Generating...' : 'Typing...'}</span>}
                    <div className="text-xs font-mono text-gray-400">Output Preview</div>
                </div>
              </div>

              {/* Content Area */}
              <div className="p-6 flex-1 flex flex-col relative bg-white">
                {loading ? (
                  <div className="flex flex-col h-full animate-fade-in-up">
                    <div className="flex items-center gap-2 text-propelus-primary mb-6">
                      <Sparkles size={16} className="animate-spin" />
                      <span className="text-sm font-medium">AI is crafting your content...</span>
                    </div>
                    <TextSkeleton />
                  </div>
                ) : fullResult ? (
                  <div className="animate-fade-in-up flex-1 flex flex-col">
                    <div className="prose prose-sm prose-slate max-w-none text-gray-700 leading-relaxed whitespace-pre-line flex-1 min-h-[300px]">
                      {displayedResult}
                      {isTyping && <span className="inline-block w-2 h-4 bg-propelus-primary ml-1 animate-pulse align-middle"></span>}
                    </div>
                    
                    {!isTyping && (
                      <div className="mt-8 pt-4 border-t border-gray-100 flex justify-end animate-fade-in-up">
                        <button 
                          onClick={handleCopy}
                          className={`flex items-center gap-2 text-xs font-medium transition-all duration-200 px-4 py-2 rounded-lg border ${
                            copied 
                              ? 'bg-green-50 text-green-700 border-green-200' 
                              : 'bg-white text-gray-600 border-gray-200 hover:border-propelus-primary hover:text-propelus-primary'
                          }`}
                        >
                          {copied ? <Check size={14} /> : <Copy size={14} />}
                          {copied ? 'Copied to clipboard' : 'Copy text'}
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-gray-400 text-center p-8 animate-fade-in-up">
                    <div className="w-20 h-20 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center mb-6 shadow-sm">
                      <currentUseCase.icon size={40} className="text-gray-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to Generate</h3>
                    <p className="text-sm max-w-xs mx-auto">
                      Enter a topic on the left and hit the arrow button to generate professional content in seconds.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
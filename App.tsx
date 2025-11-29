import React, { Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Customers } from './components/Customers';
import { Services } from './components/Services';
import { AIDemo } from './components/AIDemo';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { CaseStudies } from './components/CaseStudies';
import { FAQ } from './components/FAQ';

// Simple fallback for Suspense
const Loading = () => <div className="h-screen w-full flex items-center justify-center text-propelus-primary">Loading...</div>;

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Customers />
        <Services />
        <CaseStudies />
        <AIDemo />
        <Pricing />
        <Testimonials />
        <FAQ />
        <About />
      </main>
      <Footer />
    </div>
  );
}

export default App;
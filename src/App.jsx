import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ModelHighlight from './components/ModelHighlight';
import RingHighlight from './components/RingHighlight';
import SignatureJewels from './components/SignatureJewels';
import HeritageSection from './components/HeritageSection';
import FeatureSection from './components/FeatureSection';
import NewsletterSection from './components/NewsletterSection';
import Preloader from './components/Preloader';

function App() {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-dark-900 flex flex-col font-body">
      <Preloader />
      
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <ModelHighlight />
        <RingHighlight />
        <SignatureJewels />
        <HeritageSection />
        <FeatureSection />
        <NewsletterSection />
      </main>
    </div>
  );
}

export default App;

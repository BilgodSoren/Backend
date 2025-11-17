import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedCollections from './components/FeaturedCollections';
import ProductGrid from './components/ProductGrid';
import PromoBanner from './components/PromoBanner';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <FeaturedCollections />
      <ProductGrid />
      <PromoBanner />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;

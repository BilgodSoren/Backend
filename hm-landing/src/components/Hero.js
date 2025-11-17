import React from 'react';

const Hero = () => {
  return (
    <div className="relative h-[600px] md:h-[700px] bg-gray-100 overflow-hidden">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-200 via-gray-100 to-gray-300">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-gray-400 text-6xl font-light">
            FASHION
          </div>
        </div>
      </div>
      
      {/* Content Overlay */}
      <div className="relative h-full flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4 tracking-tight">
            NEW ARRIVALS
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Discover the latest trends in fashion. Elevate your style with our curated collection.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-black text-white px-8 py-4 text-sm font-medium hover:bg-gray-800 transition-colors">
              SHOP WOMEN
            </button>
            <button className="bg-white text-black border-2 border-black px-8 py-4 text-sm font-medium hover:bg-gray-50 transition-colors">
              SHOP MEN
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

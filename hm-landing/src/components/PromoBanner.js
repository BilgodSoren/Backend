import React from 'react';

const PromoBanner = () => {
  return (
    <section className="bg-black text-white py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">SALE UP TO 50% OFF</h2>
        <p className="text-lg md:text-xl mb-8 text-gray-300">
          Selected styles. Limited time only. Shop now and save big.
        </p>
        <button className="bg-white text-black px-8 py-4 text-sm font-medium hover:bg-gray-100 transition-colors">
          SHOP SALE
        </button>
      </div>
    </section>
  );
};

export default PromoBanner;

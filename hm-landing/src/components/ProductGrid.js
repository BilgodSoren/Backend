import React from 'react';

const ProductGrid = () => {
  const products = [
    { id: 1, name: 'Oversized Blazer', price: '$79.99', bgColor: 'bg-gray-200' },
    { id: 2, name: 'Slim Fit Jeans', price: '$49.99', bgColor: 'bg-blue-100' },
    { id: 3, name: 'Cotton T-Shirt', price: '$19.99', bgColor: 'bg-white' },
    { id: 4, name: 'Leather Jacket', price: '$199.99', bgColor: 'bg-gray-800' },
    { id: 5, name: 'Knit Sweater', price: '$59.99', bgColor: 'bg-rose-100' },
    { id: 6, name: 'Cargo Pants', price: '$69.99', bgColor: 'bg-green-100' },
    { id: 7, name: 'Denim Shirt', price: '$54.99', bgColor: 'bg-indigo-100' },
    { id: 8, name: 'Hoodie', price: '$44.99', bgColor: 'bg-gray-300' },
  ];

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">TRENDING NOW</h2>
        <p className="text-gray-600">Must-have pieces for this season</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {products.map((product) => (
          <div key={product.id} className="group cursor-pointer">
            <div className={`${product.bgColor} h-80 md:h-96 mb-3 flex items-center justify-center overflow-hidden transition-transform group-hover:scale-105`}>
              <span className="text-gray-400 text-sm font-medium">{product.name}</span>
            </div>
            <h3 className="text-sm font-medium text-gray-900 mb-1">{product.name}</h3>
            <p className="text-sm font-bold text-gray-900">{product.price}</p>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <button className="bg-black text-white px-8 py-4 text-sm font-medium hover:bg-gray-800 transition-colors">
          VIEW ALL PRODUCTS
        </button>
      </div>
    </section>
  );
};

export default ProductGrid;

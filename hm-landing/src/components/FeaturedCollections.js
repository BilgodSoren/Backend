import React from 'react';

const FeaturedCollections = () => {
  const collections = [
    {
      id: 1,
      title: 'WOMEN',
      subtitle: 'Spring Collection',
      bgColor: 'from-pink-100 to-rose-100',
    },
    {
      id: 2,
      title: 'MEN',
      subtitle: 'Urban Essentials',
      bgColor: 'from-blue-100 to-indigo-100',
    },
    {
      id: 3,
      title: 'KIDS',
      subtitle: 'Playful Styles',
      bgColor: 'from-yellow-100 to-orange-100',
    },
  ];

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">SHOP BY CATEGORY</h2>
        <p className="text-gray-600">Explore our curated collections</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {collections.map((collection) => (
          <div
            key={collection.id}
            className={`relative h-96 bg-gradient-to-br ${collection.bgColor} overflow-hidden group cursor-pointer`}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <h3 className="text-3xl font-bold text-gray-900 mb-2">{collection.title}</h3>
              <p className="text-gray-700 mb-6">{collection.subtitle}</p>
              <button className="bg-black text-white px-6 py-3 text-sm font-medium hover:bg-gray-800 transition-all transform group-hover:scale-105">
                SHOP NOW
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedCollections;

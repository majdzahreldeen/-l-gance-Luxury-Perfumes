import React from 'react';
import { Heart, Eye, ShoppingCart } from 'lucide-react';

const products = [
  {
    id: 1,
    name: "Midnight Orchid",
    price: "$285",
    image: "https://images.pexels.com/photos/1961795/pexels-photo-1961795.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop",
    description: "A mysterious blend of rare orchids and dark vanilla",
    notes: ["Orchid", "Vanilla", "Sandalwood"]
  },
  {
    id: 2,
    name: "Golden Amber",
    price: "$320",
    image: "https://images.pexels.com/photos/1191710/pexels-photo-1191710.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop",
    description: "Warm amber wrapped in golden honey and spices",
    notes: ["Amber", "Honey", "Cinnamon"]
  },
  {
    id: 3,
    name: "Rose Imperiale",
    price: "$350",
    image: "https://images.pexels.com/photos/1961821/pexels-photo-1961821.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop",
    description: "The queen of flowers in her most luxurious form",
    notes: ["Rose", "Oud", "Bergamot"]
  },
  {
    id: 4,
    name: "Ocean Breeze",
    price: "$265",
    image: "https://images.pexels.com/photos/1961828/pexels-photo-1961828.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop",
    description: "Fresh marine notes with citrus and white florals",
    notes: ["Sea Salt", "Citrus", "Lily"]
  }
];

const FeaturedProducts = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-gradient-gold">
            Featured Collection
          </h2>
          <p className="text-xl text-cream-200 max-w-3xl mx-auto leading-relaxed">
            Each fragrance in our collection is a masterpiece, carefully crafted with the finest ingredients from around the world.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="group relative bg-gray-800 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                
                {/* Hover Actions */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-white bg-opacity-20 backdrop-blur-custom p-2 rounded-full hover:bg-gold-400 hover:text-black transition-colors duration-300">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="bg-white bg-opacity-20 backdrop-blur-custom p-2 rounded-full hover:bg-gold-400 hover:text-black transition-colors duration-300">
                    <Eye className="w-5 h-5" />
                  </button>
                </div>
                
                {/* Product Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-serif text-2xl font-bold text-white mb-2">{product.name}</h3>
                  <p className="text-cream-200 text-sm mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                    {product.notes.map((note, noteIndex) => (
                      <span key={noteIndex} className="bg-gold-400 bg-opacity-20 text-gold-400 px-2 py-1 rounded-full text-xs">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-gold-400 font-serif">{product.price}</span>
                  <button className="bg-gold-400 text-black px-4 py-2 rounded-full font-semibold hover:bg-gold-500 transition-colors duration-300 flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="border-2 border-gold-400 text-gold-400 px-8 py-3 rounded-full font-semibold hover:bg-gold-400 hover:text-black transition-all duration-300">
            View All Perfumes
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
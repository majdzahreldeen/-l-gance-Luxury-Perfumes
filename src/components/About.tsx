import React from 'react';
import { Award, Sparkles, Heart } from 'lucide-react';

const About = () => {
  return (
    <section className="py-20 px-4 bg-cream-50 text-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-serif text-5xl md:text-6xl font-bold mb-8 text-black">
              The Art of <span className="text-gradient-gold">Perfumery</span>
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              For over two decades, Élégance has been at the forefront of luxury perfumery, creating extraordinary fragrances that capture the essence of sophistication and elegance.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Our master perfumers combine traditional French techniques with innovative artistry, sourcing the finest raw materials from around the globe to create scents that are both timeless and contemporary.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4">
                <div className="bg-gold-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-black" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">Premium Quality</h3>
                <p className="text-gray-600 text-sm">Only the finest ingredients make it into our bottles</p>
              </div>
              
              <div className="text-center p-4">
                <div className="bg-gold-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-black" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">Artisan Craft</h3>
                <p className="text-gray-600 text-sm">Each fragrance is meticulously crafted by hand</p>
              </div>
              
              <div className="text-center p-4">
                <div className="bg-gold-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-black" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">Passion Driven</h3>
                <p className="text-gray-600 text-sm">Every bottle represents our love for perfumery</p>
              </div>
            </div>
            
            <button className="bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors duration-300">
              Discover Our Heritage
            </button>
          </div>
          
          <div className="relative">
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1458808/pexels-photo-1458808.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"
                alt="Perfume creation process"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
              <div className="absolute -bottom-8 -right-8 bg-gold-400 w-24 h-24 rounded-full flex items-center justify-center shadow-xl">
                <span className="font-serif text-2xl font-bold text-black">25+</span>
              </div>
            </div>
            
            <div className="absolute -top-8 -left-8 bg-black text-white p-6 rounded-2xl shadow-xl max-w-xs">
              <p className="font-serif text-lg font-bold mb-2">Master Perfumer</p>
              <p className="text-sm text-gray-300">Creating exceptional fragrances since 1998</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
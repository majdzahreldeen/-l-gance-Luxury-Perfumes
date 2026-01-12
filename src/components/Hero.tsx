import React from 'react';
import { Star, ShoppingBag } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <Star className="text-gold-400 w-8 h-8 opacity-60" />
      </div>
      <div className="absolute bottom-32 right-16 animate-float" style={{ animationDelay: '2s' }}>
        <Star className="text-gold-400 w-6 h-6 opacity-40" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        <div className="animate-fade-in-up">
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold mb-6 text-shadow">
            <span className="text-gradient-gold">Élégance</span>
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-cream-200 font-light tracking-wide animate-fade-in-up animate-delay-200">
            Luxury Perfumes Crafted for the Extraordinary
          </p>
          <p className="text-lg mb-12 text-cream-300 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animate-delay-400">
            Discover our exclusive collection of handcrafted fragrances, where each scent tells a story of elegance, passion, and timeless beauty.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up animate-delay-600">
          <button className="group bg-gradient-gold text-black px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center gap-3 animate-glow">
            <ShoppingBag className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
            Explore Collection
          </button>
          <button className="border-2 border-gold-400 text-gold-400 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:bg-gold-400 hover:text-black hover:scale-105">
            Our Story
          </button>
        </div>
        
        {/* Stats */}
        <div className="flex justify-center gap-8 md:gap-16 mt-16 animate-fade-in-up animate-delay-600">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gold-400 font-serif">50+</div>
            <div className="text-cream-300 text-sm tracking-wider">Unique Scents</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gold-400 font-serif">25</div>
            <div className="text-cream-300 text-sm tracking-wider">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gold-400 font-serif">10K+</div>
            <div className="text-cream-300 text-sm tracking-wider">Happy Clients</div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-1 h-16 bg-gradient-to-b from-gold-400 to-transparent rounded-full"></div>
      </div>
    </div>
  );
};

export default Hero;
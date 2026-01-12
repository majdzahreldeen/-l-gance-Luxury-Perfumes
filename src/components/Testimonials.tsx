import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Isabella Martinez",
    role: "Fashion Designer",
    image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    content: "Élégance perfumes are pure artistry. The Midnight Orchid has become my signature scent - it's sophisticated, mysterious, and absolutely unforgettable.",
    rating: 5
  },
  {
    id: 2,
    name: "James Wellington",
    role: "Art Curator",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    content: "The attention to detail in every bottle is remarkable. These aren't just perfumes, they're olfactory masterpieces that tell stories.",
    rating: 5
  },
  {
    id: 3,
    name: "Sophie Chen",
    role: "Luxury Consultant",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    content: "I've tried countless luxury perfumes, but Élégance stands in a class of its own. The longevity and complexity are absolutely extraordinary.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-gradient-gold">
            What Our Clients Say
          </h2>
          <p className="text-xl text-cream-200 max-w-3xl mx-auto">
            Discover why discerning individuals choose Élégance for their most treasured moments.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id}
              className="bg-gray-900 rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="mb-6">
                <Quote className="w-12 h-12 text-gold-400 mb-4" />
                <p className="text-cream-200 text-lg leading-relaxed italic">
                  "{testimonial.content}"
                </p>
              </div>
              
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold-400 fill-current" />
                ))}
              </div>
              
              <div className="flex items-center">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4 ring-2 ring-gold-400"
                />
                <div>
                  <h4 className="font-semibold text-white text-lg">{testimonial.name}</h4>
                  <p className="text-gold-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-4 bg-gray-900 rounded-full px-6 py-3">
            <div className="flex -space-x-2">
              {testimonials.map((testimonial) => (
                <img 
                  key={testimonial.id}
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-black"
                />
              ))}
            </div>
            <span className="text-cream-200">Trusted by 10,000+ luxury enthusiasts</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
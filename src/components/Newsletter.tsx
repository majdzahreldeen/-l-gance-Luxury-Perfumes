import React, { useState } from 'react';
import { Mail, Gift } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-gray-900 to-black">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gold-400 rounded-full mb-6">
            <Gift className="w-10 h-10 text-black" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-white">
            Exclusive <span className="text-gradient-gold">Insider Access</span>
          </h2>
          <p className="text-xl text-cream-200 mb-8 leading-relaxed">
            Join our exclusive community and be the first to discover new fragrances, receive special offers, and get insider access to limited editions.
          </p>
        </div>
        
        <div className="bg-white bg-opacity-10 backdrop-blur-custom rounded-2xl p-8 mb-8">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full pl-12 pr-4 py-4 bg-black bg-opacity-50 border border-gray-600 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400 focus:ring-opacity-20 transition-all duration-300"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-gradient-gold text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition-all duration-300 whitespace-nowrap"
            >
              {subscribed ? 'Welcome!' : 'Join Now'}
            </button>
          </form>
          
          {subscribed && (
            <div className="mt-4 p-4 bg-green-500 bg-opacity-20 border border-green-400 rounded-lg text-green-400 animate-fade-in-up">
              Thank you for subscribing! Check your email for an exclusive welcome offer.
            </div>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-4">
            <div className="text-2xl font-bold text-gold-400 mb-2">20% Off</div>
            <div className="text-cream-200 text-sm">Welcome discount on your first purchase</div>
          </div>
          <div className="p-4">
            <div className="text-2xl font-bold text-gold-400 mb-2">Early Access</div>
            <div className="text-cream-200 text-sm">Be first to shop new collections</div>
          </div>
          <div className="p-4">
            <div className="text-2xl font-bold text-gold-400 mb-2">VIP Events</div>
            <div className="text-cream-200 text-sm">Exclusive invitations to perfume workshops</div>
          </div>
        </div>
        
        <p className="text-xs text-gray-500 mt-8">
          We respect your privacy. Unsubscribe at any time. Terms & Conditions apply.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
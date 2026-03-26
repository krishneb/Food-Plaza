import React from 'react';
import { motion } from 'motion/react';
import { Leaf, ChefHat, Truck } from 'lucide-react';

const Hero = () => {
  const whyUs = [
    { icon: <Leaf className="w-6 h-6" />, title: 'Fresh Ingredients' },
    { icon: <ChefHat className="w-6 h-6" />, title: 'Family Recipes' },
    { icon: <Truck className="w-6 h-6" />, title: 'Fast Delivery' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1920"
          alt="Restaurant Ambiance"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-brown/70 via-deep-brown/50 to-deep-brown/80" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-8xl font-serif font-bold text-cream mb-6 tracking-tight">
            Experience the <span className="text-saffron">Soul</span> of <br />
            Authentic India
          </h1>
          <p className="text-xl md:text-2xl text-cream/90 font-light max-w-3xl mx-auto mb-10 leading-relaxed italic">
            "Taste the tradition, feel the warmth, and savor every bite of our family recipes passed down through generations."
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#menu"
              className="px-10 py-4 bg-saffron text-cream rounded-full font-bold text-lg hover:bg-gold transition-all duration-300 shadow-xl transform hover:scale-105"
            >
              View Our Menu
            </a>
            <a
              href="#contact"
              className="px-10 py-4 border-2 border-cream text-cream rounded-full font-bold text-lg hover:bg-cream hover:text-deep-brown transition-all duration-300 shadow-xl transform hover:scale-105"
            >
              Book a Table
            </a>
          </div>
        </motion.div>
      </div>

      {/* Why Choose Us Strip */}
      <div className="absolute bottom-0 left-0 w-full z-10 bg-deep-brown/90 backdrop-blur-md py-8 border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyUs.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.2 }}
                className="flex items-center justify-center md:justify-start gap-4 text-cream group"
              >
                <div className="p-3 bg-saffron/20 rounded-full group-hover:bg-saffron transition-colors duration-300">
                  {item.icon}
                </div>
                <span className="text-lg font-medium tracking-wide uppercase">{item.title}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import React from 'react';
import { motion } from 'motion/react';
import { STATS } from '../constants';

const About = () => {
  return (
    <section id="about" className="py-24 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left Side: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1200"
                alt="Chef at Work"
                className="w-full h-full object-cover aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-saffron/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 p-8 bg-deep-brown rounded-2xl shadow-xl hidden md:block">
              <p className="text-cream text-3xl font-serif font-bold italic">"Authentic"</p>
              <p className="text-saffron font-bold uppercase tracking-widest text-sm">Since 2010</p>
            </div>
          </motion.div>

          {/* Right Side: Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-saffron font-bold uppercase tracking-[0.3em] mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-deep-brown mb-8 leading-tight">
              A Legacy of <span className="text-gold italic">Taste</span> and Tradition
            </h2>
            <p className="text-lg text-deep-brown/80 leading-relaxed mb-8 font-light">
              Founded in 2010, <span className="font-bold text-deep-brown">Food Plaza</span> has been a beacon of authentic North Indian cuisine in the heart of Kolkata. Our journey began with a simple mission: to bring the rich, diverse flavors of our ancestral kitchens to every plate.
            </p>
            <p className="text-lg text-deep-brown/80 leading-relaxed mb-12 font-light">
              Every dish we serve is a testament to our commitment to quality. We use family recipes passed down through generations, combined with the freshest local ingredients and traditional tandoori techniques, to create a dining experience that feels like home.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-deep-brown/10">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <p className="text-4xl font-serif font-bold text-saffron mb-2">{stat.value}</p>
                  <p className="text-sm text-deep-brown/60 uppercase tracking-widest font-bold">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

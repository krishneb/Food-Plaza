import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../constants';
import { MenuCategory } from '../types';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');

  const categories: MenuCategory[] = ['All', 'Starters', 'Main Course', 'Breads', 'Desserts', 'Drinks'];

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-deep-brown relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-saffron rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-saffron font-bold uppercase tracking-[0.4em] mb-4 block"
          >
            Our Menu
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-serif font-bold text-cream mb-6"
          >
            Savor the <span className="text-gold italic">Flavors</span> of India
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="w-24 h-1 bg-saffron mx-auto mb-12"
          />

          {/* Tab Filters */}
          <div className="flex flex-nowrap md:flex-wrap overflow-x-auto md:justify-center gap-4 mb-16 pb-4 md:pb-0 no-scrollbar">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-bold text-xs md:text-sm uppercase tracking-widest transition-all duration-300 border-2 whitespace-nowrap shrink-0 ${
                  activeCategory === category
                    ? 'bg-saffron border-saffron text-cream shadow-lg scale-105'
                    : 'bg-transparent border-cream/20 text-cream/60 hover:border-cream/50 hover:text-cream'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Menu List */}
        <motion.div 
          layout
          className="flex flex-col gap-6 max-w-4xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="bg-cream/5 backdrop-blur-sm rounded-xl border border-cream/10 p-6 group hover:border-saffron/30 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-4 h-4 rounded-full border-2 bg-white flex items-center justify-center shrink-0 ${item.isVeg ? 'border-green-600' : 'border-red-600'}`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
                      </div>
                      <h3 className="text-xl md:text-2xl font-serif font-bold text-cream group-hover:text-saffron transition-colors">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-cream/60 font-light text-sm md:text-base leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between md:flex-col md:items-end gap-4 shrink-0">
                    <p className="text-gold font-serif font-bold text-2xl">₹{item.price}</p>
                    <a 
                      href="#order"
                      className="text-saffron hover:text-cream transition-colors font-bold text-xs uppercase tracking-widest flex items-center gap-2 px-4 py-2 rounded-lg border border-saffron/30 hover:bg-saffron transition-all duration-300"
                    >
                      Book <span className="hidden md:inline">Now</span> <span>→</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;

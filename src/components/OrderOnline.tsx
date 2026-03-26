import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Bike } from 'lucide-react';

const OrderOnline = () => {
  return (
    <section id="order" className="py-24 bg-cream relative overflow-hidden">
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
            Order Online
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-serif font-bold text-deep-brown mb-6"
          >
            Get your <span className="text-gold italic">favourite</span> dishes <br />
            delivered to your doorstep
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-lg text-deep-brown/60 max-w-2xl mx-auto mb-12 font-light"
          >
            "Experience the same authentic taste in the comfort of your home. We partner with the best delivery services to ensure your food arrives hot and fresh."
          </motion.p>

          {/* Order Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-12">
            {/* Zomato Button */}
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative w-full sm:w-72 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center gap-4 border-2 border-transparent hover:border-[#E23744] transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-[#E23744] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <div className="relative z-10 flex items-center gap-4">
                <div className="w-10 h-10 bg-[#E23744] rounded-full flex items-center justify-center group-hover:bg-white transition-colors">
                  <ShoppingBag className="text-white w-5 h-5 group-hover:text-[#E23744] transition-colors" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-deep-brown/40 group-hover:text-white/60 transition-colors">Order via</p>
                  <p className="text-2xl font-serif font-bold text-[#E23744] group-hover:text-white transition-colors">Zomato</p>
                </div>
              </div>
            </motion.a>

            {/* Swiggy Button */}
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative w-full sm:w-72 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center gap-4 border-2 border-transparent hover:border-[#FC8019] transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-[#FC8019] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <div className="relative z-10 flex items-center gap-4">
                <div className="w-10 h-10 bg-[#FC8019] rounded-full flex items-center justify-center group-hover:bg-white transition-colors">
                  <Bike className="text-white w-5 h-5 group-hover:text-[#FC8019] transition-colors" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-deep-brown/40 group-hover:text-white/60 transition-colors">Order via</p>
                  <p className="text-2xl font-serif font-bold text-[#FC8019] group-hover:text-white transition-colors">Swiggy</p>
                </div>
              </div>
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-center gap-2 text-deep-brown/40 font-bold uppercase tracking-widest text-xs"
          >
            <div className="w-8 h-[1px] bg-deep-brown/20" />
            Average delivery time: 30-45 minutes
            <div className="w-8 h-[1px] bg-deep-brown/20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OrderOnline;

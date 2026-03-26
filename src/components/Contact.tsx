import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Contact = () => {
  const socialLinks = [
    { icon: <Instagram className="w-5 h-5" />, href: '#', label: 'Instagram' },
    { icon: <Facebook className="w-5 h-5" />, href: '#', label: 'Facebook' },
    { icon: <MessageCircle className="w-5 h-5" />, href: '#', label: 'WhatsApp' },
  ];

  return (
    <section id="contact" className="py-24 bg-deep-brown relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-saffron font-bold uppercase tracking-[0.4em] mb-4 block"
          >
            Find Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-serif font-bold text-cream mb-6"
          >
            Visit Our <span className="text-gold italic">Sanctuary</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="w-24 h-1 bg-saffron mx-auto mb-12"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Left Column: Contact Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-cream/5 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-cream/10 flex flex-col justify-between"
          >
            <div className="space-y-10">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-saffron/20 rounded-2xl flex items-center justify-center shrink-0 border border-saffron/20">
                  <MapPin className="text-saffron w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-cream font-serif font-bold text-xl mb-2 tracking-wide">Our Address</h4>
                  <p className="text-cream/60 font-light leading-relaxed">{CONTACT_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-saffron/20 rounded-2xl flex items-center justify-center shrink-0 border border-saffron/20">
                  <Phone className="text-saffron w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-cream font-serif font-bold text-xl mb-2 tracking-wide">Phone Number</h4>
                  <p className="text-cream/60 font-light leading-relaxed">{CONTACT_INFO.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-saffron/20 rounded-2xl flex items-center justify-center shrink-0 border border-saffron/20">
                  <Mail className="text-saffron w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-cream font-serif font-bold text-xl mb-2 tracking-wide">Email Us</h4>
                  <p className="text-cream/60 font-light leading-relaxed">{CONTACT_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-saffron/20 rounded-2xl flex items-center justify-center shrink-0 border border-saffron/20">
                  <Clock className="text-saffron w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-cream font-serif font-bold text-xl mb-2 tracking-wide">Opening Hours</h4>
                  <p className="text-cream/60 font-light leading-relaxed">{CONTACT_INFO.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-10 border-t border-cream/10">
              <h4 className="text-cream font-serif font-bold text-xl mb-6 tracking-wide">Follow Our Journey</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-12 h-12 bg-cream/5 hover:bg-saffron rounded-full flex items-center justify-center text-cream transition-all duration-300 border border-cream/10"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-2xl border border-cream/10 h-full min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.568345116794!2d88.3503254759654!3d22.55168093351336!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027705973e6593%3A0x677947983697f30!2sPark%20St%2C%20Kolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1711285538000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Food Plaza Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

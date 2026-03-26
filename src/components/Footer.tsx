import React from 'react';
import { UtensilsCrossed } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-deep-brown py-16 border-t border-cream/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
          {/* Logo and Tagline */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <UtensilsCrossed className="text-saffron w-8 h-8" />
              <span className="text-3xl font-serif font-bold text-cream tracking-wider uppercase">
                Food Plaza
              </span>
            </div>
            <p className="text-cream/40 font-light italic max-w-xs mx-auto md:mx-0">
              "Bringing the authentic soul of North Indian cuisine to your plate since 2010."
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-8">
            {quickLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-cream/60 hover:text-saffron transition-colors font-bold text-sm uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-10 border-t border-cream/5 text-center">
          <p className="text-cream/20 text-xs uppercase tracking-[0.3em] font-bold">
            © {currentYear} Food Plaza. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

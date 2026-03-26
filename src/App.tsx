import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import OrderOnline from './components/OrderOnline';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('.section-fade-in');
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <div className="min-h-screen bg-cream selection:bg-saffron selection:text-cream">
      <Navbar />
      
      <main>
        <Hero />
        
        <div className="section-fade-in">
          <About />
        </div>
        
        <div className="section-fade-in">
          <Menu />
        </div>
        
        <div className="section-fade-in">
          <OrderOnline />
        </div>
        
        <div className="section-fade-in">
          <Contact />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

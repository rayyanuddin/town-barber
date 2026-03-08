import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import BusinessHours from '../components/BusinessHours';
import Reviews from '../components/Reviews';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';
import PageTransition from '../components/PageTransition';

const HomePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageTransition>
      <div>
        <Hero />
        <About />
        <Services />
        <BusinessHours />
        <Reviews />
        <Gallery />
        <Contact />
      </div>
    </PageTransition>
  );
};

export default HomePage;
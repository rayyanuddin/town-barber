import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ServiceCard from './ServiceCard';

const Services = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Services', icon: '✂️' },
    { id: 'cuts', name: 'Haircuts', icon: '💈' },
    { id: 'shaves', name: 'Shaves', icon: '🪒' },
    { id: 'beard', name: 'Beard', icon: '🧔' },
  ];

  const services = [
    { id: 1, title: "Men's Haircut", price: "$23", icon: "💈", category: "cuts", duration: "30 min", popularity: 95 },
    { id: 2, title: "Military/Police", price: "$20", icon: "🎖️", category: "cuts", duration: "30 min", popularity: 80 },
    { id: 3, title: "Seniors & Boys", price: "$20", icon: "👦", category: "cuts", duration: "25 min", popularity: 75 },
    { id: 4, title: "Beard Trim", price: "$18", icon: "🧔", category: "beard", duration: "20 min", popularity: 85 },
    { id: 5, title: "Straight Razor Shave", price: "$30", icon: "🪒", category: "shaves", duration: "45 min", popularity: 90 },
    { id: 6, title: "Women's Cut", price: "$32", icon: "✂️", category: "cuts", duration: "40 min", popularity: 70 },
  ];

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="relative py-32 px-6 bg-gradient-to-b from-black via-zinc-900 to-black overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-20 w-64 h-64 border border-gold/10 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-20 w-96 h-96 border border-gold/10 rounded-full"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-24 h-1 bg-gold mx-auto mb-6"
          />
          <h2 className="text-5xl md:text-6xl font-bold serif gold mb-4">
            Premium Services
          </h2>
          <p className="text-xl text-gray-400">
            Expert grooming tailored to you
          </p>
        </motion.div>

        {/* Category Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-3 rounded-full text-sm uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                activeCategory === cat.id
                  ? 'bg-gold text-black'
                  : 'border border-gold/30 text-gray-400 hover:border-gold hover:text-gold'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Services Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="wait">
            {filteredServices.map((service, index) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                price={service.price}
                icon={service.icon}
                duration={service.duration}
                popularity={service.popularity}
                delay={index * 0.1}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Booking CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <motion.a
            href="tel:+17036797307"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-gold to-amber-500 text-black px-12 py-5 rounded-2xl text-xl font-bold shadow-2xl hover:shadow-gold/30 transition-all duration-300"
          >
            <span>📞</span>
            <span>Book Your Appointment Now</span>
            <span>→</span>
          </motion.a>
          <p className="text-gray-400 mt-4">
            Walk-ins always welcome • No appointment needed
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
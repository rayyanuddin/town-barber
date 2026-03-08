import React from 'react';
import { motion } from 'framer-motion';

const ServiceCard = ({ title, price, icon, duration, popularity, delay = 0 }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ 
        y: -10,
        boxShadow: '0 30px 60px rgba(212, 175, 55, 0.2)',
        borderColor: '#d4af37'
      }}
      className="group relative bg-black/60 backdrop-blur-sm border border-gold/20 rounded-2xl p-8 overflow-hidden"
    >
      {/* Background Gradient */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileHover={{ scale: 1, opacity: 1 }}
        className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent"
      />

      {/* Popularity Bar */}
      {popularity && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-zinc-800">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${popularity}%` }}
            transition={{ duration: 1, delay }}
            className="h-full bg-gold"
          />
        </div>
      )}

      {/* Icon */}
      <motion.div
        whileHover={{ rotate: 10, scale: 1.1 }}
        className="relative z-10 text-6xl mb-6"
      >
        {icon}
      </motion.div>

      {/* Title */}
      <h3 className="relative z-10 text-2xl font-serif gold mb-3">
        {title}
      </h3>

      {/* Price */}
      <div className="relative z-10 flex items-baseline gap-2 mb-4">
        <span className="text-4xl font-bold text-white">{price}</span>
        {duration && (
          <span className="text-sm text-gray-400">/ {duration}</span>
        )}
      </div>

      {/* Features */}
      <ul className="relative z-10 space-y-2 mb-6">
        <li className="flex items-center gap-2 text-sm text-gray-400">
          <span className="text-gold">✓</span> Professional service
        </li>
        <li className="flex items-center gap-2 text-sm text-gray-400">
          <span className="text-gold">✓</span> Premium products
        </li>
        <li className="flex items-center gap-2 text-sm text-gray-400">
          <span className="text-gold">✓</span> Expert barbers
        </li>
      </ul>

      {/* Book Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative z-10 w-full border-2 border-gold text-gold py-3 rounded-xl font-semibold hover:bg-gold hover:text-black transition-all duration-300"
      >
        Book Now
      </motion.button>

      {/* Decorative Elements */}
      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gold/5 rounded-full blur-2xl group-hover:bg-gold/10 transition-all duration-500" />
    </motion.div>
  );
};

export default ServiceCard;
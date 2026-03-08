import React from 'react';
import { motion } from 'framer-motion';

const ReviewCard = ({ name, review, rating, date, avatar, delay = 0 }) => {
  const stars = '⭐'.repeat(rating);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ 
        y: -8,
        boxShadow: '0 30px 60px rgba(212, 175, 55, 0.15)',
        borderColor: '#d4af37'
      }}
      className="group relative bg-black/50 backdrop-blur-sm border border-gold/20 rounded-2xl p-8 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold rounded-full blur-3xl" />
      </div>

      {/* Quote Mark */}
      <div className="absolute top-4 right-4 text-6xl text-gold/20 font-serif">
        "
      </div>

      {/* Header */}
      <div className="flex items-start gap-4 mb-6">
        {/* Avatar */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="w-16 h-16 bg-gold/10 rounded-xl border-2 border-gold/30 flex items-center justify-center text-3xl"
        >
          {avatar || '👤'}
        </motion.div>

        <div className="flex-1">
          <h4 className="text-xl font-serif gold mb-1">{name}</h4>
          <div className="text-gold text-sm mb-1">{stars}</div>
          {date && <p className="text-xs text-gray-500">{date}</p>}
        </div>
      </div>

      {/* Review Text */}
      <p className="text-gray-300 leading-relaxed mb-6 relative z-10">
        "{review}"
      </p>

      {/* Google Badge */}
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <span className="text-gold">✓</span>
        <span>Verified Google Review</span>
      </div>

      {/* Hover Effect Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent"
      />
    </motion.div>
  );
};

export default ReviewCard;
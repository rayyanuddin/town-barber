import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReviewCard from './ReviewCard';

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    { 
      id: 1, 
      name: "Kellam Terry", 
      review: "New to the area and couldn't have been happier with the haircut. Very professional and experienced. The attention to detail was incredible and the atmosphere made me feel right at home.", 
      rating: 5,
      date: "March 2026",
      avatar: "👤"
    },
    { 
      id: 2, 
      name: "Nick DeGarmo", 
      review: "They do a great job, a lot of detail, and never rush. Happy to support a local business. Best barbershop in Herndon by far!", 
      rating: 5,
      date: "February 2026",
      avatar: "👨"
    },
    { 
      id: 3, 
      name: "Marcus Lee", 
      review: "Best straight razor shave I've ever had. Classic atmosphere and true craftsmanship. The hot towel treatment is absolutely amazing.", 
      rating: 5,
      date: "January 2026",
      avatar: "👱"
    },
  ];

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="reviews" className="relative py-32 px-6 bg-gradient-to-b from-zinc-900 to-black overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold/20 rounded-full"
            animate={{
              x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
              y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
            }}
          />
        ))}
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
            Client Stories
          </h2>
        </motion.div>

        {/* Rating Overview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="bg-black/50 backdrop-blur-xl border border-gold/30 rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Large Rating */}
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
                  <span className="text-7xl font-bold text-white">4.7</span>
                  <div className="text-3xl text-gold">⭐⭐⭐⭐⭐</div>
                </div>
                <p className="text-2xl text-gray-300 mb-2">Outstanding Rating</p>
                <p className="text-gray-400">Based on 185 Google Reviews</p>
              </div>

              {/* Rating Bars */}
              <div className="space-y-4">
                {[5, 4, 3, 2, 1].map((star) => (
                  <div key={star} className="flex items-center gap-4">
                    <span className="text-gold w-12">{star} stars</span>
                    <div className="flex-1 h-3 bg-zinc-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: star === 5 ? '85%' : star === 4 ? '10%' : '5%' }}
                        transition={{ duration: 1, delay: star * 0.1 }}
                        className="h-full bg-gold rounded-full"
                      />
                    </div>
                    <span className="text-gray-400 w-12">
                      {star === 5 ? '85%' : star === 4 ? '10%' : '5%'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Featured Review Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-black/50 backdrop-blur-xl border border-gold/30 rounded-3xl p-8 md:p-12"
            >
              <div className="flex items-start gap-6">
                {/* Avatar */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-20 h-20 bg-gold/10 rounded-2xl border-2 border-gold/30 flex items-center justify-center text-4xl"
                >
                  {reviews[currentIndex].avatar}
                </motion.div>

                <div className="flex-1">
                  {/* Rating */}
                  <div className="text-gold text-2xl mb-3">
                    {'⭐'.repeat(reviews[currentIndex].rating)}
                  </div>

                  {/* Review Text */}
                  <p className="text-xl text-gray-200 italic mb-6 leading-relaxed">
                    "{reviews[currentIndex].review}"
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-2xl font-serif gold mb-1">
                        {reviews[currentIndex].name}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {reviews[currentIndex].date}
                      </p>
                    </div>

                    {/* Google Badge */}
                    <div className="flex items-center gap-2 bg-black/50 border border-gold/30 rounded-full px-4 py-2">
                      <span className="text-gold">G</span>
                      <span className="text-sm text-gray-400">Google Review</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={prevReview}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 w-12 h-12 bg-black/50 border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all duration-300"
          >
            ←
          </button>
          <button
            onClick={nextReview}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 w-12 h-12 bg-black/50 border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all duration-300"
          >
            →
          </button>
        </div>

        {/* Review Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {reviews.map((review, index) => (
            <ReviewCard
              key={review.id}
              name={review.name}
              review={review.review}
              rating={review.rating}
              date={review.date}
              avatar={review.avatar}
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
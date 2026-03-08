import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import ReviewCard from '../components/ReviewCard';

const ReviewsPage = () => {
  const [selectedRating, setSelectedRating] = useState('all');
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentTestimonial((prev) => (prev + 1) % featuredReviews.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const featuredReviews = [
    {
      id: 1,
      name: "Kellam Terry",
      review: "New to the area and couldn't have been happier with the haircut. The attention to detail was incredible - they really listened to what I wanted. Very professional and experienced team. Already booked my next appointment!",
      rating: 5,
      date: "March 2026",
      service: "Men's Haircut",
      avatar: "👨",
      location: "Herndon, VA"
    },
    {
      id: 2,
      name: "Nick DeGarmo",
      review: "They do a great job, a lot of detail, and never rush. Happy to support a local business. The atmosphere is exactly what you want in a barbershop - classic, comfortable, and welcoming. Best fade I've found in Northern Virginia.",
      rating: 5,
      date: "February 2026",
      service: "Fade + Beard Trim",
      avatar: "👤",
      location: "Reston, VA"
    },
    {
      id: 3,
      name: "Marcus Lee",
      review: "Best straight razor shave I've ever had. Classic atmosphere and true craftsmanship. The hot towel treatment, the precision, the aftershave - everything was perfect. This is what a real barbershop should feel like.",
      rating: 5,
      date: "January 2026",
      service: "Royal Shave",
      avatar: "👱",
      location: "Herndon, VA"
    }
  ];

  const allReviews = [
    { id: 1, name: "Kellam Terry", review: "New to the area and couldn't have been happier with the haircut. Very professional and experienced.", rating: 5, date: "March 2026", service: "Haircut", avatar: "👨" },
    { id: 2, name: "Nick DeGarmo", review: "They do a great job, a lot of detail, and never rush. Happy to support a local business.", rating: 5, date: "February 2026", service: "Fade", avatar: "👤" },
    { id: 3, name: "Marcus Lee", review: "Best straight razor shave I've ever had. Classic atmosphere and true craftsmanship.", rating: 5, date: "January 2026", service: "Shave", avatar: "👱" },
    { id: 4, name: "Sarah Johnson", review: "Took my son here for his first haircut. They were patient and did an amazing job! Made him feel comfortable and he left with a huge smile.", rating: 5, date: "March 2026", service: "Kids Cut", avatar: "👩" },
    { id: 5, name: "Robert Martinez", review: "Great atmosphere, skilled barbers. My go-to spot in Herndon. Always consistent, always professional.", rating: 5, date: "February 2026", service: "Haircut", avatar: "👨" },
    { id: 6, name: "David Williams", review: "Attention to detail is incredible. Best fade I've ever gotten. The lineup was crisp and exactly what I wanted.", rating: 5, date: "January 2026", service: "Fade", avatar: "👤" },
    { id: 7, name: "Jennifer Chen", review: "Finally found a barber who understands curly hair. Amazing cut and great conversation. Highly recommend!", rating: 5, date: "December 2025", service: "Women's Cut", avatar: "👩" },
    { id: 8, name: "Michael Thompson", review: "Walked in without appointment, got served right away. Friendly staff, clean shop, excellent cut. What more could you want?", rating: 5, date: "March 2026", service: "Haircut", avatar: "👨" },
    { id: 9, name: "Chris Anderson", review: "The straight razor shave is an experience everyone should try. So relaxing, so professional. Will be coming back monthly.", rating: 5, date: "February 2026", service: "Shave", avatar: "👱" },
  ];

  const ratingStats = {
    5: allReviews.filter(r => r.rating === 5).length,
    4: allReviews.filter(r => r.rating === 4).length,
    3: allReviews.filter(r => r.rating === 3).length,
    2: allReviews.filter(r => r.rating === 2).length,
    1: allReviews.filter(r => r.rating === 1).length,
  };

  const totalReviews = allReviews.length;
  const averageRating = (allReviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1);

  const filteredReviews = selectedRating === 'all' 
    ? allReviews 
    : allReviews.filter(r => r.rating === parseInt(selectedRating));

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % featuredReviews.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + featuredReviews.length) % featuredReviews.length);
    setIsAutoPlaying(false);
  };

  return (
    <PageTransition>
      <div className="bg-black min-h-screen">
        {/* Hero Section with Parallax */}
        <section className="relative h-[70vh] flex items-center justify-center text-center px-4 overflow-hidden">
          <motion.div
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2 }}
            className="absolute inset-0"
          >
            <img 
              src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1974&auto=format&fit=crop" 
              alt="Reviews" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black" />
          </motion.div>

          {/* Animated Background */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity }}
              className="absolute -top-20 -right-20 w-64 h-64 border-2 border-gold/20 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity }}
              className="absolute -bottom-20 -left-20 w-96 h-96 border-2 border-gold/20 rounded-full"
            />
            
            {/* Floating Stars */}
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-gold/20 text-2xl"
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * window.innerHeight,
                }}
                animate={{
                  y: [null, -30, 0],
                  rotate: [0, 180, 360],
                  opacity: [0, 0.3, 0],
                }}
                transition={{
                  duration: 5 + Math.random() * 5,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              >
                ⭐
              </motion.div>
            ))}
          </div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-3 px-6 py-3 bg-black/50 backdrop-blur-xl border border-gold/30 rounded-full">
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-2 h-2 bg-gold rounded-full"
                />
                <span className="text-gold tracking-wider">GOOGLE REVIEWS</span>
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                  className="w-2 h-2 bg-gold rounded-full"
                />
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-8xl font-bold serif mb-6"
            >
              <span className="text-white">What</span>
              <br />
              <span className="text-gold">Clients Say</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto"
            >
              Real reviews from real customers in Herndon
            </motion.p>

            {/* Overall Rating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-12 inline-flex items-center gap-6 bg-black/50 backdrop-blur-xl border-2 border-gold/30 rounded-2xl p-6"
            >
              <div className="text-center">
                <div className="text-5xl font-bold text-gold">{averageRating}</div>
                <div className="text-sm text-gray-400">out of 5</div>
              </div>
              <div className="text-3xl text-gold">⭐⭐⭐⭐⭐</div>
              <div className="text-left">
                <div className="text-2xl font-bold text-white">185+</div>
                <div className="text-sm text-gray-400">Google Reviews</div>
              </div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center gap-2 cursor-pointer"
              onClick={() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span className="text-gold text-sm">Read Reviews</span>
              <div className="w-6 h-10 border-2 border-gold/30 rounded-full flex justify-center">
                <motion.div
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-1 h-2 bg-gold rounded-full mt-2"
                />
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Featured Testimonial Carousel */}
        <section className="py-24 px-6 bg-gradient-to-b from-black to-zinc-900">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-serif gold text-center mb-16"
            >
              Featured Stories
            </motion.h2>

            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="bg-black/50 backdrop-blur-xl border-2 border-gold/30 rounded-3xl p-8 md:p-12"
                >
                  <div className="grid md:grid-cols-3 gap-8">
                    {/* Left Column - Author */}
                    <div className="text-center md:text-left">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="w-24 h-24 mx-auto md:mx-0 bg-gradient-to-br from-gold/20 to-gold/5 rounded-2xl border-2 border-gold/30 flex items-center justify-center text-5xl mb-4"
                      >
                        {featuredReviews[currentTestimonial].avatar}
                      </motion.div>
                      <h3 className="text-2xl font-serif gold mb-1">
                        {featuredReviews[currentTestimonial].name}
                      </h3>
                      <p className="text-gold/80 mb-2">{featuredReviews[currentTestimonial].location}</p>
                      <p className="text-sm text-gray-500">{featuredReviews[currentTestimonial].date}</p>
                      <div className="mt-4">
                        <span className="inline-block px-4 py-2 bg-gold/10 border border-gold/30 rounded-full text-gold text-sm">
                          {featuredReviews[currentTestimonial].service}
                        </span>
                      </div>
                    </div>

                    {/* Middle Column - Review */}
                    <div className="md:col-span-2">
                      <div className="text-6xl text-gold/20 font-serif mb-4">"</div>
                      <p className="text-xl text-gray-200 leading-relaxed mb-6">
                        {featuredReviews[currentTestimonial].review}
                      </p>
                      <div className="flex items-center gap-2">
                        <div className="text-2xl text-gold">
                          {'⭐'.repeat(featuredReviews[currentTestimonial].rating)}
                        </div>
                        <span className="text-gray-500">•</span>
                        <span className="text-gold">Verified Review</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Carousel Controls */}
              <button
                onClick={prevTestimonial}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-12 w-12 h-12 bg-black/50 border-2 border-gold/30 rounded-full flex items-center justify-center text-gold text-2xl hover:bg-gold hover:text-black transition-all"
              >
                ←
              </button>
              <button
                onClick={nextTestimonial}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-12 w-12 h-12 bg-black/50 border-2 border-gold/30 rounded-full flex items-center justify-center text-gold text-2xl hover:bg-gold hover:text-black transition-all"
              >
                →
              </button>

              {/* Dots */}
              <div className="flex justify-center gap-2 mt-8">
                {featuredReviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setCurrentTestimonial(i);
                      setIsAutoPlaying(false);
                    }}
                    className={`w-3 h-3 rounded-full transition-all ${
                      i === currentTestimonial 
                        ? 'bg-gold w-6' 
                        : 'bg-gold/30 hover:bg-gold/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Rating Distribution */}
        <section className="py-16 px-6 bg-black">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-zinc-900 to-black border-2 border-gold/20 rounded-3xl p-8 md:p-12"
            >
              <h3 className="text-3xl font-serif gold text-center mb-8">Rating Breakdown</h3>
              
              <div className="space-y-4">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = ratingStats[star];
                  const percentage = (count / totalReviews) * 100;
                  
                  return (
                    <div key={star} className="flex items-center gap-4">
                      <span className="text-gold w-12 text-lg">{star} ⭐</span>
                      <div className="flex-1 h-4 bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${percentage}%` }}
                          transition={{ duration: 1, delay: star * 0.1 }}
                          className="h-full bg-gradient-to-r from-gold to-amber-500 rounded-full"
                        />
                      </div>
                      <span className="text-gray-400 w-12">{count}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 pt-8 border-t border-gold/20 text-center">
                <p className="text-2xl text-gray-300 mb-2">
                  Based on <span className="text-gold font-bold">{totalReviews}+ reviews</span>
                </p>
                <p className="text-gray-500">from Google, Yelp, and Facebook</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Filter and All Reviews */}
        <section id="reviews" className="py-16 px-6 bg-zinc-900">
          <div className="max-w-7xl mx-auto">
            {/* Filter Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="flex flex-wrap justify-center gap-4 mb-12"
            >
              <button
                onClick={() => setSelectedRating('all')}
                className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all ${
                  selectedRating === 'all'
                    ? 'bg-gold text-black'
                    : 'border-2 border-gold/30 text-gray-400 hover:border-gold hover:text-gold'
                }`}
              >
                All Reviews ({totalReviews})
              </button>
              {[5, 4, 3].map((star) => (
                <button
                  key={star}
                  onClick={() => setSelectedRating(star.toString())}
                  className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                    selectedRating === star.toString()
                      ? 'bg-gold text-black'
                      : 'border-2 border-gold/30 text-gray-400 hover:border-gold hover:text-gold'
                  }`}
                >
                  <span>{star} ⭐</span>
                  <span className="text-xs">({ratingStats[star]})</span>
                </button>
              ))}
            </motion.div>

            {/* Reviews Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedRating}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredReviews.map((review, index) => (
                  <ReviewCard 
                    key={review.id} 
                    {...review} 
                    delay={index * 0.05}
                  />
                ))}
              </motion.div>
            </AnimatePresence>

            {filteredReviews.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <p className="text-2xl text-gray-400">No reviews with this rating yet</p>
              </motion.div>
            )}
          </div>
        </section>

        {/* Google Reviews Widget */}
        <section className="py-20 px-6 bg-black">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-zinc-900 to-black border-2 border-gold/30 rounded-3xl p-8 md:p-12 text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl mb-6"
              >
                ⭐
              </motion.div>
              
              <h3 className="text-3xl font-serif gold mb-4">Leave Us a Review</h3>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                Love your experience? Help others discover Town Barbershop by leaving a review on Google.
              </p>
              
              <motion.a
                href="https://g.page/townbarbershop/review"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-black font-bold rounded-xl hover:shadow-2xl hover:shadow-gold/30 transition-all"
              >
                <span>Write a Google Review</span>
                <span>→</span>
              </motion.a>

              <div className="mt-8 flex justify-center gap-4">
                {['Google', 'Yelp', 'Facebook'].map((platform) => (
                  <span key={platform} className="text-sm text-gray-500">
                    {platform}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-6 bg-gradient-to-b from-zinc-900 to-black">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: "185+", label: "Google Reviews", icon: "⭐" },
                { number: "4.7", label: "Average Rating", icon: "📊" },
                { number: "95%", label: "Would Recommend", icon: "👍" },
                { number: "5+", label: "Years Trusted", icon: "🕰️" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-3xl font-bold text-gold">{stat.number}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-32 px-6 overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop" 
              alt="Barbershop"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black" />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
            >
              <h2 className="text-4xl md:text-5xl font-serif gold mb-6">
                Experience It Yourself
              </h2>
              <p className="text-xl text-gray-300 mb-10">
                Join our community of satisfied customers in Herndon
              </p>
              <Link
                to="/contact"
                className="inline-block px-10 py-5 bg-gold text-black font-bold text-xl rounded-xl hover:shadow-2xl hover:shadow-gold/30 transition-all"
              >
                Visit Town Barbershop
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default ReviewsPage;
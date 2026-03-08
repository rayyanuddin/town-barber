import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition';

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('all');
  const [loadedImages, setLoadedImages] = useState({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fixed barbershop images from Unsplash
  const categories = ['all', 'interior', 'cuts', 'shaves', 'team'];

  const images = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=600&auto=format&fit=crop",
      alt: "Master barber cutting hair with precision",
      category: "cuts",
      title: "Precision Haircut",
      description: "Expert barber at work"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&auto=format&fit=crop",
      alt: "Classic barbershop interior with vintage chairs",
      category: "interior",
      title: "Vintage Interior",
      description: "Classic barbershop atmosphere"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1559599238-3087936371fc?q=80&w=1974&auto=format&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1559599238-3087936371fc?q=80&w=600&auto=format&fit=crop",
      alt: "Straight razor shave treatment",
      category: "shaves",
      title: "Luxury Shave",
      description: "Traditional straight razor"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1974&auto=format&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=600&auto=format&fit=crop",
      alt: "Modern barbershop waiting area",
      category: "interior",
      title: "Comfortable Lounge",
      description: "Relax while you wait"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1622286342621-4bd786cfa5a4?q=80&w=1974&auto=format&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1622286342621-4bd786cfa5a4?q=80&w=600&auto=format&fit=crop",
      alt: "Professional barber tools and products",
      category: "interior",
      title: "Premium Tools",
      description: "Professional equipment"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=600&auto=format&fit=crop",
      alt: "Beard trimming and grooming",
      category: "cuts",
      title: "Beard Grooming",
      description: "Expert beard shaping"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
      alt: "Master barber Michael Rossi",
      category: "team",
      title: "Michael Rossi",
      description: "Master Barber, 15 years"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
      alt: "Senior barber James Wilson",
      category: "team",
      title: "James Wilson",
      description: "Senior Barber, 10 years"
    },
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&auto=format&fit=crop",
      alt: "Barber David Chen",
      category: "team",
      title: "David Chen",
      description: "Barber, 7 years"
    },
    {
      id: 10,
      src: "https://images.unsplash.com/photo-1532710093735-eb33108c5222?q=80&w=2070&auto=format&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1532710093735-eb33108c5222?q=80&w=600&auto=format&fit=crop",
      alt: "Hot towel shave treatment",
      category: "shaves",
      title: "Hot Towel Shave",
      description: "Ultimate relaxation"
    },
    {
      id: 11,
      src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=2070&auto=format&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=600&auto=format&fit=crop",
      alt: "Barbershop interior with classic chairs",
      category: "interior",
      title: "Classic Chairs",
      description: "Vintage barber chairs"
    },
    {
      id: 12,
      src: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?q=80&w=2069&auto=format&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?q=80&w=600&auto=format&fit=crop",
      alt: "Hair styling products",
      category: "interior",
      title: "Premium Products",
      description: "Top-quality grooming"
    }
  ];

  const filteredImages = filter === 'all' 
    ? images 
    : images.filter(img => img.category === filter);

  const handleImageLoad = (id) => {
    setLoadedImages(prev => ({ ...prev, [id]: true }));
  };

  return (
    <PageTransition>
      <div className="bg-black min-h-screen">
        {/* Hero Section with Parallax */}
        <section className="relative h-[60vh] flex items-center justify-center text-center px-4 overflow-hidden">
          <motion.div
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2 }}
            className="absolute inset-0"
          >
            <img 
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop" 
              alt="Gallery" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black" />
          </motion.div>

          {/* Animated Shapes */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
              className="absolute -top-20 -right-20 w-64 h-64 border-2 border-gold/20 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-20 -left-20 w-96 h-96 border-2 border-gold/20 rounded-full"
            />
          </div>

          {/* Hero Content */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-3 px-6 py-3 bg-black/50 backdrop-blur-xl border border-gold/30 rounded-full">
                <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
                <span className="text-gold tracking-wider">OUR PORTFOLIO</span>
                <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-8xl font-bold serif gold mb-4"
            >
              Gallery
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-300"
            >
              Moments from our shop
            </motion.p>
          </div>
        </section>

        {/* Filter Categories */}
        <section className="py-12 px-6 bg-gradient-to-b from-black to-zinc-900">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap justify-center gap-4"
            >
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFilter(cat)}
                  className={`px-8 py-4 rounded-xl text-sm uppercase tracking-wider font-semibold transition-all duration-300 ${
                    filter === cat
                      ? 'bg-gold text-black shadow-lg shadow-gold/30'
                      : 'border-2 border-gold/30 text-gray-400 hover:border-gold hover:text-gold'
                  }`}
                >
                  {cat}
                </motion.button>
              ))}
            </motion.div>

            {/* Image Count */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-center text-gray-500 mt-6"
            >
              Showing {filteredImages.length} {filteredImages.length === 1 ? 'image' : 'images'}
            </motion.p>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 px-6 bg-black">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredImages.map((image, index) => (
                  <motion.div
                    key={image.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ 
                      duration: 0.5,
                      delay: index * 0.05,
                      layout: { duration: 0.3 }
                    }}
                    whileHover={{ 
                      y: -10,
                      scale: 1.02,
                      transition: { duration: 0.2 }
                    }}
                    className="group relative cursor-pointer overflow-hidden rounded-2xl border-2 border-gold/20 hover:border-gold transition-all duration-500"
                    onClick={() => setSelectedImage(image)}
                  >
                    {/* Image Container */}
                    <div className="relative aspect-square overflow-hidden bg-zinc-900">
                      {/* Loading Placeholder */}
                      {!loadedImages[image.id] && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-12 h-12 border-4 border-gold/30 border-t-gold rounded-full animate-spin" />
                        </div>
                      )}
                      
                      <motion.img
                        src={image.thumbnail}
                        alt={image.alt}
                        onLoad={() => handleImageLoad(image.id)}
                        className={`w-full h-full object-cover transition-all duration-700 ${
                          loadedImages[image.id] ? 'opacity-100' : 'opacity-0'
                        } group-hover:scale-110`}
                      />

                      {/* Overlay Gradient */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"
                      />

                      {/* Content Overlay */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileHover={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute bottom-0 left-0 right-0 p-6"
                      >
                        <span className="inline-block px-3 py-1 bg-gold text-black text-xs rounded-full mb-3">
                          {image.category}
                        </span>
                        <h3 className="text-xl font-serif gold mb-1">{image.title}</h3>
                        <p className="text-sm text-gray-300">{image.description}</p>
                      </motion.div>

                      {/* Zoom Icon */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileHover={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-4 right-4 w-10 h-10 bg-gold rounded-full flex items-center justify-center"
                      >
                        <span className="text-black text-xl">+</span>
                      </motion.div>
                    </div>

                    {/* Category Badge (Mobile) */}
                    <div className="absolute top-4 left-4 sm:hidden">
                      <span className="px-3 py-1 bg-black/80 backdrop-blur-sm border border-gold/30 rounded-full text-xs text-gold">
                        {image.category}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* No Results Message */}
            {filteredImages.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <p className="text-2xl text-gray-400">No images found in this category</p>
              </motion.div>
            )}
          </div>
        </section>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", damping: 25 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-6xl w-full"
              >
                {/* Image Container */}
                <div className="relative rounded-2xl overflow-hidden border-4 border-gold/30">
                  <img
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    className="w-full h-auto"
                  />
                  
                  {/* Image Info */}
                  <motion.div
                    initial={{ y: 100 }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent"
                  >
                    <h3 className="text-3xl font-serif gold mb-2">{selectedImage.title}</h3>
                    <p className="text-gray-300 text-lg">{selectedImage.description}</p>
                    <span className="inline-block mt-3 px-4 py-2 bg-gold/20 border border-gold/30 rounded-full text-gold">
                      {selectedImage.category}
                    </span>
                  </motion.div>
                </div>

                {/* Close Button */}
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedImage(null)}
                  className="absolute -top-12 right-0 text-white hover:text-gold text-4xl"
                >
                  ×
                </motion.button>

                {/* Navigation Arrows */}
                <button
                  onClick={() => {
                    const currentIndex = images.findIndex(img => img.id === selectedImage.id);
                    const prevIndex = (currentIndex - 1 + images.length) % images.length;
                    setSelectedImage(images[prevIndex]);
                  }}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/50 border border-gold/30 rounded-full flex items-center justify-center text-gold text-2xl hover:bg-gold hover:text-black transition-all duration-300"
                >
                  ←
                </button>
                <button
                  onClick={() => {
                    const currentIndex = images.findIndex(img => img.id === selectedImage.id);
                    const nextIndex = (currentIndex + 1) % images.length;
                    setSelectedImage(images[nextIndex]);
                  }}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/50 border border-gold/30 rounded-full flex items-center justify-center text-gold text-2xl hover:bg-gold hover:text-black transition-all duration-300"
                >
                  →
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats Section */}
        <section className="py-20 px-6 bg-gradient-to-b from-zinc-900 to-black">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: "50+", label: "Styles", icon: "💈" },
                { number: "12", label: "Years Combined", icon: "⏳" },
                { number: "1000+", label: "Happy Clients", icon: "👤" },
                { number: "24/7", label: "Walk-ins", icon: "🚪" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="text-4xl mb-3"
                  >
                    {stat.icon}
                  </motion.div>
                  <div className="text-3xl font-bold text-gold mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default GalleryPage;
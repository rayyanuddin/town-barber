import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('all');

  const categories = ['all', 'interior', 'cuts', 'shaves', 'team'];

  const images = [
    { id: 1, src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1974&auto=format&fit=crop", alt: "Barbershop interior", category: "interior", size: "large" },
    { id: 2, src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=1974&auto=format&fit=crop", alt: "Barber cutting hair", category: "cuts", size: "medium" },
    { id: 3, src: "https://images.unsplash.com/photo-1559599238-3087936371fc?q=80&w=1974&auto=format&fit=crop", alt: "Straight razor shave", category: "shaves", size: "medium" },
    { id: 4, src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop", alt: "Barber at work", category: "cuts", size: "large" },
    { id: 5, src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop", alt: "Waiting area", category: "interior", size: "medium" },
    { id: 6, src: "https://images.unsplash.com/photo-1622286342621-4bd786cfa5a4?q=80&w=1974&auto=format&fit=crop", alt: "Barber tools", category: "interior", size: "small" },
    { id: 7, src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop", alt: "Haircut", category: "cuts", size: "small" },
    { id: 8, src: "https://images.unsplash.com/photo-1532710093735-eb33108c5222?q=80&w=2070&auto=format&fit=crop", alt: "Shave", category: "shaves", size: "medium" },
    { id: 9, src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop", alt: "Barber", category: "team", size: "large" },
  ];

  const filteredImages = filter === 'all' 
    ? images 
    : images.filter(img => img.category === filter);

  const getSizeClass = (size) => {
    switch(size) {
      case 'large': return 'row-span-2 col-span-2';
      case 'medium': return 'row-span-1 col-span-1';
      case 'small': return 'row-span-1 col-span-1';
      default: return 'row-span-1 col-span-1';
    }
  };

  return (
    <section id="gallery" className="relative py-32 px-6 bg-gradient-to-b from-black via-zinc-900 to-black overflow-hidden">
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
          Our Gallery
        </h2>
        <p className="text-xl text-gray-400">
          Experience the atmosphere of our shop
        </p>
      </motion.div>

      {/* Filter Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-wrap justify-center gap-4 mb-12"
      >
        {categories.map((cat) => (
          <motion.button
            key={cat}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter(cat)}
            className={`px-6 py-3 rounded-full text-sm uppercase tracking-wider transition-all duration-300 ${
              filter === cat
                ? 'bg-gold text-black'
                : 'border border-gold/30 text-gray-400 hover:border-gold hover:text-gold'
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </motion.div>

      {/* Masonry Grid */}
      <motion.div
        layout
        className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]"
      >
        <AnimatePresence>
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.02, zIndex: 10 }}
              className={`relative group cursor-pointer overflow-hidden rounded-xl border border-gold/20 ${getSizeClass(image.size)}`}
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
              >
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-gold text-sm uppercase tracking-wider mb-1">
                    {image.category}
                  </p>
                  <p className="text-white font-semibold">
                    {image.alt}
                  </p>
                </div>
              </motion.div>

              {/* Category Badge */}
              <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm border border-gold/30 rounded-full px-3 py-1">
                <span className="text-xs text-gold">{image.category}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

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
              transition={{ type: "spring" }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full"
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-auto rounded-2xl border-4 border-gold/30"
              />
              
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-gold text-4xl"
              >
                ×
              </motion.button>

              {/* Image Info */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl"
              >
                <p className="text-gold text-xl font-serif mb-1">{selectedImage.alt}</p>
                <p className="text-gray-400">{selectedImage.category}</p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
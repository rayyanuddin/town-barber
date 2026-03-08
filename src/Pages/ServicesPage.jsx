import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import ServiceCard from '../components/ServiceCard';

const ServicesPage = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [isExploring, setIsExploring] = useState(false);
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Parallax effects
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.2]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  const services = [
    { 
      id: 1, 
      title: "Master's Cut", 
      price: "$23", 
      icon: "💈", 
      category: "cuts", 
      duration: "30 min", 
      expertise: "Expert Level",
      description: "Precision cutting by master barbers",
      longDescription: "Experience the art of precision cutting with our master barbers. Every detail is meticulously crafted to complement your facial structure and personal style.",
      highlights: ["Consultation", "Precision Cut", "Style Finish", "Neck Shave"]
    },
    { 
      id: 2, 
      title: "Military & First Responders", 
      price: "$20", 
      icon: "🎖️", 
      category: "special", 
      duration: "30 min", 
      expertise: "Any Barber",
      description: "Honoring those who serve",
      longDescription: "We're proud to offer discounted services to our military personnel, police officers, and firefighters as a token of gratitude for your service.",
      highlights: ["Quick Service", "Precision Fade", "Clean Lines", "Neck Trim"]
    },
    { 
      id: 3, 
      title: "Senior & Youth Cut", 
      price: "$20", 
      icon: "👦", 
      category: "cuts", 
      duration: "25 min", 
      expertise: "Patient Care",
      description: "Comfortable experience for all ages",
      longDescription: "Whether you're 8 or 80, we provide a comfortable, patient experience tailored to your needs. Our barbers are trained to work with all ages.",
      highlights: ["Gentle Approach", "Age-Appropriate", "Comfort Focus", "Style Guide"]
    },
    { 
      id: 4, 
      title: "Artisan Beard Sculpting", 
      price: "$18", 
      icon: "🧔", 
      category: "beard", 
      duration: "20 min", 
      expertise: "Specialist",
      description: "Expert beard grooming and styling",
      longDescription: "Transform your beard into a masterpiece. Our beard specialists use advanced techniques to shape, trim, and style your facial hair perfectly.",
      highlights: ["Hot Towel", "Precision Trim", "Edge Work", "Oil Treatment"]
    },
    { 
      id: 5, 
      title: "Royal Straight Razor Shave", 
      price: "$30", 
      icon: "🪒", 
      category: "shaves", 
      duration: "45 min", 
      expertise: "Master Level",
      description: "Traditional hot towel shave experience",
      longDescription: "Indulge in the ultimate grooming experience. Our royal shave includes hot towel treatment, premium pre-shave oil, and a relaxing facial massage.",
      highlights: ["Hot Towels x3", "Pre-Shave Oil", "Straight Razor", "Cold Towel Finish"]
    },
    { 
      id: 6, 
      title: "Women's Precision Cut", 
      price: "$32", 
      icon: "✂️", 
      category: "cuts", 
      duration: "40 min", 
      expertise: "Specialist",
      description: "Professional styling for women",
      longDescription: "Our barbers are trained in women's haircutting techniques, providing precision cuts and styles in a comfortable, professional environment.",
      highlights: ["Consultation", "Precision Cut", "Blow Dry", "Style Tips"]
    },
    { 
      id: 7, 
      title: "The Complete Package", 
      price: "$40", 
      icon: "✨", 
      category: "special", 
      duration: "60 min", 
      expertise: "VIP Service",
      description: "Full grooming experience",
      longDescription: "The ultimate grooming session. Combine a master cut with beard sculpting and hot towel finish for a complete transformation.",
      highlights: ["Haircut", "Beard Trim", "Hot Towel", "Style Finish"]
    },
    { 
      id: 8, 
      title: "Little Gentleman's Cut", 
      price: "$18", 
      icon: "🧒", 
      category: "kids", 
      duration: "20 min", 
      expertise: "Kid-Friendly",
      description: "Friendly cuts for children",
      longDescription: "We make haircuts fun for kids! Our patient barbers ensure a positive experience while delivering a great cut your child will love.",
      highlights: ["Fun Experience", "Patient Care", "Quick Service", "Treat Included"]
    },
    { 
      id: 9, 
      title: "Executive Line-Up", 
      price: "$15", 
      icon: "📏", 
      category: "cuts", 
      duration: "15 min", 
      expertise: "Quick Service",
      description: "Quick edge up and detailing",
      longDescription: "Perfect for maintaining your look between full cuts. We'll clean up your edges, neckline, and sideburns for a fresh appearance.",
      highlights: ["Edge Work", "Neck Clean-up", "Sideburn Trim", "Quick Service"]
    },
  ];

  const packages = [
    { 
      name: "The Heritage", 
      price: "$45", 
      value: "$52",
      features: ["Master's Cut", "Hot Towel Treatment", "Style Consultation", "Neck & Edge Work", "Premium Product Sample"],
      description: "Our most traditional package",
      icon: "🕰️",
      color: "from-amber-900/30 to-gold/30",
      delay: 0
    },
    { 
      name: "The Executive", 
      price: "$55", 
      value: "$68",
      features: ["Master's Cut", "Beard Sculpting", "Hot Towel Experience", "Facial Massage", "Premium Styling", "Complimentary Drink"],
      popular: true,
      description: "The complete gentleman's experience",
      icon: "💼",
      color: "from-gold/40 to-amber-600/40",
      delay: 0.1
    },
    { 
      name: "The Royal Treatment", 
      price: "$75", 
      value: "$95",
      features: ["Master's Cut", "Artisan Beard Work", "Royal Shave", "Deep Tissue Massage", "Premium Products", "Champagne Service"],
      description: "Ultimate luxury grooming",
      icon: "👑",
      color: "from-purple-900/30 to-gold/30",
      delay: 0.2
    },
  ];

  const featuredService = services[4]; // Straight razor shave

  return (
    <PageTransition>
      <div ref={containerRef} className="bg-black min-h-screen overflow-x-hidden">
        {/* Cinematic Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          {/* Background with Parallax */}
          <motion.div 
            style={{ scale: heroScale }}
            className="absolute inset-0"
          >
            <img 
              src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" 
              alt="Services" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black" />
          </motion.div>

          {/* 3D Floating Elements */}
          <div className="absolute inset-0 perspective-1000">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-gold rounded-full"
                initial={{ 
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * window.innerHeight,
                  z: Math.random() * 1000,
                }}
                animate={{
                  y: [null, -100, 0],
                  x: [null, (Math.random() - 0.5) * 100, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 5 + Math.random() * 5,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          {/* Hero Content */}
          <motion.div 
            style={{ y: heroY, opacity: heroOpacity }}
            className="relative z-10 text-center max-w-6xl mx-auto px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <span className="text-gold text-2xl tracking-[0.5em]">EST. 2018</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-7xl md:text-9xl font-bold serif mb-8"
            >
              <span className="text-white">The Art</span>
              <br />
              <span className="text-gold">of Grooming</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12"
            >
              Where tradition meets precision. Experience grooming at its finest.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsExploring(true)}
                className="group relative px-10 py-5 bg-gold text-black font-bold text-xl rounded-full overflow-hidden shadow-2xl"
              >
                <span className="relative z-10">Begin Journey</span>
                <motion.div
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 bg-amber-400"
                />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 border-2 border-gold text-gold font-bold text-xl rounded-full hover:bg-gold/10 transition-colors"
              >
                Watch Film
              </motion.button>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex flex-col items-center gap-2"
              >
                <span className="text-gold text-sm">Discover</span>
                <div className="w-6 h-10 border-2 border-gold/30 rounded-full flex justify-center">
                  <motion.div
                    animate={{ y: [0, 15, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-1 h-2 bg-gold rounded-full mt-2"
                  />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* Featured Service Spotlight */}
        <section className="relative py-32 px-6 bg-gradient-to-b from-black to-zinc-900">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <span className="text-gold text-sm tracking-[0.3em]">SIGNATURE EXPERIENCE</span>
              <h2 className="text-5xl md:text-6xl font-serif gold mt-4">The Royal Shave</h2>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="relative rounded-3xl overflow-hidden border-4 border-gold/30">
                  <img 
                    src="https://images.unsplash.com/photo-1559599238-3087936371fc?q=80&w=1974&auto=format&fit=crop" 
                    alt="Straight razor shave"
                    className="w-full h-[600px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                </div>

                {/* Floating Badges */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.3 }}
                  className="absolute -bottom-6 -left-6 bg-black/90 border-2 border-gold/30 rounded-2xl p-6 backdrop-blur-xl"
                >
                  <p className="text-gold text-4xl font-serif">45min</p>
                  <p className="text-white">of pure relaxation</p>
                </motion.div>

                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.5 }}
                  className="absolute -top-6 -right-6 bg-gold text-black rounded-2xl p-6"
                >
                  <p className="text-2xl font-bold">$30</p>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <h3 className="text-3xl font-serif gold">The Ultimate Shaving Experience</h3>
                  <p className="text-xl text-gray-300 leading-relaxed">
                    Our signature straight razor shave is more than just a shave – it's a journey back to the golden age of barbering, combined with modern luxury.
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    "Hot towel treatment to open pores",
                    "Premium pre-shave oil application",
                    "Expert straight razor technique",
                    "Cold towel finish with aftershave",
                    "Relaxing facial massage"
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <span className="text-gold text-2xl">✦</span>
                      <span className="text-gray-300">{item}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gold text-black font-bold rounded-xl hover:shadow-2xl hover:shadow-gold/30 transition-all"
                >
                  Experience It Yourself
                </motion.button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Grid - Interactive Masonry */}
        <section className="py-32 px-6 bg-black">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <span className="text-gold text-sm tracking-[0.3em]">THE COLLECTION</span>
              <h2 className="text-5xl md:text-6xl font-serif gold mt-4">Our Services</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
              {services.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedService(service)}
                  className="group relative bg-gradient-to-br from-zinc-900 to-black border border-gold/20 rounded-3xl p-8 cursor-pointer overflow-hidden"
                >
                  {/* Hover Background */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent"
                  />

                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="text-6xl mb-6"
                  >
                    {service.icon}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl font-serif gold mb-2">{service.title}</h3>
                  
                  {/* Description */}
                  <p className="text-gray-400 mb-4">{service.description}</p>

                  {/* Footer */}
                  <div className="flex justify-between items-center">
                    <span className="text-3xl font-bold text-white">{service.price}</span>
                    <span className="text-sm text-gold">{service.duration}</span>
                  </div>

                  {/* Expertise Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="text-xs bg-gold/20 text-gold px-3 py-1 rounded-full">
                      {service.expertise}
                    </span>
                  </div>

                  {/* Hover Indicator */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gold"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Luxury Packages */}
        <section className="relative py-32 px-6 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/10 via-transparent to-transparent" />
          </div>

          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <span className="text-gold text-sm tracking-[0.3em]">CURATED EXPERIENCES</span>
              <h2 className="text-5xl md:text-6xl font-serif gold mt-4">Signature Packages</h2>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8">
              {packages.map((pkg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: pkg.delay }}
                  whileHover={{ y: -20 }}
                  className="relative group"
                >
                  {/* 3D Card Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-gold/20 to-transparent rounded-3xl transform translate-x-2 translate-y-2 group-hover:translate-x-4 group-hover:translate-y-4 transition-transform" />
                  
                  <div className={`relative bg-gradient-to-br ${pkg.color} backdrop-blur-xl border-2 rounded-3xl p-8 h-full ${
                    pkg.popular ? 'border-gold scale-105 shadow-2xl shadow-gold/20' : 'border-gold/20'
                  }`}>
                    {pkg.popular && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-5 left-1/2 transform -translate-x-1/2"
                      >
                        <span className="bg-gold text-black px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                          <span className="animate-pulse">✦</span>
                          MOST POPULAR
                          <span className="animate-pulse">✦</span>
                        </span>
                      </motion.div>
                    )}

                    {/* Package Icon */}
                    <motion.div
                      whileHover={{ rotateY: 180 }}
                      className="w-20 h-20 bg-gold/10 rounded-2xl border border-gold/30 flex items-center justify-center text-4xl mb-6"
                    >
                      {pkg.icon}
                    </motion.div>

                    {/* Content */}
                    <h3 className="text-3xl font-serif gold mb-2">{pkg.name}</h3>
                    <p className="text-gray-400 mb-4">{pkg.description}</p>

                    <div className="mb-6">
                      <span className="text-5xl font-bold text-white">{pkg.price}</span>
                      <span className="text-gray-500 line-through ml-3">{pkg.value}</span>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {pkg.features.map((feature, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center gap-3 text-gray-300"
                        >
                          <span className="text-gold">✓</span>
                          {feature}
                        </motion.li>
                      ))}
                    </ul>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                        pkg.popular
                          ? 'bg-gold text-black hover:shadow-xl hover:shadow-gold/30'
                          : 'border-2 border-gold text-gold hover:bg-gold hover:text-black'
                      }`}
                    >
                      Select Package
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Modal */}
        <AnimatePresence>
          {selectedService && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 50 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full bg-gradient-to-br from-zinc-900 to-black border-2 border-gold/30 rounded-3xl p-8 md:p-12 overflow-hidden"
              >
                {/* Close Button */}
                <motion.button
                  whileHover={{ rotate: 90, scale: 1.1 }}
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 text-4xl text-white hover:text-gold"
                >
                  ×
                </motion.button>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Left Column */}
                  <div>
                    <div className="text-7xl mb-6">{selectedService.icon}</div>
                    <h2 className="text-4xl font-serif gold mb-4">{selectedService.title}</h2>
                    <p className="text-xl text-gray-300 mb-6">{selectedService.longDescription}</p>
                    
                    <div className="flex gap-4 mb-8">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-white">{selectedService.price}</div>
                        <div className="text-sm text-gray-400">Price</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-white">{selectedService.duration}</div>
                        <div className="text-sm text-gray-400">Duration</div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div>
                    <h3 className="text-2xl font-serif gold mb-4">What's Included</h3>
                    <ul className="space-y-3 mb-8">
                      {selectedService.highlights.map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center gap-3 text-gray-300"
                        >
                          <span className="text-gold text-xl">✦</span>
                          {item}
                        </motion.li>
                      ))}
                    </ul>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-4 bg-gold text-black font-bold rounded-xl"
                    >
                      Book This Service
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Final CTA */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop" 
              alt="Barbershop"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black" />
          </div>

          <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-gold text-7xl mb-8 block">✧</span>
              <h2 className="text-6xl md:text-8xl font-serif gold mb-6">Ready to Experience?</h2>
              <p className="text-2xl text-gray-300 mb-12">Walk-ins welcome or book your appointment today</p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link
                  to="/contact"
                  className="px-12 py-6 bg-gold text-black font-bold text-2xl rounded-full hover:shadow-2xl hover:shadow-gold/30 transition-all"
                >
                  Visit Us Today
                </Link>
                <a
                  href="tel:+17036797307"
                  className="px-12 py-6 border-4 border-gold text-gold font-bold text-2xl rounded-full hover:bg-gold/10 transition-all"
                >
                  Call Now
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default ServicesPage;
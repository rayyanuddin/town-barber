import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const AboutPage = () => {
  const [hoveredMember, setHoveredMember] = useState(null);
  const { scrollY } = useScroll();
  
  // Parallax effects
  const y1 = useTransform(scrollY, [0, 300], [0, 100]);
  const y2 = useTransform(scrollY, [0, 300], [0, -50]);
  const opacity = useTransform(scrollY, [0, 200], [1, 0.8]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const team = [
    { 
      name: "Michael Rossi", 
      role: "Master Barber", 
      experience: "15 years", 
      image: "https://plus.unsplash.com/premium_photo-1661764870112-2a8b5ad1b446?w=600&auto=format&fit=crop", // Professional barber
      specialty: "Classic Cuts & Straight Razor",
      bio: "Michael founded Town Barbershop with a vision to bring back the golden age of barbering.",
      social: { instagram: "#", twitter: "#" }
    },
    { 
      name: "James Wilson", 
      role: "Senior Barber", 
      experience: "10 years", 
      image: "https://images.unsplash.com/photo-1618078080526-9feda5f4b3c1?w=600&auto=format&fit=crop", // Barber with scissors
      specialty: "Modern Fades & Beard Sculpting",
      bio: "James combines traditional techniques with contemporary styles for the perfect look.",
      social: { instagram: "#", twitter: "#" }
    },
    { 
      name: "David Chen", 
      role: "Barber", 
      experience: "7 years", 
      image: "https://images.unsplash.com/photo-1622286342621-4bd786cfa5a4?w=600&auto=format&fit=crop", // Barber tools
      specialty: "Precision Cuts & Hot Towel",
      bio: "David's attention to detail and artistic approach makes every cut a masterpiece.",
      social: { instagram: "#", twitter: "#" }
    },
  ];

  const milestones = [
    { year: "2018", event: "Town Barbershop Founded", icon: "✂️" },
    { year: "2020", event: "Expanded to 3 Barbers", icon: "👥" },
    { year: "2022", event: "Renovated & Modernized", icon: "🏆" },
    { year: "2024", event: "5,000+ Happy Clients", icon: "⭐" },
  ];

  const values = [
    { title: "Tradition", description: "Honoring the classic art of barbering", icon: "🕰️" },
    { title: "Quality", description: "Premium products and expert techniques", icon: "✨" },
    { title: "Community", description: "Your neighborhood barbershop", icon: "🤝" },
    { title: "Comfort", description: "Relax and enjoy the experience", icon: "🪑" },
  ];

  return (
    <PageTransition>
      <div className="bg-black overflow-hidden">
        {/* Hero Section with Parallax */}
        <section className="relative h-[80vh] flex items-center justify-center text-center px-4 overflow-hidden">
          {/* Background Image with Parallax */}
          <motion.div 
            style={{ y: y1 }}
            className="absolute inset-0 z-0"
          >
            <img 
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1600&auto=format&fit=crop" 
              alt="Shop Interior" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black" />
          </motion.div>

          {/* Animated Shapes */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{
                x: [0, 100, 0],
                y: [0, -100, 0],
                rotate: [0, 180, 360],
              }}
              transition={{ duration: 20, repeat: Infinity }}
              className="absolute top-20 left-20 w-64 h-64 border-2 border-gold/20 rounded-full"
            />
            <motion.div
              animate={{
                x: [0, -100, 0],
                y: [0, 100, 0],
                rotate: [360, 180, 0],
              }}
              transition={{ duration: 25, repeat: Infinity }}
              className="absolute bottom-20 right-20 w-96 h-96 border-2 border-gold/20 rounded-full"
            />
          </div>

          {/* Hero Content */}
          <motion.div 
            style={{ y: y2, opacity }}
            className="relative z-10 max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-3 px-6 py-2 bg-black/50 backdrop-blur-xl border border-gold/30 rounded-full">
                <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
                <span className="text-gold tracking-wider">EST. 2018</span>
                <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-8xl font-bold serif mb-6"
            >
              <span className="text-white">Our</span>
              <br />
              <span className="text-gold">Story</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto"
            >
              Preserving the art of traditional barbering while embracing modern style
            </motion.p>

            {/* Scroll Indicator */}
            
             
                <div className="w-6 h-10 border-2 border-gold/30 rounded-full flex justify-center">
                 
                </div>
             
            </motion.div>
         
        </section>

        {/* History Section */}
        <section id="history" className="py-32 px-6 bg-gradient-to-b from-black to-zinc-900">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column - Text */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: 80 }}
                  transition={{ duration: 0.8 }}
                  className="h-1 bg-gold mb-8"
                />
                
                <h2 className="text-5xl md:text-6xl font-serif gold mb-8">
                  Our Heritage
                </h2>
                
                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                  Founded in <span className="text-gold font-semibold">2018</span>, Town Barbershop was born from a simple idea: 
                  create a space where the timeless art of traditional barbering meets modern sophistication.
                </p>
                
                <p className="text-lg text-gray-400 leading-relaxed mb-8">
                  Located in the heart of Herndon, Virginia, we've quickly become a community staple where 
                  quality meets comfort. Our shop combines the classic atmosphere of an old-school barbershop 
                  with contemporary design elements, creating an environment where every client feels at home.
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6">
                  {[
                    { number: "5+", label: "Years", icon: "⏳" },
                    { number: "15K+", label: "Cuts", icon: "✂️" },
                    { number: "100%", label: "Satisfaction", icon: "⭐" },
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.1, backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
                      className="text-center p-4 rounded-xl border border-gold/20"
                    >
                      <div className="text-3xl mb-2">{stat.icon}</div>
                      <div className="text-3xl font-bold text-gold">{stat.number}</div>
                      <div className="text-sm text-gray-400">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Right Column - Image Grid */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative overflow-hidden rounded-2xl border-2 border-gold/30 h-64"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&auto=format&fit=crop" 
                      alt="Barber working"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative overflow-hidden rounded-2xl border-2 border-gold/30 h-64 mt-8"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&auto=format&fit=crop" 
                      alt="Barber cutting hair"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
                
                {/* Floating Badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.5 }}
                  className="absolute -bottom-6 -left-6 bg-black/90 backdrop-blur-xl border-2 border-gold/30 rounded-2xl p-6"
                >
                  <p className="text-gold text-4xl font-serif">15K+</p>
                  <p className="text-white text-sm">Happy Clients</p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Milestones Timeline */}
        <section className="py-32 px-6 bg-black">
          <div className="max-w-7xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-serif gold text-center mb-16"
            >
              Our Journey
            </motion.h2>

            <div className="grid md:grid-cols-4 gap-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="relative text-center group"
                >
                  {/* Timeline Line */}
                  {index < milestones.length - 1 && (
                    <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-gold/50 to-transparent" />
                  )}
                  
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-24 h-24 mx-auto bg-zinc-900 rounded-2xl border-2 border-gold/30 flex items-center justify-center text-4xl mb-6 group-hover:border-gold group-hover:bg-gold/10"
                  >
                    {milestone.icon}
                  </motion.div>
                  
                  <div className="text-3xl font-bold text-gold mb-2">{milestone.year}</div>
                  <p className="text-white font-semibold mb-2">{milestone.event}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-32 px-6 bg-gradient-to-b from-zinc-900 to-black">
          <div className="max-w-7xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-serif gold text-center mb-16"
            >
              What We Stand For
            </motion.h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.05 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative bg-black/50 backdrop-blur-sm border border-gold/20 rounded-2xl p-8 text-center">
                    <motion.div
                      whileHover={{ rotateY: 180 }}
                      transition={{ duration: 0.6 }}
                      className="text-6xl mb-4"
                    >
                      {value.icon}
                    </motion.div>
                    <h3 className="text-2xl font-serif gold mb-3">{value.title}</h3>
                    <p className="text-gray-400">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-32 px-6 bg-black">
          <div className="max-w-7xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-serif gold text-center mb-4"
            >
              Meet Our Team
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-center text-gray-400 text-xl mb-16"
            >
              Expert barbers dedicated to your style
            </motion.p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  onHoverStart={() => setHoveredMember(index)}
                  onHoverEnd={() => setHoveredMember(null)}
                  className="relative group"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-gold to-amber-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur" />
                  
                  <div className="relative bg-zinc-900 rounded-2xl overflow-hidden">
                    {/* Image Container */}
                    <div className="relative h-80 overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Overlay with social links */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex items-end justify-center p-6"
                      >
                        <div className="flex gap-4">
                          <motion.a
                            whileHover={{ scale: 1.2, y: -5 }}
                            href={member.social.instagram}
                            className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-black hover:bg-amber-400 transition"
                          >
                            📷
                          </motion.a>
                          <motion.a
                            whileHover={{ scale: 1.2, y: -5 }}
                            href={member.social.twitter}
                            className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-black hover:bg-amber-400 transition"
                          >
                            🐦
                          </motion.a>
                        </div>
                      </motion.div>
                    </div>

                    {/* Info */}
                    <div className="p-6">
                      <h3 className="text-2xl font-serif gold mb-1">{member.name}</h3>
                      <p className="text-gold/80 text-sm mb-2">{member.role}</p>
                      <p className="text-gold/60 text-xs mb-3">{member.experience} • {member.specialty}</p>
                      <p className="text-gray-400 text-sm">{member.bio}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-32 px-6 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&auto=format&fit=crop" 
              alt="Barber at work"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black" />
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="text-7xl mb-8"
              >
                ✦
              </motion.div>

              <h2 className="text-5xl md:text-7xl font-serif gold mb-6">
                Experience the Difference
              </h2>

              <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                Join us for a premium barbering experience. Walk-ins welcome or book your appointment today.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/services"
                    className="group relative inline-block px-10 py-5 bg-gold text-black font-bold text-lg rounded-xl overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      View Our Services
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </span>
                    <motion.div
                      initial={{ x: '-100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-amber-400"
                    />
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/contact"
                    className="inline-block px-10 py-5 border-2 border-gold text-gold font-bold text-lg rounded-xl hover:bg-gold/10 transition-colors duration-300"
                  >
                    Visit Our Shop
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default AboutPage;
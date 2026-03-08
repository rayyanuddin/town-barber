import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About = () => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.6]);

  const stats = [
    { number: "5+", label: "Years Experience", icon: "⏳" },
    { number: "15K+", label: "Happy Clients", icon: "👤" },
    { number: "100%", label: "Satisfaction", icon: "⭐" },
    { number: "24/7", label: "Walk-ins", icon: "🚪" },
  ];

  const features = [
    "Traditional Techniques", "Modern Styles", "Premium Products", "Expert Barbers"
  ];

  return (
    <section id="about" className="relative py-32 px-6 bg-gradient-to-b from-black via-zinc-900 to-black overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gold gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gold/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.15, 0.1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gold/10 rounded-full blur-3xl"
        />

        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold/30 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, -30, 0],
              opacity: [0, 0.5, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header with Animation */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-24 h-1 bg-gold mx-auto mb-6"
          />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold serif gold mb-4"
          >
            About Town Barbershop
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Where tradition meets modern craftsmanship
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Column with Parallax */}
          <motion.div
            style={{ scale, opacity }}
            className="relative group"
          >
            {/* Decorative frame */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="absolute -inset-4 bg-gradient-to-r from-gold/30 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"
            />
            
            <div className="relative overflow-hidden rounded-2xl border-2 border-gold/30 shadow-2xl">
              <motion.img
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.8 }}
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop"
                alt="Shop interior"
                className="w-full h-[600px] object-cover"
              />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              {/* Floating badge */}
              <motion.div
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="absolute bottom-8 left-8 bg-black/90 backdrop-blur-sm border border-gold/30 rounded-lg p-4"
              >
                <p className="text-gold text-sm">EST. 2018</p>
                <p className="text-white font-bold">15+ Years Combined</p>
              </motion.div>
            </div>

            {/* Floating elements */}
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className={`absolute ${
                  i === 0 ? 'top-20 -right-12' :
                  i === 1 ? 'top-40 -left-12' :
                  i === 2 ? 'bottom-40 -right-12' :
                  'bottom-20 -left-12'
                } bg-black/90 backdrop-blur-sm border border-gold/30 rounded-lg px-4 py-2 hidden lg:block`}
              >
                <span className="text-gold text-sm">{feature}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Quote */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="relative"
            >
              <span className="text-6xl text-gold/20 absolute -top-8 -left-4">"</span>
              <p className="text-2xl text-gray-300 italic relative z-10 pl-8">
                Where every haircut is a work of art and every client is family.
              </p>
            </motion.div>

            {/* Location Card */}
            <motion.div
              whileHover={{ scale: 1.02, x: 10 }}
              className="bg-zinc-900/50 border border-gold/20 rounded-xl p-6 backdrop-blur-sm"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-2xl">
                  📍
                </div>
                <div>
                  <h3 className="text-gold text-lg font-serif mb-2">Visit Our Shop</h3>
                  <p className="text-white text-xl font-semibold">
                    704 Elden St Unit A
                  </p>
                  <p className="text-gray-400">
                    Herndon, VA 20170
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="space-y-4 text-gray-300 leading-relaxed"
            >
              <p className="text-lg">
                <span className="text-gold text-3xl serif mr-2">T</span>own Barbershop preserves the 
                traditions of classical barbering while embracing modern grooming trends.
              </p>
              <p className="text-lg">
                Our master barbers bring decades of combined experience, ensuring every 
                client leaves looking and feeling their absolute best.
              </p>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
                  className="bg-zinc-900/50 border border-gold/20 rounded-lg p-4 text-center backdrop-blur-sm cursor-pointer"
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-2xl font-bold text-gold">{stat.number}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Walk-in Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="relative overflow-hidden rounded-xl bg-gradient-to-r from-gold/20 to-transparent border border-gold/30 p-6"
            >
              <motion.div
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              />
              <p className="text-2xl font-bold text-gold text-center relative z-10">
                ✦ NO APPOINTMENTS NEEDED — WALK-INS WELCOME ✦
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
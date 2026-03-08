import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Logo from './Logo';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  const socialLinks = [
    { icon: "📘", name: "Facebook", url: "#", color: "hover:bg-blue-600" },
    { icon: "📷", name: "Instagram", url: "#", color: "hover:bg-pink-600" },
    { icon: "🐦", name: "Twitter", url: "#", color: "hover:bg-blue-400" },
    { icon: "📌", name: "Pinterest", url: "#", color: "hover:bg-red-600" },
  ];

  const quickLinks = [
    { name: "About", path: "/about", icon: "✦" },
    { name: "Services", path: "/services", icon: "✧" },
    { name: "Reviews", path: "/reviews", icon: "⭐" },
    { name: "Gallery", path: "/gallery", icon: "🖼️" },
    { name: "Contact", path: "/contact", icon: "✉️" },
  ];

  const businessHours = [
    { days: "Thursday - Monday", hours: "9am - 7pm" },
    { days: "Saturday", hours: "9am - 6pm" },
    { days: "Sunday", hours: "9am - 5pm" },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-black to-zinc-900 border-t border-gold/30 pt-16 pb-6 px-4 md:px-6 overflow-hidden">
      {/* Animated Background Elements - Reduced intensity */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Gold Particles - Fewer and smaller */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 bg-gold/10 rounded-full"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
            }}
            animate={{
              y: [null, -20, 0],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Gold Gradient Orbs - More subtle */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="absolute -top-20 -right-20 w-48 h-48 bg-gold/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
          className="absolute -bottom-20 -left-20 w-64 h-64 bg-gold/5 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Footer Grid with Animation */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 mb-12"
        >
          {/* Brand Column - Logo only made smaller */}
          <motion.div variants={itemVariants} className="space-y-3">
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="scale-75 origin-left -ml-2" /* Logo 25% smaller */
            >
              <Logo variant="footer" showText={true} />
            </motion.div>
            
            <motion.p 
              variants={itemVariants}
              className="text-gray-400 text-sm leading-relaxed max-w-[220px]" /* Text back to normal size */
            >
              Classic cuts, timeless style. Professional barber services in Herndon, Virginia since 2018.
            </motion.p>

            {/* Social Media Icons - Back to original size */}
            <motion.div variants={itemVariants} className="flex gap-3 pt-2">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-10 h-10 bg-zinc-800/50 rounded-full flex items-center justify-center text-base hover:text-white transition-all duration-300 border border-gold/10 ${social.color}`}
                  title={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Quick Links Column - Back to original */}
          <motion.div variants={itemVariants}>
            <motion.h4 
              variants={itemVariants}
              className="text-gold text-lg font-serif mb-4 relative inline-block" /* Back to text-lg */
            >
              Quick Links
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="absolute -bottom-1 left-0 h-0.5 bg-gold/50"
              />
            </motion.h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  variants={itemVariants}
                  custom={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-gold transition-all duration-300 flex items-center gap-2 group text-base" /* Back to text-base */
                  >
                    <span className="text-gold text-sm group-hover:rotate-90 transition-transform duration-300">
                      {link.icon}
                    </span>
                    <span>{link.name}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Column - Back to original */}
          <motion.div variants={itemVariants}>
            <motion.h4 
              variants={itemVariants}
              className="text-gold text-lg font-serif mb-4 relative inline-block" /* Back to text-lg */
            >
              Contact
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="absolute -bottom-1 left-0 h-0.5 bg-gold/50"
              />
            </motion.h4>
            <ul className="space-y-3">
              <motion.li 
                variants={itemVariants}
                whileHover={{ x: 3 }}
                className="flex items-start gap-2 group"
              >
                <motion.span 
                  whileHover={{ rotate: 10 }}
                  className="text-gold text-lg shrink-0" /* Back to text-lg */
                >
                  📍
                </motion.span>
                <a 
                  href="https://maps.google.com/?q=704+Elden+St+Herndon+VA" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-gray-400 hover:text-gold transition text-sm leading-relaxed" /* Back to text-sm */
                >
                  704 Elden St Unit A,<br />Herndon, VA 20170
                </a>
              </motion.li>
              <motion.li 
                variants={itemVariants}
                whileHover={{ x: 3 }}
                className="flex items-center gap-2 group"
              >
                <motion.span 
                  whileHover={{ rotate: 10 }}
                  className="text-gold text-lg shrink-0" /* Back to text-lg */
                >
                  📞
                </motion.span>
                <a 
                  href="tel:+17036797307" 
                  className="text-gray-400 hover:text-gold transition text-sm" /* Back to text-sm */
                >
                  (703) 679-7307
                </a>
              </motion.li>
              <motion.li 
                variants={itemVariants}
                whileHover={{ x: 3 }}
                className="flex items-center gap-2 group"
              >
                <motion.span 
                  whileHover={{ rotate: 10 }}
                  className="text-gold text-lg shrink-0" /* Back to text-lg */
                >
                  ✉️
                </motion.span>
                <a 
                  href="mailto:info@townbarbershop.com" 
                  className="text-gray-400 hover:text-gold transition text-sm" /* Back to text-sm */
                >
                  info@townbarbershop.com
                </a>
              </motion.li>
            </ul>

            {/* Call Now Button - Back to original size */}
            <motion.a
              href="tel:+17036797307"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block mt-4 bg-gradient-to-r from-gold to-amber-500 text-black px-5 py-2.5 rounded-lg text-base font-semibold hover:shadow-lg hover:shadow-gold/20 transition-all duration-300 w-full text-center" /* Back to original size */
            >
              📞 Call Now
            </motion.a>
          </motion.div>

          {/* Hours Column - Back to original */}
          <motion.div variants={itemVariants}>
            <motion.h4 
              variants={itemVariants}
              className="text-gold text-lg font-serif mb-4 relative inline-block" /* Back to text-lg */
            >
              Hours
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="absolute -bottom-1 left-0 h-0.5 bg-gold/50"
              />
            </motion.h4>
            <ul className="space-y-2">
              {businessHours.map((item, index) => (
                <motion.li
                  key={index}
                  variants={itemVariants}
                  className="flex justify-between items-center group"
                  whileHover={{ x: 3 }}
                >
                  <span className="text-gray-400 group-hover:text-white transition text-sm">{item.days}</span> {/* Back to text-sm */}
                  <motion.span 
                    className="text-gold font-medium text-sm" /* Back to text-sm */
                    whileHover={{ scale: 1.05 }}
                  >
                    {item.hours}
                  </motion.span>
                </motion.li>
              ))}
              <motion.li 
                variants={itemVariants}
                className="mt-3 pt-3 border-t border-zinc-800"
              >
                <motion.div 
                  className="flex justify-between items-center"
                  whileHover={{ scale: 1.02 }}
                >
                  <span className="text-gray-500 text-sm">Closed</span> {/* Back to text-sm */}
                  <motion.span 
                    className="text-red-400/90 font-medium bg-red-400/10 px-3 py-1 rounded-full text-xs" /* Back to text-xs */
                    animate={{
                      opacity: [1, 0.8, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  >
                    Wed & Tue
                  </motion.span>
                </motion.div>
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Bar - Back to original */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-zinc-800 pt-6 mt-6"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <motion.p 
              className="text-sm text-gray-600 order-2 md:order-1" /* Back to text-sm */
              whileHover={{ color: "#d4af37" }}
            >
              © {currentYear} Town Barbershop. All rights reserved.
            </motion.p>

            {/* Legal Links */}
            <div className="flex gap-4 order-1 md:order-2">
              {["Privacy", "Terms", "Cookies"].map((item) => (
                <motion.a
                  key={item}
                  href="#"
                  whileHover={{ y: -1, color: "#d4af37" }}
                  className="text-sm text-gray-600 hover:text-gold transition" /* Back to text-sm */
                >
                  {item}
                </motion.a>
              ))}
            </div>

            {/* Back to Top Button */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative flex items-center gap-1 text-gold/70 hover:text-gold transition text-sm order-3" /* Back to text-sm */
            >
              <span>Back to Top</span>
              <motion.span
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-base" /* Back to text-base */
              >
                ↑
              </motion.span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
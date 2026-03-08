import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion';
import Logo from './Logo';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [hidden, setHidden] = useState(false);
  const location = useLocation();
  const { scrollY } = useScroll();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track scroll direction to hide/show navbar
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 100) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // Animation variants
  const navVariants = {
    visible: { 
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
        duration: 0.8
      }
    },
    hidden: { 
      y: -100,
      opacity: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
        duration: 0.5
      }
    }
  };

  const linkVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.05,
      transition: { type: "spring", stiffness: 400, damping: 10 }
    },
    tap: { scale: 0.95 }
  };

  const mobileMenuVariants = {
    hidden: { x: "100%" },
    visible: { 
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    },
    exit: { 
      x: "100%",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    }
  };

  const mobileLinkVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: (i) => ({
      x: 0,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        type: "spring",
        stiffness: 100
      }
    })
  };

  return (
    <>
      {/* Animated Background Particles */}
      <div className="fixed top-0 left-0 w-full h-20 pointer-events-none z-40 overflow-hidden">
        {scrolled && [...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold/30 rounded-full"
            initial={{ x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), y: -10 }}
            animate={{ 
              y: [null, 100],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      <motion.nav
        variants={navVariants}
        animate={hidden ? "hidden" : "visible"}
        className={`fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-4 flex justify-between items-center transition-all duration-500 ${
          scrolled 
            ? 'bg-black/95 backdrop-blur-lg border-b border-gold/30 shadow-2xl' 
            : 'bg-transparent'
        }`}
      >
        {/* Logo with hover effect */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="cursor-pointer"
        >
          <Logo variant="navbar" />
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.name}
              variants={linkVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              onHoverStart={() => setHoveredLink(index)}
              onHoverEnd={() => setHoveredLink(null)}
              className="relative"
            >
              <Link
                to={link.path}
                className={`px-4 py-2 text-sm uppercase tracking-wider font-medium transition-colors duration-300 relative z-10 ${
                  location.pathname === link.path 
                    ? 'text-gold' 
                    : 'text-white hover:text-gold'
                }`}
              >
                {link.name}
              </Link>
              
              {/* Animated background on hover */}
              <AnimatePresence>
                {hoveredLink === index && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute inset-0 bg-gold/10 rounded-lg -z-0"
                    layoutId="hoverBackground"
                  />
                )}
              </AnimatePresence>

              {/* Active indicator */}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute -bottom-1 left-4 right-4 h-0.5 bg-gold"
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.div>
          ))}

          {/* Call Now Button */}
          <motion.a
            href="tel:+17036797307"
            whileHover={{ scale: 1.05, backgroundColor: '#c9a52c' }}
            whileTap={{ scale: 0.95 }}
            className="ml-4 bg-gold text-black px-6 py-2.5 rounded-lg font-semibold text-sm uppercase tracking-wider hover:shadow-lg hover:shadow-gold/20 transition-all duration-300 flex items-center gap-2 group"
          >
            <motion.span
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 0.5, delay: 2 }}
              className="text-lg"
            >
              📞
            </motion.span>
            <span className="hidden lg:inline">Call Now</span>
            <span className="lg:hidden">(703) 679-7307</span>
          </motion.a>
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="md:hidden text-white text-3xl hover:text-gold transition relative w-10 h-10 flex items-center justify-center"
          onClick={() => setMenuOpen(true)}
        >
          <motion.div
            animate={menuOpen ? "open" : "closed"}
            className="relative w-6 h-5"
          >
            <motion.span
              className="absolute w-6 h-0.5 bg-white"
              style={{ top: 0 }}
              variants={{
                closed: { rotate: 0, y: 0 },
                open: { rotate: 45, y: 8 }
              }}
            />
            <motion.span
              className="absolute w-6 h-0.5 bg-white"
              style={{ top: 8 }}
              variants={{
                closed: { opacity: 1 },
                open: { opacity: 0 }
              }}
            />
            <motion.span
              className="absolute w-6 h-0.5 bg-white"
              style={{ top: 16 }}
              variants={{
                closed: { rotate: 0, y: 0 },
                open: { rotate: -45, y: -8 }
              }}
            />
          </motion.div>
        </motion.button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence mode="wait">
        {menuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 w-full sm:w-96 h-full bg-gradient-to-b from-zinc-900 to-black z-50 shadow-2xl border-l border-gold/30 overflow-y-auto"
          >
            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-20 -right-20 w-40 h-40 bg-gold/5 rounded-full blur-3xl"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-20 -left-20 w-40 h-40 bg-gold/5 rounded-full blur-3xl"
              />
            </div>

            {/* Header */}
            <div className="relative z-10 p-8 border-b border-gold/20">
              <div className="flex justify-between items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Logo variant="navbar" showText={true} />
                </motion.div>
                <motion.button
                  whileHover={{ rotate: 90, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMenuOpen(false)}
                  className="text-3xl text-white hover:text-gold transition w-10 h-10 flex items-center justify-center"
                >
                  ×
                </motion.button>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="relative z-10 p-8 space-y-2">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  custom={index}
                  variants={mobileLinkVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                >
                  <Link
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className={`block text-3xl serif py-3 px-4 rounded-lg transition-all duration-300 ${
                      location.pathname === link.path
                        ? 'text-gold bg-gold/10'
                        : 'text-white hover:text-gold hover:bg-white/5'
                    }`}
                  >
                    <motion.span
                      whileHover={{ x: 10 }}
                      className="inline-block"
                    >
                      {link.name}
                    </motion.span>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="relative z-10 p-8 border-t border-gold/20"
            >
              <h4 className="text-gold text-sm uppercase tracking-wider mb-4">Contact</h4>
              <div className="space-y-4">
                <motion.a
                  whileHover={{ x: 10 }}
                  href="tel:+17036797307"
                  className="flex items-center gap-3 text-gray-300 hover:text-gold transition group"
                >
                  <span className="text-gold text-xl group-hover:rotate-12 transition">📞</span>
                  <span>(703) 679-7307</span>
                </motion.a>
                <motion.a
                  whileHover={{ x: 10 }}
                  href="https://maps.google.com/?q=704+Elden+St+Herndon+VA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-gold transition group"
                >
                  <span className="text-gold text-xl group-hover:rotate-12 transition">📍</span>
                  <span>704 Elden St, Herndon</span>
                </motion.a>
                <motion.a
                  whileHover={{ x: 10 }}
                  href="mailto:info@townbarbershop.com"
                  className="flex items-center gap-3 text-gray-300 hover:text-gold transition group"
                >
                  <span className="text-gold text-xl group-hover:rotate-12 transition">✉️</span>
                  <span>info@townbarbershop.com</span>
                </motion.a>
              </div>

              {/* Social Media */}
              <div className="flex gap-4 mt-6">
                {['📘', '📷', '🐦'].map((icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ y: -5, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-xl hover:bg-gold hover:text-black transition-all duration-300"
                  >
                    {icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="relative z-10 px-8 pb-8"
            >
              <div className="bg-black/50 border border-gold/20 rounded-lg p-4">
                <p className="text-xs text-gold mb-2">OPEN TODAY</p>
                <p className="text-sm text-gray-300">9:00 AM - 7:00 PM</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
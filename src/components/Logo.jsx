import React, { useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const Logo = ({ variant = 'default', className = '', showText = true }) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const controls = useAnimation();

  const handleClick = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Size configurations
  const sizes = {
    default: 'w-12 h-12 md:w-14 md:h-14',
    navbar: 'w-10 h-10 md:w-12 md:h-12',
    footer: 'w-14 h-14 md:w-16 md:h-16',
  };

  const textSizes = {
    default: 'text-xl md:text-2xl',
    navbar: 'text-lg md:text-xl',
    footer: 'text-2xl md:text-3xl',
  };

  const iconSizes = {
    default: 'text-xl',
    navbar: 'text-lg',
    footer: 'text-2xl',
  };

  // Animation variants
  const logoVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.05,
      transition: { type: "spring", stiffness: 400, damping: 10 }
    },
    tap: { scale: 0.95 }
  };

  const shieldVariants = {
    initial: { pathLength: 0, opacity: 0 },
    animate: { 
      pathLength: 1, 
      opacity: 1,
      transition: { duration: 1.5, ease: "easeInOut" }
    }
  };

  const barberPoleVariants = {
    initial: { y: -20, opacity: 0 },
    animate: { 
      y: 0, 
      opacity: 1,
      transition: { delay: 0.3, duration: 0.5 }
    }
  };

  const scissorsVariants = {
    initial: { rotate: -10, opacity: 0 },
    animate: { 
      rotate: 0, 
      opacity: 1,
      transition: { delay: 0.6, type: "spring" }
    },
    hover: {
      rotate: [0, 10, -10, 0],
      transition: { duration: 0.5 }
    }
  };

  const starVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: { 
      scale: 1, 
      opacity: 1,
      transition: { delay: 0.9, type: "spring" }
    },
    hover: {
      scale: [1, 1.2, 1],
      rotate: [0, 180, 360],
      transition: { duration: 0.8 }
    }
  };

  const textVariants = {
    initial: { opacity: 0, x: -10 },
    animate: { 
      opacity: 1, 
      x: 0,
      transition: { delay: 1.2, duration: 0.5 }
    },
    hover: {
      color: '#d4af37',
      transition: { duration: 0.2 }
    }
  };

  return (
    <motion.div
      variants={logoVariants}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`flex items-center gap-3 group cursor-pointer relative ${className}`}
      onClick={handleClick}
    >
      {/* Glow Effect on Hover */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isHovered ? { opacity: 0.3, scale: 1.2 } : { opacity: 0, scale: 0.8 }}
        className="absolute inset-0 bg-gold rounded-full blur-xl -z-10"
      />

      {/* Logo Icon */}
      <div className={`relative ${sizes[variant]} flex-shrink-0`}>
        <svg
          viewBox="0 0 60 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-2xl"
        >
          {/* Background Shield with Gradient */}
          <motion.path
            d="M30 2L8 12V28C8 42 30 58 30 58C30 58 52 42 52 28V12L30 2Z"
            fill="url(#shieldGradient)"
            stroke="url(#strokeGradient)"
            strokeWidth="2"
            variants={shieldVariants}
            initial="initial"
            animate="animate"
            custom={1}
          />

          {/* Gradient Definitions */}
          <defs>
            <linearGradient id="shieldGradient" x1="30" y1="2" x2="30" y2="58" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1a1a1a" />
              <stop offset="0.5" stopColor="#2a2a2a" />
              <stop offset="1" stopColor="#1a1a1a" />
            </linearGradient>
            <linearGradient id="strokeGradient" x1="8" y1="12" x2="52" y2="46" gradientUnits="userSpaceOnUse">
              <stop stopColor="#d4af37" />
              <stop offset="0.5" stopColor="#f5e6b3" />
              <stop offset="1" stopColor="#b8960c" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Barber Pole with Animation */}
          <motion.g
            variants={barberPoleVariants}
            initial="initial"
            animate="animate"
            filter="url(#glow)"
          >
            <rect x="24" y="18" width="12" height="24" fill="#d4af37" rx="2" />
            <rect x="26" y="20" width="8" height="20" fill="black" rx="1.5" />
            <motion.rect
              x="28"
              y="22"
              width="4"
              height="16"
              fill="#d4af37"
              rx="1"
              animate={isHovered ? { y: [22, 24, 22] } : {}}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </motion.g>

          {/* Scissors Icon */}
          <motion.g
            variants={scissorsVariants}
            initial="initial"
            animate="animate"
            whileHover="hover"
            style={{ originX: 30, originY: 30 }}
          >
            <path
              d="M20 30L26 34L34 30M20 30L26 26L34 30M20 30C18 32 16 34 16 38C16 42 20 44 24 40L26 38M34 30C36 32 38 34 38 38C38 42 34 44 30 40L26 38"
              stroke="#d4af37"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="26" cy="34" r="1" fill="#d4af37" />
            <circle cx="34" cy="34" r="1" fill="#d4af37" />
          </motion.g>

          {/* Decorative Stars */}
          <motion.g variants={starVariants} initial="initial" animate="animate">
            <motion.circle
              cx="30"
              cy="14"
              r="2.5"
              fill="#d4af37"
              animate={isHovered ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 0.5 }}
            />
            <circle cx="20" cy="20" r="1.5" fill="#d4af37" opacity="0.7" />
            <circle cx="40" cy="20" r="1.5" fill="#d4af37" opacity="0.7" />
          </motion.g>

          {/* Sparkle Effects */}
          <motion.g
            animate={isHovered ? { opacity: [0, 1, 0] } : { opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <circle cx="15" cy="15" r="1" fill="#d4af37" />
            <circle cx="45" cy="15" r="1" fill="#d4af37" />
            <circle cx="15" cy="45" r="1" fill="#d4af37" />
            <circle cx="45" cy="45" r="1" fill="#d4af37" />
          </motion.g>
        </svg>

        {/* Hover Ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isHovered ? { opacity: 1, scale: 1.2 } : { opacity: 0, scale: 0.8 }}
          className="absolute inset-0 border-2 border-gold rounded-full"
          style={{ filter: 'blur(2px)' }}
        />
      </div>

      {/* Text Logo */}
      {showText && (
        <motion.div
          variants={textVariants}
          initial="initial"
          animate="animate"
          whileHover="hover"
          className="flex flex-col"
        >
          <div className="flex items-baseline relative">
            <motion.span
              className={`font-bold serif text-white ${textSizes[variant]}`}
              animate={isHovered ? { y: -2 } : { y: 0 }}
            >
              TOWN
            </motion.span>
            
            <motion.span
              className={`mx-1 text-gold font-bold serif ${textSizes[variant]}`}
              animate={isHovered ? { rotate: 180, scale: 1.2 } : { rotate: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              ✦
            </motion.span>
            
            <motion.span
              className={`font-bold serif text-white ${textSizes[variant]}`}
              animate={isHovered ? { y: -2 } : { y: 0 }}
            >
              COMPANY
            </motion.span>

            {/* Underline Animation */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isHovered ? { scaleX: 1 } : { scaleX: 0 }}
              className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent"
              style={{ originX: 0 }}
            />
          </div>

          <motion.span
            className={`text-[10px] md:text-xs text-gold/80 tracking-[0.3em] uppercase relative`}
            animate={isHovered ? { letterSpacing: '0.4em', color: '#d4af37' } : { letterSpacing: '0.3em', color: '#d4af37/80' }}
          >
            BARBER SHOP
            <motion.span
              className="absolute -top-1 -right-4 text-xs"
              animate={isHovered ? { opacity: [0, 1, 0], x: [0, 5, 10] } : { opacity: 0 }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              ✦
            </motion.span>
          </motion.span>

          {/* Herndon Tag */}
          <motion.span
            className="text-[8px] text-gray-500 tracking-wider"
            animate={isHovered ? { opacity: 1, y: 2 } : { opacity: 0.5, y: 0 }}
          >
            HERNDON, VA
          </motion.span>
        </motion.div>
      )}

      {/* Click Ripple Effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        whileTap={{ scale: 1.5, opacity: 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

// Alternative Minimalist Version
export const LogoMinimal = ({ variant = 'default', className = '' }) => {
  const navigate = useNavigate();

  const sizes = {
    default: 'w-12 h-12',
    navbar: 'w-10 h-10',
    footer: 'w-14 h-14',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05, rotate: 5 }}
      whileTap={{ scale: 0.95 }}
      className={`cursor-pointer ${className}`}
      onClick={() => {
        navigate('/');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
    >
      <svg viewBox="0 0 60 60" fill="none" className={sizes[variant]}>
        <circle cx="30" cy="30" r="28" stroke="#d4af37" strokeWidth="2" fill="black" />
        <path d="M20 25L30 35L40 25" stroke="#d4af37" strokeWidth="3" strokeLinecap="round" />
        <circle cx="30" cy="30" r="3" fill="#d4af37" />
      </svg>
    </motion.div>
  );
};

// Premium Version with Gemstone
export const LogoPremium = ({ variant = 'default', className = '' }) => {
  const navigate = useNavigate();

  const sizes = {
    default: 'w-14 h-14',
    navbar: 'w-12 h-12',
    footer: 'w-16 h-16',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.1, rotate: 360 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`cursor-pointer ${className}`}
      onClick={() => {
        navigate('/');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
    >
      <svg viewBox="0 0 60 60" fill="none" className={sizes[variant]}>
        <defs>
          <linearGradient id="gemGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d4af37" />
            <stop offset="50%" stopColor="#f5e6b3" />
            <stop offset="100%" stopColor="#b8960c" />
          </linearGradient>
        </defs>
        <path
          d="M30 5L50 20V40L30 55L10 40V20L30 5Z"
          fill="url(#gemGradient)"
          stroke="white"
          strokeWidth="1"
        />
        <text x="30" y="35" textAnchor="middle" fill="black" fontSize="20" fontFamily="serif" fontWeight="bold">
          T
        </text>
      </svg>
    </motion.div>
  );
};

export default Logo;
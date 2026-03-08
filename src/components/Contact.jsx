import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const contactMethods = [
    { icon: "📍", title: "Visit Us", info: "704 Elden St Unit A", subinfo: "Herndon, VA 20170", action: "Get Directions", link: "https://maps.google.com/?q=704+Elden+St+Herndon+VA" },
    { icon: "📞", title: "Call Us", info: "(703) 679-7307", subinfo: "Available during hours", action: "Call Now", link: "tel:+17036797307" },
    { icon: "✉️", title: "Email Us", info: "info@townbarbershop.com", subinfo: "24/7 response", action: "Send Email", link: "mailto:info@townbarbershop.com" },
    { icon: "⏰", title: "Hours", info: "Thu-Mon: 9am-7pm", subinfo: "Closed Wed & Tue", action: "View Hours", link: "#hours" },
  ];

  return (
    <section id="contact" className="relative py-32 px-6 bg-gradient-to-b from-zinc-900 to-black overflow-hidden">
      {/* 3D Animated Background */}
      <div className="absolute inset-0 perspective-1000">
        <motion.div
          animate={{
            rotateX: [0, 10, 0],
            rotateY: [0, 10, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-gold/5 to-transparent rounded-full blur-3xl"
          style={{ transformStyle: 'preserve-3d' }}
        />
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
            Get in Touch
          </h2>
          <p className="text-xl text-gray-400">
            We're here to serve you
          </p>
        </motion.div>

        {/* Contact Methods Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactMethods.map((method, index) => (
            <motion.a
              key={index}
              href={method.link}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -10,
                boxShadow: '0 20px 40px rgba(212, 175, 55, 0.2)',
                borderColor: '#d4af37'
              }}
              className="group relative bg-black/50 backdrop-blur-xl border border-gold/30 rounded-2xl p-8 text-center overflow-hidden cursor-pointer"
            >
              {/* Hover Effect Background */}
              <motion.div
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent"
              />
              
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.6 }}
                className="relative z-10 text-5xl mb-4"
              >
                {method.icon}
              </motion.div>
              
              {/* Content */}
              <h3 className="relative z-10 text-2xl font-serif gold mb-2">
                {method.title}
              </h3>
              <p className="relative z-10 text-white font-semibold mb-1">
                {method.info}
              </p>
              <p className="relative z-10 text-sm text-gray-400 mb-4">
                {method.subinfo}
              </p>
              
              {/* Action Button */}
              <motion.div
                whileHover={{ x: 5 }}
                className="relative z-10 inline-flex items-center gap-2 text-gold text-sm group-hover:underline"
              >
                {method.action} →
              </motion.div>
            </motion.a>
          ))}
        </div>

        {/* Map and Info Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative h-[500px] rounded-3xl overflow-hidden border-2 border-gold/30 shadow-2xl"
            >
              <iframe
                title="Location"
                className="w-full h-full"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3105.150381957607!2d-77.3847646846474!3d38.96945147955953!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b646d3e6f1b2b1%3A0x5b3b3b3b3b3b3b3b!2s704%20Elden%20St%20Unit%20A%2C%20Herndon%2C%20VA%2020170!5e0!3m2!1sen!2sus!4v1620000000000"
                allowFullScreen=""
                loading="lazy"
              />
              
              {/* Map Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8"
              >
                <div>
                  <h4 className="text-2xl font-serif gold mb-2">Find Us</h4>
                  <p className="text-white">704 Elden St Unit A, Herndon, VA 20170</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-black/50 backdrop-blur-xl border border-gold/30 rounded-3xl p-8"
          >
            <h3 className="text-3xl font-serif gold mb-8">Quick Contact</h3>
            
            <div className="space-y-6">
              {/* Call Now Button */}
              <motion.a
                href="tel:+17036797307"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="block w-full bg-gradient-to-r from-gold to-amber-500 text-black text-center py-6 rounded-2xl text-2xl font-bold hover:shadow-2xl hover:shadow-gold/30 transition-all duration-300"
              >
                📞 Call Now: (703) 679-7307
              </motion.a>

              {/* Business Hours Summary */}
              <div className="bg-zinc-900/50 rounded-2xl p-6 border border-gold/20">
                <h4 className="text-xl font-serif gold mb-4">Today's Hours</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Status:</span>
                    <span className="text-green-400 font-semibold">● Open until 7pm</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Current Time:</span>
                    <span className="text-white">{new Date().toLocaleTimeString()}</span>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-xl font-serif gold mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  {['📘', '📷', '🐦', '📌'].map((icon, i) => (
                    <motion.a
                      key={i}
                      href="#"
                      whileHover={{ y: -5, scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-2xl border border-gold/30 hover:bg-gold hover:text-black transition-all duration-300"
                    >
                      {icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import PageTransition from '../components/PageTransition';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    service: 'haircut'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [activeField, setActiveField] = useState(null);
  const [copied, setCopied] = useState(false);

  const { scrollY } = useScroll();
  const mapY = useTransform(scrollY, [0, 300], [0, -50]);
  const contentY = useTransform(scrollY, [0, 300], [0, 50]);
  const mapOpacity = useTransform(scrollY, [0, 200], [1, 0.8]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '', service: 'haircut' });
      setTimeout(() => setSubmitStatus(null), 3000);
    }, 1500);
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const services = [
    { value: 'haircut', label: 'Haircut' },
    { value: 'shave', label: 'Straight Razor Shave' },
    { value: 'beard', label: 'Beard Trim' },
    { value: 'combo', label: 'Hair & Beard Combo' },
    { value: 'other', label: 'Other' },
  ];

  const businessHours = [
    { day: 'Monday', hours: '9:00 AM - 7:00 PM', status: 'open' },
    { day: 'Tuesday', hours: 'Closed', status: 'closed' },
    { day: 'Wednesday', hours: 'Closed', status: 'closed' },
    { day: 'Thursday', hours: '9:00 AM - 7:00 PM', status: 'open' },
    { day: 'Friday', hours: '9:00 AM - 7:00 PM', status: 'open' },
    { day: 'Saturday', hours: '9:00 AM - 6:00 PM', status: 'open' },
    { day: 'Sunday', hours: '9:00 AM - 5:00 PM', status: 'open' },
  ];

  const today = new Date().getDay();
  const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayName = daysOfWeek[today];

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
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop" 
              alt="Contact" 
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
            
            {/* Floating Icons */}
            {['📍', '📞', '✉️', '⏰'].map((icon, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -20, 0],
                  x: [0, 10, 0],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 5 + i,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
                className={`absolute text-4xl opacity-20 ${
                  i === 0 ? 'top-20 left-20' :
                  i === 1 ? 'top-40 right-40' :
                  i === 2 ? 'bottom-20 right-20' :
                  'bottom-40 left-40'
                }`}
              >
                {icon}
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
                <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
                <span className="text-gold tracking-wider">GET IN TOUCH</span>
                <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-8xl font-bold serif mb-6"
            >
              <span className="text-white">Visit</span>
              <br />
              <span className="text-gold">Town Barbershop</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto"
            >
              We're located in the heart of Herndon, Virginia
            </motion.p>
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
              onClick={() => document.getElementById('contact-info')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span className="text-gold text-sm">Find Us</span>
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

        {/* Quick Contact Cards */}
        <section className="py-16 px-6 bg-gradient-to-b from-black to-zinc-900">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { icon: "📍", title: "Visit Us", info: "704 Elden St Unit A", sub: "Herndon, VA 20170", action: "Get Directions", link: "https://maps.google.com/?q=704+Elden+St+Herndon+VA" },
                { icon: "📞", title: "Call Us", info: "(703) 679-7307", sub: "Available during hours", action: "Call Now", link: "tel:+17036797307" },
                { icon: "✉️", title: "Email Us", info: "info@townbarbershop.com", sub: "24/7 response", action: "Send Email", link: "mailto:info@townbarbershop.com" },
                { icon: "⏰", title: "Hours Today", info: todayName, sub: businessHours.find(h => h.day === todayName)?.hours, action: "View All Hours", link: "#hours" },
              ].map((item, index) => (
                <motion.a
                  key={index}
                  href={item.link}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group relative bg-black/50 backdrop-blur-xl border border-gold/20 rounded-2xl p-6 overflow-hidden cursor-pointer"
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl mb-4"
                  >
                    {item.icon}
                  </motion.div>
                  <h3 className="text-xl font-serif gold mb-2">{item.title}</h3>
                  <p className="text-white font-semibold mb-1">{item.info}</p>
                  <p className="text-sm text-gray-400 mb-4">{item.sub}</p>
                  <span className="text-gold text-sm group-hover:underline flex items-center gap-2">
                    {item.action} →
                  </span>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gold"
                  />
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section id="contact-info" className="py-24 px-6 bg-zinc-900">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Left Column - Contact Info */}
              <motion.div
                style={{ y: contentY }}
                className="space-y-12"
              >
                {/* Location Card */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="bg-black/50 backdrop-blur-xl border-2 border-gold/20 rounded-3xl p-8"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gold/10 rounded-2xl border border-gold/30 flex items-center justify-center text-3xl">
                      📍
                    </div>
                    <div>
                      <h3 className="text-2xl font-serif gold">Our Location</h3>
                      <p className="text-gray-400">Come visit us in Herndon</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <p className="text-2xl text-white">704 Elden St Unit A</p>
                    <p className="text-xl text-gray-300">Herndon, VA 20170</p>
                    
                    <div className="flex gap-4 pt-4">
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        href="https://maps.google.com/?q=704+Elden+St+Herndon+VA"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-gold text-black text-center py-3 rounded-xl font-semibold hover:bg-amber-400 transition"
                      >
                        Get Directions
                      </motion.a>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        onClick={() => handleCopy("704 Elden St Unit A, Herndon, VA 20170")}
                        className="px-4 border-2 border-gold/30 text-gold rounded-xl hover:bg-gold/10 transition"
                      >
                        {copied ? '✓' : '📋'}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>

                {/* Contact Card */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="bg-black/50 backdrop-blur-xl border-2 border-gold/20 rounded-3xl p-8"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gold/10 rounded-2xl border border-gold/30 flex items-center justify-center text-3xl">
                      📞
                    </div>
                    <div>
                      <h3 className="text-2xl font-serif gold">Contact Info</h3>
                      <p className="text-gray-400">Reach out anytime</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Phone</p>
                      <div className="flex items-center gap-3">
                        <a href="tel:+17036797307" className="text-2xl text-gold hover:underline">
                          (703) 679-7307
                        </a>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          onClick={() => handleCopy("(703) 679-7307")}
                          className="text-gray-400 hover:text-gold"
                        >
                          📋
                        </motion.button>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-2">Email</p>
                      <div className="flex items-center gap-3">
                        <a href="mailto:info@townbarbershop.com" className="text-xl text-gold hover:underline">
                          info@townbarbershop.com
                        </a>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          onClick={() => handleCopy("info@townbarbershop.com")}
                          className="text-gray-400 hover:text-gold"
                        >
                          📋
                        </motion.button>
                      </div>
                    </div>

                    <div className="pt-4">
                      <p className="text-sm text-gray-500 mb-2">Social Media</p>
                      <div className="flex gap-4">
                        {['📘', '📷', '🐦', '📌'].map((icon, i) => (
                          <motion.a
                            key={i}
                            whileHover={{ y: -5, scale: 1.1 }}
                            href="#"
                            className="w-12 h-12 bg-gold/10 rounded-xl border border-gold/30 flex items-center justify-center text-2xl hover:bg-gold hover:text-black transition-all"
                          >
                            {icon}
                          </motion.a>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Hours Card */}
                <motion.div
                  id="hours"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-black/50 backdrop-blur-xl border-2 border-gold/20 rounded-3xl p-8"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gold/10 rounded-2xl border border-gold/30 flex items-center justify-center text-3xl">
                      ⏰
                    </div>
                    <div>
                      <h3 className="text-2xl font-serif gold">Business Hours</h3>
                      <p className="text-gray-400">Eastern Time (ET)</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {businessHours.map((item) => (
                      <motion.div
                        key={item.day}
                        whileHover={{ x: 5 }}
                        className={`flex justify-between items-center py-2 border-b border-gold/10 ${
                          item.day === todayName ? 'text-gold' : ''
                        }`}
                      >
                        <span className="text-gray-300">{item.day}</span>
                        <span className={item.status === 'open' ? 'text-white' : 'text-red-400'}>
                          {item.hours}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-6 pt-6 border-t border-gold/20">
                    <div className="flex items-center gap-3">
                      <span className={`w-3 h-3 rounded-full ${businessHours.find(h => h.day === todayName)?.status === 'open' ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
                      <span className="text-gray-300">
                        {businessHours.find(h => h.day === todayName)?.status === 'open' 
                          ? 'Open today until ' + businessHours.find(h => h.day === todayName)?.hours.split(' - ')[1]
                          : 'Closed today'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Right Column - Map & Form */}
              <motion.div
                style={{ y: mapY, opacity: mapOpacity }}
                className="space-y-8"
              >
                {/* Map */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  className="relative h-[450px] rounded-3xl overflow-hidden border-4 border-gold/30 shadow-2xl group"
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
                      <h4 className="text-2xl font-serif gold mb-2">Find Us Here</h4>
                      <p className="text-white">704 Elden St Unit A, Herndon, VA 20170</p>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-gradient-to-br from-black to-zinc-900 border-2 border-gold/20 rounded-3xl p-8"
                >
                  <h3 className="text-2xl font-serif gold mb-6">Send us a message</h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Name Field */}
                      <div className="relative">
                        <motion.label
                          animate={{ y: activeField === 'name' ? -20 : 0 }}
                          className="absolute left-4 text-gray-400 pointer-events-none"
                        >
                          Name
                        </motion.label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          onFocus={() => setActiveField('name')}
                          onBlur={() => setActiveField(null)}
                          required
                          className="w-full bg-black/50 border-2 border-gold/20 rounded-xl px-4 py-3 text-white focus:border-gold focus:outline-none transition"
                        />
                      </div>

                      {/* Email Field */}
                      <div className="relative">
                        <motion.label
                          animate={{ y: activeField === 'email' ? -20 : 0 }}
                          className="absolute left-4 text-gray-400 pointer-events-none"
                        >
                          Email
                        </motion.label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          onFocus={() => setActiveField('email')}
                          onBlur={() => setActiveField(null)}
                          required
                          className="w-full bg-black/50 border-2 border-gold/20 rounded-xl px-4 py-3 text-white focus:border-gold focus:outline-none transition"
                        />
                      </div>
                    </div>

                    {/* Phone Field */}
                    <div className="relative">
                      <motion.label
                        animate={{ y: activeField === 'phone' ? -20 : 0 }}
                        className="absolute left-4 text-gray-400 pointer-events-none"
                      >
                        Phone
                      </motion.label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        onFocus={() => setActiveField('phone')}
                        onBlur={() => setActiveField(null)}
                        className="w-full bg-black/50 border-2 border-gold/20 rounded-xl px-4 py-3 text-white focus:border-gold focus:outline-none transition"
                      />
                    </div>

                    {/* Service Selection */}
                    <div>
                      <label className="block text-gray-400 mb-2">Service Interested In</label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({...formData, service: e.target.value})}
                        className="w-full bg-black/50 border-2 border-gold/20 rounded-xl px-4 py-3 text-white focus:border-gold focus:outline-none transition"
                      >
                        {services.map(service => (
                          <option key={service.value} value={service.value} className="bg-zinc-900">
                            {service.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message Field */}
                    <div className="relative">
                      <motion.label
                        animate={{ y: activeField === 'message' ? -20 : 0 }}
                        className="absolute left-4 text-gray-400 pointer-events-none"
                      >
                        Message
                      </motion.label>
                      <textarea
                        rows="4"
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        onFocus={() => setActiveField('message')}
                        onBlur={() => setActiveField(null)}
                        required
                        className="w-full bg-black/50 border-2 border-gold/20 rounded-xl px-4 py-3 text-white focus:border-gold focus:outline-none transition resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gold text-black py-4 rounded-xl font-bold text-lg relative overflow-hidden group"
                    >
                      {isSubmitting ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity }}
                          className="inline-block w-6 h-6 border-2 border-black border-t-transparent rounded-full"
                        />
                      ) : submitStatus === 'success' ? (
                        <span className="flex items-center justify-center gap-2">
                          ✓ Message Sent!
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          Send Message
                          <motion.span
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            →
                          </motion.span>
                        </span>
                      )}
                    </motion.button>

                    {submitStatus === 'success' && (
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-green-400 text-center"
                      >
                        Thank you! We'll respond within 24 hours.
                      </motion.p>
                    )}
                  </form>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Map Section - Full Width Alternative */}
        <section className="relative h-[400px] overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute inset-0"
          >
            <iframe
              title="Location Full"
              className="w-full h-full"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3105.150381957607!2d-77.3847646846474!3d38.96945147955953!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b646d3e6f1b2b1%3A0x5b3b3b3b3b3b3b3b!2s704%20Elden%20St%20Unit%20A%2C%20Herndon%2C%20VA%2020170!5e0!3m2!1sen!2sus!4v1620000000000"
              allowFullScreen=""
              loading="lazy"
            />
          </motion.div>
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black pointer-events-none" />
          
          {/* Map Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 backdrop-blur-xl border border-gold/30 rounded-full px-6 py-3"
          >
            <p className="text-gold">704 Elden St Unit A, Herndon, VA 20170</p>
          </motion.div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 px-6 bg-black">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-serif gold text-center mb-16"
            >
              Frequently Asked Questions
            </motion.h2>

            <div className="space-y-4">
              {[
                {
                  q: "Do I need an appointment?",
                  a: "No! We welcome walk-ins. However, you can call ahead to check current wait times."
                },
                {
                  q: "What forms of payment do you accept?",
                  a: "We accept cash, all major credit cards, and Apple Pay."
                },
                {
                  q: "How long does a typical haircut take?",
                  a: "Most haircuts take 20-30 minutes. Shaves and packages may take 45-60 minutes."
                },
                {
                  q: "Do you offer discounts for seniors or military?",
                  a: "Yes! We offer special pricing for seniors (65+), military, police, and firefighters."
                },
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-zinc-900/50 border border-gold/20 rounded-xl p-6 hover:border-gold transition"
                >
                  <h3 className="text-xl font-serif gold mb-2">{faq.q}</h3>
                  <p className="text-gray-400">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative py-32 px-6 overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" 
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
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="text-6xl mb-8"
              >
                ✦
              </motion.div>
              
              <h2 className="text-4xl md:text-5xl font-serif gold mb-6">
                Ready for a Fresh Look?
              </h2>
              
              <p className="text-xl text-gray-300 mb-10">
                Stop by today or give us a call. We can't wait to meet you!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+17036797307"
                  className="px-10 py-5 bg-gold text-black font-bold text-xl rounded-xl hover:shadow-2xl hover:shadow-gold/30 transition-all"
                >
                  📞 Call Now
                </a>
                <a
                  href="https://maps.google.com/?q=704+Elden+St+Herndon+VA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-10 py-5 border-4 border-gold text-gold font-bold text-xl rounded-xl hover:bg-gold/10 transition-all"
                >
                  📍 Get Directions
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default ContactPage;
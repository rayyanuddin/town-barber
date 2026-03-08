import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BusinessHours = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const schedule = [
    { day: "Monday", hours: "9:00 AM – 7:00 PM", status: "open", short: "Mon" },
    { day: "Tuesday", hours: "Closed", status: "closed", short: "Tue" },
    { day: "Wednesday", hours: "Closed", status: "closed", short: "Wed" },
    { day: "Thursday", hours: "9:00 AM – 7:00 PM", status: "open", short: "Thu" },
    { day: "Friday", hours: "9:00 AM – 7:00 PM", status: "open", short: "Fri" },
    { day: "Saturday", hours: "9:00 AM – 6:00 PM", status: "open", short: "Sat" },
    { day: "Sunday", hours: "9:00 AM – 5:00 PM", status: "open", short: "Sun" },
  ];

  // Get current day and time in US Eastern Time
  const options = {
    timeZone: 'America/New_York',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  };

  const usTimeString = currentTime.toLocaleString('en-US', options);
  const [usDate, usTime] = usTimeString.split(', ');
  
  const todayName = usDate;
  const currentUSHour = parseInt(currentTime.toLocaleString('en-US', { 
    timeZone: 'America/New_York', 
    hour: '2-digit', 
    hour12: false 
  }));
  
  const currentUSMinute = parseInt(currentTime.toLocaleString('en-US', { 
    timeZone: 'America/New_York', 
    minute: '2-digit' 
  }));

  const todaySchedule = schedule.find(d => d.day === todayName);
  
  // Function to check if currently open
  const checkIfOpen = () => {
    if (!todaySchedule || todaySchedule.status === 'closed') return false;
    
    // Parse hours
    const hoursStr = todaySchedule.hours;
    const [start, end] = hoursStr.split(' – ');
    
    const parseTime = (timeStr) => {
      const [time, period] = timeStr.split(' ');
      let [hour, minute] = time.split(':').map(Number);
      if (period === 'PM' && hour !== 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;
      return { hour, minute: minute || 0 };
    };
    
    const startTime = parseTime(start);
    const endTime = parseTime(end);
    
    const currentHourMinute = currentUSHour * 60 + currentUSMinute;
    const startHourMinute = startTime.hour * 60 + startTime.minute;
    const endHourMinute = endTime.hour * 60 + endTime.minute;
    
    return currentHourMinute >= startHourMinute && currentHourMinute <= endHourMinute;
  };

  const isOpen = checkIfOpen();

  // Format current time in US format
  const formattedTime = currentTime.toLocaleString('en-US', {
    timeZone: 'America/New_York',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });

  // Get timezone abbreviation
  const timeZoneAbbr = currentTime.toLocaleString('en-US', {
    timeZone: 'America/New_York',
    timeZoneName: 'short'
  }).split(' ').pop();

  return (
    <section id="hours" className="relative py-32 px-6 bg-gradient-to-b from-black via-zinc-900 to-black overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-2 border-gold/10 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 border-2 border-gold/20 rounded-full"
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-gold/30 rounded-full"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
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
            Business Hours
          </h2>
          <p className="text-gray-400 text-lg">Eastern Time (ET)</p>
        </motion.div>

        {/* Live Clock Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-black/80 to-zinc-900/80 backdrop-blur-xl border border-gold/30 rounded-3xl p-10 max-w-lg mx-auto shadow-2xl"
          >
            <div className="text-center">
              {/* Status with Pulse Animation */}
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block mb-6"
              >
                <span className={`inline-flex items-center gap-3 px-6 py-3 rounded-full text-xl font-bold ${
                  isOpen 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                    : 'bg-red-500/20 text-red-400 border border-red-500/30'
                }`}>
                  <motion.span
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className={`w-3 h-3 rounded-full ${isOpen ? 'bg-green-400' : 'bg-red-400'}`}
                  />
                  {isOpen ? 'OPEN NOW' : 'CLOSED NOW'}
                </span>
              </motion.div>

              {/* Time Display */}
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
                className="mb-4"
              >
                <div className="text-7xl font-bold text-white mb-2 font-mono">
                  {formattedTime}
                </div>
                <div className="flex items-center justify-center gap-2 text-xl">
                  <span className="text-gold">{todayName}</span>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-400">{timeZoneAbbr}</span>
                </div>
              </motion.div>

              {/* Next Opening/Closing Time */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-4 pt-4 border-t border-gold/20"
              >
                <p className="text-gray-400">
                  {isOpen ? 'Closes at' : 'Opens at'}{' '}
                  <span className="text-gold font-semibold">
                    {todaySchedule?.hours.split(' – ')[isOpen ? 1 : 0]}
                  </span>
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Hours Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-black/50 backdrop-blur-xl border border-gold/30 rounded-3xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {schedule.map((item, index) => (
              <motion.div
                key={item.day}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.03, 
                  backgroundColor: 'rgba(212, 175, 55, 0.15)',
                  borderColor: '#d4af37',
                  boxShadow: '0 10px 30px -10px rgba(212, 175, 55, 0.3)'
                }}
                onClick={() => setSelectedDay(selectedDay === index ? null : index)}
                className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                  item.day === todayName
                    ? 'border-gold bg-gradient-to-br from-gold/20 to-transparent'
                    : 'border-gold/20 hover:border-gold/50'
                }`}
              >
                {/* Day Header */}
                <div className="flex justify-between items-center mb-4">
                  <h3 className={`text-2xl font-serif ${
                    item.day === todayName ? 'text-gold' : 'text-white'
                  }`}>
                    {item.day}
                  </h3>
                  <span className={`text-sm px-4 py-1.5 rounded-full font-semibold ${
                    item.status === 'open' 
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                      : 'bg-red-500/20 text-red-400 border border-red-500/30'
                  }`}>
                    {item.short}
                  </span>
                </div>

                {/* Hours */}
                <motion.div
                  whileHover={{ x: 5 }}
                  className={`text-xl ${
                    item.status === 'open' ? 'text-white' : 'text-red-400/70'
                  }`}
                >
                  {item.hours}
                </motion.div>

                {/* Expandable Info */}
                <AnimatePresence>
                  {selectedDay === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-gold/20"
                    >
                      <motion.div
                        initial={{ x: -10 }}
                        animate={{ x: 0 }}
                        className="flex items-center gap-2 text-gold"
                      >
                        <span className="text-xl">✓</span>
                        <span className="text-sm">
                          {item.status === 'open' 
                            ? 'Walk-ins welcome • No appointment needed'
                            : 'Closed • See you on our open days!'}
                        </span>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Today Indicator */}
                {item.day === todayName && (
                  <motion.div
                    layoutId="todayIndicator"
                    className="absolute -top-2 -right-2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring" }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-4 h-4 bg-gold rounded-full shadow-lg shadow-gold/50"
                    />
                  </motion.div>
                )}

                {/* Hover Glow Effect */}
                <motion.div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100"
                  style={{
                    background: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.1), transparent 70%)'
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Note with Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-gold/20 to-transparent border border-gold/30 rounded-full"
          >
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="text-gold text-xl"
            >
              ✦
            </motion.span>
            <span className="text-gray-300">
              Walk-ins always welcome • No appointment necessary
            </span>
            <motion.span
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="text-gold text-xl"
            >
              ✦
            </motion.span>
          </motion.div>
        </motion.div>

        {/* Timezone Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-gray-500 text-sm mt-4"
        >
          * All times are in Eastern Time (US)
        </motion.p>
      </div>
    </section>
  );
};

export default BusinessHours;
// components/CountdownTimer.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, 
  Calendar, 
  Zap, 
  Sparkles, 
  Target,
  Rocket,
  Users,
  Shield
} from 'lucide-react';

const CountdownTimer = () => {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false
  });

  useEffect(() => {
    const targetDate = new Date('November 22, 2025 15:00:00').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance <= 0) {
        setCountdown({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isExpired: true
        });
        return;
      }

      setCountdown({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
        isExpired: false
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeUnits = [
    { 
      value: countdown.days, 
      label: 'DAYS', 
      icon: Calendar,
      gradient: 'from-purple-500 to-blue-500',
      bgGradient: 'from-purple-500/20 to-blue-500/20'
    },
    { 
      value: countdown.hours, 
      label: 'HOURS', 
      icon: Clock,
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/20 to-cyan-500/20'
    },
    { 
      value: countdown.minutes, 
      label: 'MINUTES', 
      icon: Zap,
      gradient: 'from-cyan-500 to-green-500',
      bgGradient: 'from-cyan-500/20 to-green-500/20'
    },
    { 
      value: countdown.seconds, 
      label: 'SECONDS', 
      icon: Sparkles,
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-500/20 to-emerald-500/20'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.9 
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  const numberVariants = {
    pulse: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 0.5,
        ease: "easeInOut"
      }
    }
  };

  if (countdown.isExpired) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8 px-4"
      >
        <motion.div
          animate={{ 
            rotate: [0, 5, -5, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-4 px-6 py-4 sm:px-8 sm:py-6 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-2xl backdrop-blur-lg w-full max-w-md mx-auto"
        >
          <Rocket className="w-6 h-6 sm:w-8 sm:h-8 text-green-400" />
          <div className="text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-green-300 mb-1 sm:mb-2">
              REGISTRATION IS LIVE!
            </h3>
            <p className="text-green-200 text-sm sm:text-lg">
              Join the revolution now
            </p>
          </div>
          <Target className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-400" />
        </motion.div>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-center mb-8 sm:mb-12"
      >
        {/* Enhanced Registration Heading */}
        <motion.div
          className="inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-4 px-4 sm:px-8 py-4 sm:py-6 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-2 border-cyan-400/40 rounded-2xl backdrop-blur-lg mb-6 w-full max-w-2xl mx-auto shadow-lg shadow-cyan-500/10"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <motion.div
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="flex-shrink-0"
          >
            <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-300" />
          </motion.div>
          
          <div className="text-center sm:text-left flex-1">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-blue-200 leading-tight">
              Registration Starts On
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-cyan-100 mt-1 font-medium">
              November 22, 2025 at Time: 03:00 PM
            </p>
          </div>
          
          
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto px-2"
        >
          Prepare for the next generation of AI-powered wealth creation
        </motion.p>
      </motion.div>

      {/* Countdown Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 max-w-2xl lg:max-w-4xl mx-auto"
      >
        {timeUnits.map((unit, index) => (
          <motion.div
            key={unit.label}
            variants={itemVariants}
            whileHover={{ 
              scale: 1.05,
              y: -5
            }}
            whileTap={{ scale: 0.95 }}
            className="group relative"
          >
            {/* Background Glow */}
            <div className={`absolute inset-0 bg-gradient-to-br ${unit.bgGradient} rounded-2xl sm:rounded-3xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300`} />
            
            {/* Main Card */}
            <div className="relative bg-gray-900/80 border border-gray-700/50 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 backdrop-blur-lg overflow-hidden">
              {/* Animated Border */}
              <div className={`absolute inset-0 bg-gradient-to-br ${unit.gradient} rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              <div className="absolute inset-[1px] bg-gray-900 rounded-xl sm:rounded-2xl" />
              
              {/* Content */}
              <div className="relative z-10 text-center">
                {/* Icon */}
                <motion.div
                  className={`inline-flex p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-gradient-to-br ${unit.gradient} mb-2 sm:mb-4`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <unit.icon className="w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white" />
                </motion.div>

                {/* Number - Responsive sizing */}
                <motion.div
                  key={unit.value}
                  variants={numberVariants}
                  animate="pulse"
                  className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-br ${unit.gradient} bg-clip-text text-transparent mb-1 sm:mb-2 font-mono tracking-tight`}
                >
                  {unit.value.toString().padStart(2, '0')}
                </motion.div>

                {/* Label */}
                <div className="text-gray-400 text-xs sm:text-sm font-semibold tracking-wider uppercase">
                  {unit.label}
                </div>
              </div>

              {/* Floating Particles */}
              <AnimatePresence>
                {Array.from({ length: 2 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className={`absolute w-1 h-1 bg-gradient-to-br ${unit.gradient} rounded-full`}
                    initial={{ 
                      opacity: 0,
                      x: Math.random() * 60 - 30,
                      y: Math.random() * 60 - 30
                    }}
                    animate={{ 
                      opacity: [0, 1, 0],
                      x: Math.random() * 60 - 30,
                      y: Math.random() * 60 - 30
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 1,
                      ease: "easeInOut"
                    }}
                    style={{
                      left: `${20 + i * 30}%`,
                      top: `${20 + i * 30}%`
                    }}
                  />
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Progress Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 sm:mt-12 max-w-2xl mx-auto px-2"
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-cyan-300 text-xs sm:text-sm font-semibold">Registration Progress</span>
          <span className="text-gray-400 text-xs sm:text-sm">
            {Math.round(((new Date('November 22, 2025 15:00:00').getTime() - Date.now()) / 
             (new Date('November 22, 2025 15:00:00').getTime() - new Date('January 1, 2024').getTime())) * 100)}%
          </span>
        </div>
        
        <div className="h-2 sm:h-3 bg-gray-800 rounded-full overflow-hidden backdrop-blur-sm">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full relative"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2, delay: 1.2 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{ x: ['0%', '100%', '0%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="flex justify-center gap-4 sm:gap-6 md:gap-8 mt-4 sm:mt-6 text-center flex-wrap"
        >
          {[
            { icon: Users, value: '5.2K', label: 'Waiting' },
            { icon: Zap, value: '98%', label: 'Success' },
            { icon: Target, value: '24/7', label: 'Support' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="flex items-center gap-1 sm:gap-2 text-gray-400 px-2 py-1"
              whileHover={{ scale: 1.1, color: "#93c5fd" }}
              whileTap={{ scale: 0.95 }}
            >
              <stat.icon className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
                {stat.value} {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default CountdownTimer;
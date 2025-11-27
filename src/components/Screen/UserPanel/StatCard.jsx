/* eslint-disable react/prop-types */
import { useNavigate } from "react-router-dom";
import { NumberFormatCommas } from "../../../utils/FormatText";
import { motion } from "framer-motion";
import { TrendingUp, Sparkles } from "lucide-react";

const StatCard = ({
  title,
  value,
  icon,
  iconImage,
  change,
  changeType,
  isMoney,
  path,
  data
}) => {
  const isPositive = changeType === "positive";
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(path, { state: data });
  };

  const cardVariants = {
    initial: { 
      scale: 1,
      y: 0,
      opacity: 1
    },
    hover: { 
      scale: 1.03,
      y: -8,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    }
  };

  const glowVariants = {
    initial: { opacity: 0 },
    hover: { opacity: 1 }
  };

  return (
    <motion.div 
      className="relative cursor-pointer group"
      variants={cardVariants}
      initial="initial"
      whileHover="hover"
      onClick={handleNavigate}
    >
      {/* Animated Cyber Glow Effect */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-purple-500/15 to-blue-400/20 rounded-xl blur-xl"
        variants={glowVariants}
        transition={{ duration: 0.4 }}
      />
      
      {/* Main Card - Cyber Luxury Style */}
      <div className="relative bg-gradient-to-br from-gray-900/90 via-slate-900/80 to-gray-800/90 backdrop-blur-2xl border border-cyan-400/20 rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6 shadow-2xl hover:shadow-cyan-400/20 hover:border-cyan-400/40 transition-all duration-500 overflow-hidden">
        
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-transparent to-purple-500" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_50%,rgba(255,255,255,0.02)_50%)] bg-[length:10px_10px]" />
          <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(255,255,255,0.02)_50%)] bg-[length:10px_10px]" />
        </div>

        {/* Animated Border Glow */}
        <motion.div 
          className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400/10 via-purple-500/5 to-blue-400/10 opacity-0"
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />

        <div className="flex items-start justify-between relative z-10">
          <div className="flex-1">
            {/* Title with modern typography */}
            <p className="text-[10px] sm:text-xs font-light text-cyan-300/70 tracking-widest uppercase mb-2 sm:mb-3 font-mono truncate">
              {title}
            </p>
            
            {/* Main Value - Cyber Style */}
            <motion.p 
              className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-1 sm:mb-2 tracking-tight break-words"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              {(() => {
                if (title === "Active Partners" || title === "AI Agent Purchased Partners Total" || title === "Total Active Partners") {
                  console.log(`🎯 Rendering ${title} with value:`, value);
                }
                return <NumberFormatCommas value={value} decimalScale={isMoney ? 2 : 0} />;
              })()}
            </motion.p>

            {/* Change Indicator */}
            {change && (
              <motion.div 
                className="flex items-center gap-2 text-sm"
                initial={{ opacity: 0.7 }}
                whileHover={{ opacity: 1 }}
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <TrendingUp className={`w-4 h-4 ${isPositive ? 'text-green-400' : 'text-red-400'}`} />
                </motion.div>
                <span className={`font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'} text-xs tracking-wide`}>
                  {change} TODAY
                </span>
              </motion.div>
            )}
          </div>

          {/* Icon Container with Actual Images */}
          <motion.div 
            className="relative flex-shrink-0"
            whileHover={{ rotate: 5, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400/10 to-purple-500/10 border border-cyan-400/30 backdrop-blur-sm group-hover:border-cyan-400/60 transition-all duration-300">
              {iconImage ? (
                <motion.img
                  src={iconImage}
                  alt={title}
                  className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                  whileHover={{ scale: 1.2 }}
                />
              ) : icon ? (
                <motion.img
                  src={icon}
                  alt={title}
                  className="w-5 h-5 sm:w-6 sm:h-6 object-contain filter brightness-0 invert"
                  whileHover={{ scale: 1.2 }}
                />
              ) : (
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300" />
              )}
            </div>
          </motion.div>
        </div>

        {/* Animated Bottom Bar */}
        <motion.div 
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 via-purple-500 to-blue-400"
          initial={{ scaleX: 0, opacity: 0 }}
          whileHover={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        />

        {/* Floating Particles Effect */}
        <motion.div 
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100"
          animate={{
            y: [0, -10, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: 0.5
          }}
        >
          <Sparkles className="w-3 h-3 text-cyan-400" />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default StatCard;
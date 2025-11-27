import { useState } from "react";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import {
  maskEmailAddress,
  maskWalletAddress,
  shareReferralCode,
} from "../../../utils/additionalFunc";
import { toast } from "react-toastify";
import { 
  Share2, 
  Copy, 
  CopyCheck, 
  User, 
  Mail, 
  Phone, 
  Wallet, 
  Calendar,
  Users,
  Sparkles,
  Shield,
  QrCode,
  CheckCircle,
  XCircle,
  AlertCircle,
  Trophy
} from "lucide-react";

const ProfileCard = () => {
  const user = useSelector((state) => state?.isLoggedUser?.data);
  const [copiedText1, setCopiedText1] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  const location = window.location.origin;
  const referCode = `${location}/register?referral=${user?.referralLink}`;

  const handleCopy = (text, setCopiedState) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopiedState(true);
        toast.success("Referral link copied!");
        setTimeout(() => setCopiedState(false), 2000);
      })
      .catch((err) => {
        console.error("Failed to copy text: ", err);
      });
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300
      }
    }
  };

  return (
    <motion.div 
      className="relative h-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Cyber Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-purple-500/5 to-blue-400/10 rounded-2xl blur-xl" />
      
      <div 
        className="relative bg-gradient-to-br from-gray-900/80 via-slate-900/70 to-gray-800/80 backdrop-blur-2xl border border-cyan-400/20 rounded-2xl shadow-2xl p-6 overflow-hidden h-auto pt-20"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-400 to-transparent rounded-full -translate-y-16 translate-x-16" />
        </div>

        {/* Profile Header */}
        <div className="flex flex-col items-center relative z-10">
          {/* Avatar Container */}
          <motion.div 
            className="relative -mt-16 mb-4"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full blur-md opacity-0 group-hover:opacity-70 transition-opacity duration-500" />
            <img
              src={
                user?.picture || "https://api.dicebear.com/8.x/lorelei/svg?seed=Lanre"
              }
              alt="User Avatar"
              className="relative w-24 h-24 rounded-full border-4 border-cyan-400/50 shadow-2xl backdrop-blur-sm"
            />
            {/* Online Status Indicator */}
            <motion.div 
              className="absolute bottom-2 right-2 w-4 h-4 bg-green-400 border-2 border-gray-900 rounded-full"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [1, 0.8, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
          </motion.div>

          {/* User Info */}
          <motion.h3 
            className="text-2xl font-black text-white tracking-tight mb-1 text-center"
            variants={itemVariants}
          >
            {user?.id || "N/A"}
          </motion.h3>
          <motion.h3 
            className="text-xl font-bold text-cyan-300 mb-2 capitalize text-center"
            variants={itemVariants}
          >
            {user?.username || "N/A"}
          </motion.h3>
          
          {/* Rank Badge */}
          <motion.div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 ${
              !user?.rankKey
                ? "bg-gray-600/20 text-gray-500 border border-gray-600/30"
                : user?.rankKey === "RISING_STAR"
                ? "bg-gray-500/20 text-gray-400 border border-gray-500/30"
                : user?.rankKey === "SILVER_ACHIEVER"
                ? "bg-slate-400/20 text-slate-300 border border-slate-400/30"
                : user?.rankKey === "GOLD_LEADER"
                ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                : user?.rankKey === "PLATINUM_PIONEER"
                ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                : user?.rankKey === "DIAMOND_LEGEND"
                ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                : user?.rankKey === "CROWN_EMPEROR"
                ? "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                : "bg-gray-600/20 text-gray-500 border border-gray-600/30"
            }`}
            variants={itemVariants}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>
              {!user?.rankKey
                ? "No Rank"
                : user?.rankKey === "RISING_STAR"
                ? "Rising Star"
                : user?.rankKey === "SILVER_ACHIEVER"
                ? "Silver Achiever"
                : user?.rankKey === "GOLD_LEADER"
                ? "Gold Leader"
                : user?.rankKey === "PLATINUM_PIONEER"
                ? "Platinum Pioneer"
                : user?.rankKey === "DIAMOND_LEGEND"
                ? "Diamond Legend"
                : user?.rankKey === "CROWN_EMPEROR"
                ? "Crown Emperor"
                : "No Rank"}
            </span>
          </motion.div>
          
          {/* Account Status Badge */}
          <motion.div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold ${
              user?.active?.isBlocked
                ? "bg-red-500/20 text-red-400 border border-red-500/30"
                : user?.active?.isActive
                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                : "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
            }`}
            variants={itemVariants}
          >
            {user?.active?.isBlocked ? (
              <>
                <XCircle className="w-3.5 h-3.5" />
                <span>Blocked</span>
              </>
            ) : user?.active?.isActive ? (
              <>
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Active</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Inactive</span>
              </>
            )}
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div 
          className="w-full h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent my-6"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        />

        {/* Profile Details */}
        <motion.div 
          className="w-full space-y-4 text-sm mb-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Rank */}
          <motion.div 
            className="flex items-center justify-between p-3 bg-gradient-to-r from-amber-400/5 to-transparent rounded-xl border border-amber-400/10 hover:border-amber-400/30 transition-all duration-300"
            variants={itemVariants}
            whileHover={{ x: 5, scale: 1.02 }}
          >
            <div className="flex items-center gap-3">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span className="text-cyan-300/70 font-mono text-xs uppercase tracking-wider">Rank:</span>
            </div>
            <span className={`font-bold text-xs px-3 py-1 rounded-full ${
              !user?.rankKey
                ? "bg-gray-600/20 text-gray-500 border border-gray-600/30"
                : user?.rankKey === "RISING_STAR"
                ? "bg-gray-500/20 text-gray-400 border border-gray-500/30"
                : user?.rankKey === "SILVER_ACHIEVER"
                ? "bg-slate-400/20 text-slate-300 border border-slate-400/30"
                : user?.rankKey === "GOLD_LEADER"
                ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                : user?.rankKey === "PLATINUM_PIONEER"
                ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                : user?.rankKey === "DIAMOND_LEGEND"
                ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                : user?.rankKey === "CROWN_EMPEROR"
                ? "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                : "bg-gray-600/20 text-gray-500 border border-gray-600/30"
            }`}>
              {!user?.rankKey
                ? "No Rank"
                : user?.rankKey === "RISING_STAR"
                ? "Rising Star"
                : user?.rankKey === "SILVER_ACHIEVER"
                ? "Silver Achiever"
                : user?.rankKey === "GOLD_LEADER"
                ? "Gold Leader"
                : user?.rankKey === "PLATINUM_PIONEER"
                ? "Platinum Pioneer"
                : user?.rankKey === "DIAMOND_LEGEND"
                ? "Diamond Legend"
                : user?.rankKey === "CROWN_EMPEROR"
                ? "Crown Emperor"
                : "No Rank"}
            </span>
          </motion.div>

          {/* Sponsored By */}
          <motion.div 
            className="flex items-center justify-between p-3 bg-gradient-to-r from-cyan-400/5 to-transparent rounded-xl border border-cyan-400/10 hover:border-cyan-400/30 transition-all duration-300"
            variants={itemVariants}
            whileHover={{ x: 5, scale: 1.02 }}
          >
            <div className="flex items-center gap-3">
              <Users className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-300/70 font-mono text-xs uppercase tracking-wider">Sponsored By:</span>
            </div>
            <span className="font-bold text-white capitalize">
              {user?.sponsor?.id || "N/A"}
            </span>
          </motion.div>

          {/* Email */}
          <motion.div 
            className="flex items-center justify-between p-3 bg-gradient-to-r from-cyan-400/5 to-transparent rounded-xl border border-cyan-400/10 hover:border-cyan-400/30 transition-all duration-300"
            variants={itemVariants}
            whileHover={{ x: 5, scale: 1.02 }}
          >
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-300/70 font-mono text-xs uppercase tracking-wider">Email:</span>
            </div>
            <span className="font-bold text-white">
              {maskEmailAddress(user?.email) || "N/A"}
            </span>
          </motion.div>

          {/* Mobile */}
          <motion.div 
            className="flex items-center justify-between p-3 bg-gradient-to-r from-cyan-400/5 to-transparent rounded-xl border border-cyan-400/10 hover:border-cyan-400/30 transition-all duration-300"
            variants={itemVariants}
            whileHover={{ x: 5, scale: 1.02 }}
          >
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-300/70 font-mono text-xs uppercase tracking-wider">Mobile:</span>
            </div>
            <span className="font-bold text-white">
              {maskWalletAddress(user?.mobile) || "N/A"}
            </span>
          </motion.div>

          {/* Wallet Address */}
          <motion.div 
            className="flex items-center justify-between p-3 bg-gradient-to-r from-cyan-400/5 to-transparent rounded-xl border border-cyan-400/10 hover:border-cyan-400/30 transition-all duration-300"
            variants={itemVariants}
            whileHover={{ x: 5, scale: 1.02 }}
          >
            <div className="flex items-center gap-3">
              <Wallet className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-300/70 font-mono text-xs uppercase tracking-wider">Wallet:</span>
            </div>
            <span className="font-bold text-white font-mono text-xs">
              {maskWalletAddress(user?.account) || "N/A"}
            </span>
          </motion.div>

          {/* Joined Date */}
          <motion.div 
            className="flex items-center justify-between p-3 bg-gradient-to-r from-cyan-400/5 to-transparent rounded-xl border border-cyan-400/10 hover:border-cyan-400/30 transition-all duration-300"
            variants={itemVariants}
            whileHover={{ x: 5, scale: 1.02 }}
          >
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-300/70 font-mono text-xs uppercase tracking-wider">Joined:</span>
            </div>
            <span className="font-bold text-white">
              {new Date(user?.createdAt)?.toLocaleDateString() || "N/A"}
            </span>
          </motion.div>

          {/* Account Status Details */}
          <motion.div 
            className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-400/5 to-transparent rounded-xl border border-purple-400/10 hover:border-purple-400/30 transition-all duration-300"
            variants={itemVariants}
            whileHover={{ x: 5, scale: 1.02 }}
          >
            <div className="flex items-center gap-3">
              <Shield className="w-4 h-4 text-purple-400" />
              <span className="text-purple-300/70 font-mono text-xs uppercase tracking-wider">Status:</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-semibold ${
                user?.active?.isBlocked
                  ? "text-red-400"
                  : user?.active?.isActive
                  ? "text-green-400"
                  : "text-yellow-400"
              }`}>
                {user?.active?.isBlocked
                  ? "Blocked"
                  : user?.active?.isActive
                  ? "Active"
                  : "Inactive"}
              </span>
              {user?.active?.isVerified && (
                <CheckCircle className="w-3.5 h-3.5 text-green-400" />
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div 
          className="w-full h-px bg-gradient-to-r from-transparent via-purple-400/30 to-transparent my-6"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        />

        {/* Referral Section */}
        <motion.div 
          className="w-full"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p 
            className="text-cyan-300/60 font-mono text-xs uppercase tracking-wider mb-3 text-center"
            variants={itemVariants}
          >
            YOUR REFERRAL LINK
          </motion.p>
          
          <motion.div 
            className="relative flex gap-3"
            variants={itemVariants}
          >
            <input
              type="text"
              readOnly
              value={referCode || "N/A"}
              disabled
              className="w-full bg-slate-800/50 border border-cyan-400/30 rounded-xl py-3 px-4 text-white text-sm font-mono pointer-events-none backdrop-blur-sm focus:outline-none focus:border-cyan-400 transition-all duration-300"
            />
            <div className="flex gap-2">
              {/* Copy Button */}
              <motion.button
                onClick={() => handleCopy(referCode, setCopiedText1)}
                className={`w-12 h-12 flex items-center justify-center rounded-xl border backdrop-blur-sm transition-all duration-300 ${
                  copiedText1 
                    ? "bg-green-400/20 border-green-400/50 text-green-400" 
                    : "bg-cyan-400/10 border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/20 hover:border-cyan-400/50"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <AnimatePresence mode="wait">
                  {copiedText1 ? (
                    <motion.div
                      key="check"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 180 }}
                    >
                      <CopyCheck className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="copy"
                      initial={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Copy className="w-5 h-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Share Button */}
              <motion.button
                onClick={() => shareReferralCode(referCode)}
                className="w-12 h-12 flex items-center justify-center rounded-xl bg-purple-400/10 border border-purple-400/30 text-purple-400 hover:bg-purple-400/20 hover:border-purple-400/50 backdrop-blur-sm transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Share2 className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Floating Particles */}
        <AnimatePresence>
          {isHovered && (
            <>
              <motion.div 
                className="absolute top-4 right-4"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Sparkles className="w-3 h-3 text-cyan-400" />
              </motion.div>
              <motion.div 
                className="absolute bottom-4 left-4"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <Shield className="w-3 h-3 text-purple-400" />
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default ProfileCard;
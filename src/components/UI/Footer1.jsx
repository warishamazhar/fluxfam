import React from "react";
import { motion } from "framer-motion";
import { MainContent } from "../../constants/mainContent";
import {
  ExternalLink,
  Smartphone,
  Globe,
  Crown,
  Shield,
  TrendingUp,
  Users,
  Sparkles,
  ArrowUpRight,
  Gem,
  Coins,
  Wallet,
} from "lucide-react";
import { FaTelegramPlane, FaYoutube } from "react-icons/fa";
import { IoLogoFacebook } from "react-icons/io5";
import { FaSquareXTwitter } from "react-icons/fa6";

const Footer1 = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        duration: 0.8,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const socialIconVariants = {
    hover: {
      scale: 1.2,
      rotate: 5,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
  };

  const smartContracts = [
    { name: "ETH X3 / X4", address: "0x5acc...FB97", icon: Coins },
    { name: "ETH XGold", address: "0x488e...b6C2", icon: Gem },
    { name: "TRON X3 / X4", address: "TREbha...", icon: Coins },
    { name: "TRON XGold", address: "TA6p1B...", icon: Gem },
    { name: "BUSD X3 / X4", address: "0x5acc...FB97", icon: Coins },
    { name: "BUSD XXX", address: "0x2CAa...ae52", icon: TrendingUp },
    { name: "BUSD XGold", address: "0x9887...f7C5", icon: Gem },
    { name: "BUSD XQore", address: "0x1ee4...Ba78", icon: Sparkles },
  ];

  const products = [
    "fluxfam AI BUSD",
    "fluxfam AI ETH",
    "fluxfam AI TRX",
    "fluxfam AI TON",
  ];

  const features = [
    { icon: Shield, text: "100% Secure" },
    { icon: TrendingUp, text: "AI Powered" },
    { icon: Users, text: "Community Driven" },
    { icon: Wallet, text: "Multi-Chain" },
  ];

  return (
    <motion.div
      className="relative flex flex-col overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      {/* Luxury Top Border */}
      <div className="h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

      {/* Main Content */}
      <div className="relative z-10 px-6 py-16 lg:px-16 lg:py-20">
        <motion.div className="max-w-7xl mx-auto" variants={containerVariants}>
          {/* Brand Section */}
          <motion.div
            className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-16"
            variants={itemVariants}
          >
            {/* Logo & Description */}
            <div className="lg:w-1/3 mb-12 lg:mb-0">
              <motion.div
                className="flex items-center gap-4 mb-6"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
                    <img src={MainContent.appLogo} alt="applogo" />
                  </div>
                  
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                    FLUXFAM
                  </h1>
                  <p className="text-cyan-400 text-sm">AI Wealth Platform</p>
                </div>
              </motion.div>

              <motion.p
                className="text-cyan-300/80 text-lg leading-relaxed mb-8 max-w-md"
                variants={itemVariants}
              >
                The world's premier decentralized AI-powered investment
                platform, crafting millionaires through intelligent algorithmic
                trading.
              </motion.p>

              {/* Feature Badges */}
              <motion.div
                className="flex flex-wrap gap-3"
                variants={containerVariants}
              >
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-2 px-3 py-2 rounded-full bg-gray-800/50 border border-cyan-500/20 backdrop-blur-sm"
                    variants={itemVariants}
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "rgba(6, 182, 212, 0.1)",
                      borderColor: "rgba(6, 182, 212, 0.4)",
                    }}
                  >
                    <feature.icon className="w-4 h-4 text-cyan-400" />
                    <span className="text-cyan-300 text-sm font-medium">
                      {feature.text}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Contracts & Products */}
            <motion.div
              className="lg:w-2/3 grid grid-cols-1 lg:grid-cols-2 gap-12"
              variants={containerVariants}
            >
              {/* Smart Contracts */}
              <motion.div variants={itemVariants}>
                <motion.h3
                  className="text-white text-xl font-bold mb-6 flex items-center gap-3"
                  whileHover={{ x: 5 }}
                >
                  <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg">
                    <Smartphone className="w-5 h-5 text-white" />
                  </div>
                  Smart Contracts
                </motion.h3>
                <div className="space-y-3">
                  {smartContracts.map((contract, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-xl bg-gray-800/30 border border-gray-700/50 hover:border-cyan-500/30 transition-all duration-300 group"
                      variants={itemVariants}
                      whileHover={{
                        x: 5,
                        backgroundColor: "rgba(6, 182, 212, 0.05)",
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <contract.icon className="w-4 h-4 text-cyan-400" />
                        <span className="text-cyan-200 font-medium text-sm">
                          {contract.name}
                        </span>
                      </div>
                      <motion.span
                        className="text-white font-mono text-xs bg-gray-700/50 px-2 py-1 rounded-lg group-hover:bg-cyan-500/20 transition-colors"
                        whileHover={{ scale: 1.05 }}
                      >
                        {contract.address}
                      </motion.span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Products */}
              <motion.div variants={itemVariants}>
                <motion.h3
                  className="text-white text-xl font-bold mb-6 flex items-center gap-3"
                  whileHover={{ x: 5 }}
                >
                  <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg">
                    <Globe className="w-5 h-5 text-white" />
                  </div>
                  AI Products
                </motion.h3>
                <div className="space-y-3">
                  {products.map((product, index) => (
                    <motion.a
                      key={index}
                      href="#"
                      className="flex items-center justify-between p-3 rounded-xl bg-gray-800/30 border border-gray-700/50 hover:border-cyan-500/30 group transition-all duration-300"
                      variants={itemVariants}
                      whileHover={{
                        x: 5,
                        backgroundColor: "rgba(6, 182, 212, 0.05)",
                      }}
                    >
                      <span className="text-cyan-200 font-medium text-sm">
                        {product}
                      </span>
                      <motion.div
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        whileHover={{ scale: 1.2 }}
                      >
                        <ArrowUpRight className="w-4 h-4 text-cyan-400" />
                      </motion.div>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Bottom Section */}
          <motion.div
            className="flex flex-col lg:flex-row lg:items-center lg:justify-between pt-8 border-t border-cyan-500/20"
            variants={itemVariants}
          >
            {/* Copyright */}
            <motion.div
              className="flex flex-col lg:flex-row lg:items-center gap-4 mb-6 lg:mb-0"
              variants={containerVariants}
            >
              <motion.span
                className="text-cyan-300/80 text-sm"
                variants={itemVariants}
              >
                © 2025 fluxfam AI. All Rights Reserved
              </motion.span>
              <motion.span
                className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors cursor-pointer flex items-center gap-2"
                variants={itemVariants}
                whileHover={{ x: 3 }}
              >
                <Shield className="w-4 h-4" />
                Disclaimer & Privacy
              </motion.span>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex items-center gap-4"
              variants={containerVariants}
            >
              {[
                {
                  icon: FaTelegramPlane,
                  href: "https://telegram.com",
                  color: "text-cyan-400",
                },
                {
                  icon: FaYoutube,
                  href: "https://youtube.com",
                  color: "text-red-400",
                },
                {
                  icon: IoLogoFacebook,
                  href: "https://facebook.com",
                  color: "text-blue-400",
                },
                {
                  icon: FaSquareXTwitter,
                  href: "https://twitter.com",
                  color: "text-white",
                },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-xl bg-gray-800/50 border border-gray-700/50 backdrop-blur-sm ${social.color} hover:bg-cyan-500/20 hover:border-cyan-500/30 transition-all duration-300`}
                  variants={socialIconVariants}
                  whileHover="hover"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Floating Particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Gradient Orbs */}
        <motion.div
          className="absolute -bottom-32 -left-32 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -top-32 -right-32 w-64 h-64 rounded-full bg-blue-500/10 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.2, 0.4],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
    </motion.div>
  );
};

export default Footer1;

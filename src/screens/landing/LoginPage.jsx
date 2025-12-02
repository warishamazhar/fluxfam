import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Swal from "sweetalert2";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MainContent } from "../../constants/mainContent";
import {
  AuthenticatedUserRouters,
  LandingRouters,
} from "../../constants/routes";
import { loginUser } from "../../redux/slices/authSlice";
import { getWalletAddress } from "../../utils/additionalFunc";
import { setLoading } from "../../redux/slices/loadingSlice";
import { loginUserApi } from "../../api/auth.api";
import WalletOptionModal from "../../components/Screen/Landing/WalletOptionModal";
import { toast } from "react-toastify";
import { 
  Wallet, 
  Mail, 
  Lock, 
  Sparkles, 
  Crown, 
  TrendingUp, 
  Users, 
  Shield,
  ArrowRight,
  Gem,
  Coins,
  Eye,
  EyeOff
} from "lucide-react";

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const initialData = {
    email: "",
    password: "",
  };
  const [payload, setPayload] = useState(initialData);
  const [showPassword, setShowPassword] = useState(false);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        duration: 0.8
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    },
    hover: {
      scale: 1.02,
      boxShadow: "0 20px 40px rgba(6, 182, 212, 0.15)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  const buttonVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    },
    tap: { scale: 0.98 }
  };

  const floatingVariants = {
    float: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const getWalletAddressConnect = async (type) => {
    try {
      dispatch(setLoading(true));
      const response = await getWalletAddress(type);
      handleLogin(response);
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Wallet Connect Failed",
        text: error?.response?.data?.message || error.message || "Something went wrong",
      });
      dispatch(setLoading(false));
    }
  };

  const handleLogin = async (walletAddress) => {
    try {
      setIsLoading(true);
      dispatch(setLoading(true));
      const response = await loginUserApi({ walletAddress });
      if (response?.success) {
        await dispatch(
          loginUser({
            token: response?.token,
            userId: response?.data?._id,
            role: response?.data?.role,
            data: response?.data,
          })
        );
        Swal.fire({
          icon: "success",
          title: "Login Success",
          text: "You have logged in successfully",
          timer: 3000,
        }).then(() => {
          navigate(AuthenticatedUserRouters.DASHBOARD);
        });
      } else {
        toast.error(response?.message || "Something went wrong");
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: error?.response?.data?.message || error.message || "Something went wrong",
        timer: 3000,
      });
    } finally {
      setIsLoading(false);
      dispatch(setLoading(false));
    }
  };

  const handleSubmit = async () => {
    if (!payload.email || !payload.password) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    dispatch(setLoading(true));
    try {
      const response = await loginUserApi(payload);
      if (response?.success) {
        await dispatch(
          loginUser({
            token: response?.token,
            userId: response?.data?._id,
            role: response?.data?.role,
            data: response?.data,
          })
        );
        Swal.fire({
          icon: "success",
          title: "Login Success",
          text: "You have logged in successfully",
          timer: 3000,
        }).then(() => {
          navigate(AuthenticatedUserRouters.DASHBOARD);
        });
      } else {
        toast.error(response?.message || "Something went wrong");
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: error?.response?.data?.message || error.message || "Something went wrong",
        timer: 3000,
      });
    } finally {
      setIsLoading(false);
      dispatch(setLoading(false));
    }
  };

  const handleChange = (e, field) => {
    const { value } = e.target;
    setPayload({
      ...payload,
      [field]: value,
    });
  };

  const features = [
    { icon: TrendingUp, text: "AI Trading", color: "from-cyan-400 to-cyan-600" },
    { icon: Users, text: "Profit Sharing", color: "from-blue-400 to-blue-600" },
    { icon: Shield, text: "Secure Platform", color: "from-green-400 to-green-600" },
    { icon: Coins, text: "Multi-Chain", color: "from-purple-400 to-purple-600" }
  ];

  return (
    <>
      <WalletOptionModal
        hide={() => setShowWalletModal(false)}
        connectWallet={(wallet) => getWalletAddressConnect(wallet)}
        show={showWalletModal}  
      />
      
      <div className="min-h-screen flex bg-gray-900 lg:mt-0">
        {/* Left Side - Premium Brand Section */}
        <motion.div 
          className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f3460 75%, #00509E 100%)'
          }}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Animated Background Elements */}
          <div className="absolute inset-0">
            {/* Floating Particles */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-cyan-400/20 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0, 1, 0],
                  scale: [0.8, 1.2, 0.8],
                }}
                transition={{
                  duration: 4 + Math.random() * 4,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
            
            {/* Animated Orbs */}
            <motion.div
              className="absolute top-20 left-20 w-32 h-32 rounded-full bg-cyan-500/20 blur-xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute bottom-32 right-24 w-40 h-40 rounded-full bg-blue-600/15 blur-xl"
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>

          {/* Logo and Brand */}
          <motion.div className="relative z-10" variants={itemVariants}>
            <motion.div 
              className="flex items-center gap-4 mb-8"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="relative">
                <motion.div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl shadow-cyan-500/30"
                  whileHover={{ rotate: 5 }}
                >
                  <img src={MainContent.appLogo} alt="applogo" className="w-10 h-10" />
                </motion.div>
                <motion.div 
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-3 h-3 text-white" />
                </motion.div>
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                  FLUXFAX
                </h1>
                <p className="text-cyan-400 text-sm font-light">AI Wealth Platform</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Main Brand Message */}
          <motion.div className="relative z-10 space-y-8" variants={containerVariants}>
            <motion.div variants={itemVariants}>
              <motion.h2 
                className="text-6xl font-bold text-white leading-tight mb-4"
                variants={floatingVariants}
                animate="float"
              >
                BORN TO CREATE<br />
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                  MILLIONAIRES
                </span>
              </motion.h2>
              
              <div className="space-y-4">
                <p className="text-cyan-200 text-xl font-medium">
                  AI Platform & AI Trading Investment
                </p>
                <p className="text-cyan-300 text-lg">
                  Trading Sharing Profit Plans
                </p>
              </div>
            </motion.div>

            {/* Animated Features */}
            <motion.div 
              className="grid grid-cols-2 gap-4 mt-8"
              variants={containerVariants}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-xl bg-gray-800/30 backdrop-blur-sm border border-gray-700/50"
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: "rgba(6, 182, 212, 0.1)",
                    borderColor: "rgba(6, 182, 212, 0.3)"
                  }}
                >
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${feature.color} shadow-lg`}>
                    <feature.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-cyan-200 text-sm font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Website URL */}
          <motion.div className="relative z-10" variants={itemVariants}>
            <motion.p 
              className="text-cyan-300 text-lg font-light tracking-wider"
              whileHover={{ scale: 1.05 }}
            >
              www.fluxfam.io
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Right Side - Premium Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
          <motion.div 
            className="w-full max-w-md space-y-8"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {/* Mobile Header */}
            <motion.div 
              className="lg:hidden flex flex-col items-center mb-8 space-y-4"
              variants={itemVariants}
            >
              <motion.div 
                className="flex items-center gap-3"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
                  <img src={MainContent.appLogo} alt="applogo" className="w-8 h-8" />
                </div>
                <h1 className="text-2xl font-bold text-white">FLUXFAM</h1>
              </motion.div>
              <p className="text-cyan-300 text-sm text-center max-w-xs">
                The world's first decentralized AI-powered investment platform
              </p>
            </motion.div>

            {/* Premium Login Form Container */}
            <motion.div 
              className="bg-gray-800/80 rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-700/50 backdrop-blur-xl"
              variants={cardVariants}
              whileHover="hover"
            >
              {/* Header */}
              <motion.div className="text-center space-y-3 mb-8" variants={itemVariants}>
                <motion.h2 
                  className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.02 }}
                >
                  Welcome Back
                </motion.h2>
                <p className="text-gray-400 text-sm sm:text-base">
                  Sign in to your FLUXFAM AI account
                </p>
              </motion.div>

              {/* Login Form */}
              <motion.div className="space-y-6" variants={containerVariants}>
                {/* Email Input */}
                <motion.div className="space-y-2" variants={itemVariants}>
                  <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-cyan-400" />
                    Email Address
                  </label>
                  <motion.input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-xl bg-gray-700/50 border border-gray-600 text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200 outline-none backdrop-blur-sm"
                    value={payload.email}
                    onChange={(e) => handleChange(e, "email")}
                    whileFocus={{ scale: 1.01 }}
                  />
                </motion.div>

                {/* Password Input */}
                <motion.div className="space-y-2" variants={itemVariants}>
                  <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <Lock className="w-4 h-4 text-cyan-400" />
                    Password
                  </label>
                  <div className="relative">
                    <motion.input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="w-full px-4 py-3 pr-12 rounded-xl bg-gray-700/50 border border-gray-600 text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200 outline-none backdrop-blur-sm"
                      value={payload.password}
                      onChange={(e) => handleChange(e, "password")}
                      whileFocus={{ scale: 1.01 }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-400 transition-colors focus:outline-none"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </motion.div>

                {/* Login Button */}
                <motion.button
                  className="w-full bg-gradient-to-r from-cyan-600 to-blue-700 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-3 shadow-2xl shadow-cyan-500/20 relative overflow-hidden"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  onClick={handleSubmit}
                  disabled={isLoading}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600"
                    animate={{
                      x: isLoading ? "0%" : "-100%",
                    }}
                    transition={{ duration: 2, repeat: isLoading ? Infinity : 0 }}
                  />
                  <span className="relative z-10 flex items-center gap-2">
                    {isLoading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Sparkles className="w-5 h-5" />
                      </motion.div>
                    ) : (
                      <Sparkles className="w-5 h-5" />
                    )}
                    {isLoading ? "Signing In..." : "Login to Account"}
                    {!isLoading && <ArrowRight className="w-4 h-4" />}
                  </span>
                </motion.button>
              </motion.div>

              {/* Divider */}
              <motion.div className="relative py-6" variants={itemVariants}>
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-600/50"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="px-4 bg-gray-800 text-gray-400 text-sm rounded-full border border-gray-600/50 py-1">
                    OR CONTINUE WITH
                  </span>
                </div>
              </motion.div>

              {/* Wallet Connect */}
              <motion.div className="space-y-4" variants={containerVariants}>
                <motion.p className="text-gray-400 text-sm text-center" variants={itemVariants}>
                  Connect your wallet for secure access
                </motion.p>

                <motion.button
                  onClick={() => setShowWalletModal(true)}
                  className="w-full border-2 border-gray-600 bg-gray-700/50 text-gray-300 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 backdrop-blur-sm transition-all duration-300 hover:border-cyan-500 hover:text-cyan-400 hover:bg-gray-700/30"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <Wallet className="w-5 h-5" />
                  Connect Wallet
                </motion.button>
              </motion.div>

              {/* Sign Up Link */}
              <motion.div 
                className="text-center pt-6 border-t border-gray-700/50 mt-6"
                variants={itemVariants}
              >
                <p className="text-gray-400 text-sm">
                  New to FLUXFAM?{" "}
                  <Link
                    to={LandingRouters.USER_REGISTER}
                    className="font-semibold text-cyan-400 hover:text-cyan-300 transition-colors duration-200 inline-flex items-center gap-1 group"
                  >
                    Create an account
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.span>
                  </Link>
                </p>
              </motion.div>
            </motion.div>

            {/* Security Notice */}
            <motion.div 
              className="text-center"
              variants={itemVariants}
            >
              <p className="text-xs text-gray-500 flex items-center justify-center gap-2">
                <Shield className="w-4 h-4 text-cyan-500" />
                Your data is securely encrypted and protected
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
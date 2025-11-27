import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useEffect, useState, useRef } from "react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";
import { getWalletAddress } from "../../utils/additionalFunc";
import {
  emailValidator,
  nameValidator,
  phoneValidator,
  validateWalletAddress,
} from "../../utils/inputValidator";
import WalletOptionModal from "../../components/Screen/Landing/WalletOptionModal";
import { createUserApi, validateReferralCode } from "../../api/auth.api";
import { loginUser } from "../../redux/slices/authSlice";
import { setLoading } from "../../redux/slices/loadingSlice";
import {
  AuthenticatedUserRouters,
  LandingRouters,
} from "../../constants/routes";
import { MainContent } from "../../constants/mainContent";
import { 
  Wallet, 
  Mail, 
  Lock, 
  User, 
  Phone, 
  Globe, 
  Sparkles, 
  Crown, 
  Shield,
  TrendingUp,
  Users,
  ArrowRight,
  Gem,
  Coins,
  Eye,
  EyeOff
} from "lucide-react";

const RegisterPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { search } = useLocation();
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sponsorUsername, setSponsorUsername] = useState("");
  const [isValidatingReferral, setIsValidatingReferral] = useState(false);
  const [referralValidationError, setReferralValidationError] = useState("");
  const referralValidationTimerRef = useRef(null);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    mobile: "",
    password: "",
    referral: "",
    walletAddress: "",
    countryCode: "",
    country: ""
  });
  
  useEffect(() => {
    if (search) {
      const referralCode = search?.split("=")[1] || "";
      setFormData((prev) => ({
        ...prev,
        referral: referralCode,
      }));
      // Validate referral code if it comes from URL
      if (referralCode) {
        validateReferralCodeDebounced(referralCode);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (referralValidationTimerRef.current) {
        clearTimeout(referralValidationTimerRef.current);
      }
    };
  }, []);

  const [errors, setErrors] = useState({});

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

  const validateReferralCodeDebounced = async (referralCode) => {
    // Clear previous timer
    if (referralValidationTimerRef.current) {
      clearTimeout(referralValidationTimerRef.current);
    }

    // Reset validation state
    setSponsorUsername("");
    setReferralValidationError("");

    // If referral code is empty, don't validate
    if (!referralCode || referralCode.trim() === "") {
      return;
    }

    // Start new debounce
    referralValidationTimerRef.current = setTimeout(async () => {
      setIsValidatingReferral(true);
      try {
        const response = await validateReferralCode(referralCode.trim());
        if (response?.success) {
          setSponsorUsername(response?.data?.username || "");
          setReferralValidationError("");
        } else {
          setSponsorUsername("");
          setReferralValidationError(response?.message || "Invalid referral code");
        }
      } catch (error) {
        setSponsorUsername("");
        setReferralValidationError("Failed to validate referral code");
      } finally {
        setIsValidatingReferral(false);
      }
    }, 500);
  };

  const handleChange = (e, field) => {
    const { value } = e.target;
    setFormData({
      ...formData,
      [field]: value,
    });
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({
        ...errors,
        [field]: ""
      });
    }

    // Validate referral code when it changes
    if (field === "referral") {
      validateReferralCodeDebounced(value);
    }
  };

  const handleNavigate = () => {
    navigate(AuthenticatedUserRouters.DASHBOARD);
  };

  const validate = () => {
    const validationErrors = {};
    let isValid = true;

    const nameError = nameValidator(formData.username);
    const emailError = emailValidator(formData.email);
    const mobileError = phoneValidator(formData.mobile, false);
    const walletAddressError = validateWalletAddress(formData.walletAddress) || "";
    
    if (nameError) {
      validationErrors.username = nameError;
      isValid = false;
    }
    if (emailError) {
      validationErrors.email = emailError;
      isValid = false;
    }
    if (mobileError) {
      validationErrors.mobile = mobileError;
      isValid = false;
    }
    if (walletAddressError) {
      validationErrors.walletAddress = walletAddressError;
      isValid = false;
    }
    setErrors(validationErrors);

    return isValid;
  };

  const handleRegisterClick = async (walletAddress) => {
    try {
      setIsLoading(true);
      dispatch(setLoading(true));
      const response = await createUserApi({
        ...formData,
        walletAddress: walletAddress || formData.walletAddress,
      });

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
          title: "Registration Success",
          text: "You have registered successfully",
          timer: 3000,
        }).then(() => {
          handleNavigate();
        });
      } else {
        toast.error(response?.response?.data?.message || "Something went wrong");
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: error?.response?.data?.message || error.message || "Something went wrong",
        timer: 3000,
      });
    } finally {
      setIsLoading(false);
      dispatch(setLoading(false));
    }
  };

  const handleSubmit = () => {
    if (validate()) {
      handleRegisterClick();
    } else {
      toast.error("Please fill the required fields.");
    }
  };

  const getWalletAddressConnect = async (type) => {
    try {
      dispatch(setLoading(true));
      const response = await getWalletAddress(type);
      setFormData({ ...formData, walletAddress: response });
      sessionStorage.setItem("walletType", response);
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Wallet Connect Failed",
        text: error?.response?.data?.message || error.message || "Something went wrong",
      });
    } finally {
      dispatch(setLoading(false));
    }
  };

  const features = [
    { icon: TrendingUp, text: "AI Trading Algorithms", color: "from-cyan-400 to-cyan-600" },
    { icon: Shield, text: "Secure Wallet Integration", color: "from-blue-400 to-blue-600" },
    { icon: Coins, text: "Profit Sharing Plans", color: "from-green-400 to-green-600" },
    { icon: Users, text: "24/7 Trading Monitoring", color: "from-purple-400 to-purple-600" }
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
            {[...Array(15)].map((_, i) => (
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
                  FLUXFAM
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
                  Join the AI Trading Revolution
                </p>
                <p className="text-cyan-300 text-lg">
                  Start Your Journey to Financial Freedom
                </p>
              </div>
            </motion.div>

            {/* Animated Features */}
            <motion.div 
              className="grid grid-cols-1 gap-3 mt-8"
              variants={containerVariants}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl bg-gray-800/30 backdrop-blur-sm border border-gray-700/50"
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.02,
                    backgroundColor: "rgba(6, 182, 212, 0.1)",
                    borderColor: "rgba(6, 182, 212, 0.3)"
                  }}
                >
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${feature.color} shadow-lg`}>
                    <feature.icon className="w-5 h-5 text-white" />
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

        {/* Right Side - Premium Registration Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
          <motion.div 
            className="w-full max-w-2xl space-y-8"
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
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                  <img src={MainContent.appLogo} alt="applogo" className="w-8 h-8" />
                </div>
                <h1 className="text-2xl font-bold text-white">FLUXFAM</h1>
              </motion.div>
              <p className="text-cyan-300 text-sm text-center max-w-xs">
                Join the world's first decentralized AI-powered investment platform
              </p>
            </motion.div>

            {/* Premium Registration Form Container */}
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
                  Create Your Account
                </motion.h2>
                <p className="text-gray-400 text-sm sm:text-base">
                  Join FLUXFAM AI and start your journey to financial freedom
                </p>
              </motion.div>

              {/* Registration Form */}
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                variants={containerVariants}
              >
                {/* Full Name */}
                <motion.div className="space-y-2" variants={itemVariants}>
                  <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <User className="w-4 h-4 text-cyan-400" />
                    Full Name
                  </label>
                  <motion.input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-xl bg-gray-700/50 border border-gray-600 text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200 outline-none backdrop-blur-sm"
                    value={formData.username}
                    onChange={(e) => handleChange(e, "username")}
                    whileFocus={{ scale: 1.01 }}
                  />
                  <AnimatePresence>
                    {errors.username && (
                      <motion.p 
                        className="text-red-400 text-xs mt-1"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        {errors.username}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Email Address */}
                <motion.div className="space-y-2" variants={itemVariants}>
                  <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-cyan-400" />
                    Email Address
                  </label>
                  <motion.input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-xl bg-gray-700/50 border border-gray-600 text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200 outline-none backdrop-blur-sm"
                    value={formData.email}
                    onChange={(e) => handleChange(e, "email")}
                    whileFocus={{ scale: 1.01 }}
                  />
                  <AnimatePresence>
                    {errors.email && (
                      <motion.p 
                        className="text-red-400 text-xs mt-1"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        {errors.email}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Country Code */}
                <motion.div className="space-y-2" variants={itemVariants}>
                  <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-cyan-400" />
                    Country Code
                  </label>
                  <motion.input
                    type="text"
                    placeholder="e.g. +1"
                    className="w-full px-4 py-3 rounded-xl bg-gray-700/50 border border-gray-600 text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200 outline-none backdrop-blur-sm"
                    value={formData.countryCode}
                    onChange={(e) => handleChange(e, "countryCode")}
                    whileFocus={{ scale: 1.01 }}
                  />
                </motion.div>

                {/* Phone Number */}
                <motion.div className="space-y-2" variants={itemVariants}>
                  <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-cyan-400" />
                    Phone Number
                  </label>
                  <motion.input
                    type="tel"
                    placeholder="Enter your phone number"
                    className="w-full px-4 py-3 rounded-xl bg-gray-700/50 border border-gray-600 text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200 outline-none backdrop-blur-sm"
                    value={formData.mobile}
                    onChange={(e) => handleChange(e, "mobile")}
                    maxLength={10}
                    pattern="[0-9]{10}"
                    whileFocus={{ scale: 1.01 }}
                  />
                  <AnimatePresence>
                    {errors.mobile && (
                      <motion.p 
                        className="text-red-400 text-xs mt-1"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        {errors.mobile}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Referral Code */}
                <motion.div className="space-y-2" variants={itemVariants}>
                  <label className="text-sm font-medium text-gray-300">
                    Referral Code (Optional)
                  </label>
                  <div className="relative">
                    <motion.input
                      type="text"
                      placeholder="Enter referral code"
                      readOnly={!!sponsorUsername}
                      className={`w-full px-4 py-3 rounded-xl bg-gray-700/50 border ${
                        sponsorUsername
                          ? "border-green-500/50 cursor-not-allowed"
                          : referralValidationError
                          ? "border-red-500/50"
                          : "border-gray-600"
                      } text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200 outline-none backdrop-blur-sm ${
                        sponsorUsername ? "pr-32" : ""
                      }`}
                      value={formData.referral}
                      onChange={(e) => handleChange(e, "referral")}
                      whileFocus={sponsorUsername ? {} : { scale: 1.01 }}
                    />
                    {sponsorUsername && (
                      <motion.div
                        className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-green-400"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Users className="w-4 h-4" />
                        <span className="text-sm font-medium">{sponsorUsername}</span>
                      </motion.div>
                    )}
                    {isValidatingReferral && !sponsorUsername && (
                      <motion.div
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Sparkles className="w-4 h-4 text-cyan-400" />
                      </motion.div>
                    )}
                  </div>
                  <AnimatePresence>
                    {referralValidationError && (
                      <motion.p
                        className="text-red-400 text-xs mt-1"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        {referralValidationError}
                      </motion.p>
                    )}
                    {sponsorUsername && (
                      <motion.p
                        className="text-green-400 text-xs mt-1"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        ✓ Valid referral code - Sponsor: {sponsorUsername}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Country */}
                <motion.div className="space-y-2" variants={itemVariants}>
                  <label className="text-sm font-medium text-gray-300">
                    Country
                  </label>
                  <motion.input
                    type="text"
                    placeholder="Enter country name"
                    className="w-full px-4 py-3 rounded-xl bg-gray-700/50 border border-gray-600 text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200 outline-none backdrop-blur-sm"
                    value={formData.country}
                    onChange={(e) => handleChange(e, "country")}
                    whileFocus={{ scale: 1.01 }}
                  />
                </motion.div>

                {/* Password */}
                <motion.div className="space-y-2" variants={itemVariants}>
                  <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <Lock className="w-4 h-4 text-cyan-400" />
                    Password
                  </label>
                  <div className="relative">
                    <motion.input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      className="w-full px-4 py-3 pr-12 rounded-xl bg-gray-700/50 border border-gray-600 text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200 outline-none backdrop-blur-sm"
                      value={formData.password}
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

                {/* Wallet Address (Full Width) */}
                <motion.div className="md:col-span-2 space-y-2" variants={itemVariants}>
                  <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <Wallet className="w-4 h-4 text-cyan-400" />
                    Your Wallet Address
                  </label>
                  <div className="relative">
                    <motion.input
                      type="text"
                      placeholder="Connect your wallet to fill this"
                      readOnly
                      className="w-full px-4 py-3 rounded-xl bg-gray-700/80 border border-gray-600 text-gray-400 placeholder-gray-500 cursor-not-allowed pr-32 backdrop-blur-sm"
                      value={formData.walletAddress}
                      onChange={(e) => handleChange(e, "walletAddress")}
                    />
                    <motion.button
                      type="button"
                      onClick={() => setShowWalletModal(true)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-cyan-600 to-blue-700 text-white px-4 py-2 text-sm rounded-lg shadow-lg shadow-cyan-500/20"
                      variants={buttonVariants}
                      whileHover="hover"
                      whileTap="tap"
                    >
                      Connect Wallet
                    </motion.button>
                  </div>
                  <AnimatePresence>
                    {errors.walletAddress && (
                      <motion.p 
                        className="text-red-400 text-xs mt-1"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        {errors.walletAddress}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Create Account Button */}
                <motion.button
                  className="w-full bg-gradient-to-r from-cyan-600 to-blue-700 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-3 shadow-2xl shadow-cyan-500/20 relative overflow-hidden md:col-span-2 mt-4"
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
                    {isLoading ? "Creating Account..." : "Create Account"}
                    {!isLoading && <ArrowRight className="w-4 h-4" />}
                  </span>
                </motion.button>
              </motion.div>

              {/* Login Link */}
              <motion.div 
                className="text-center pt-6 border-t border-gray-700/50 mt-6"
                variants={itemVariants}
              >
                <p className="text-gray-400 text-sm">
                  Already have an account?{" "}
                  <Link
                    to={LandingRouters.USER_LOGIN}
                    className="font-semibold text-cyan-400 hover:text-cyan-300 transition-colors duration-200 inline-flex items-center gap-1 group"
                  >
                    Log In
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
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default RegisterPage;
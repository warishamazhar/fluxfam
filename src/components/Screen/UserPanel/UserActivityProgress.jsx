import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Star, Crown, Award, Target, DollarSign, ArrowUp, Zap, Calendar, Trophy, Sparkles, BarChart3, TrendingDown } from 'lucide-react';
import { useSelector } from 'react-redux';

// Investment levels configuration
const investmentLevels = [
  { id: 1, name: "Bronze Investor", minInvestment: 0, maxInvestment: 9999, color: "bronze", icon: Star, benefits: ["Basic portfolio tracking", "Monthly reports"] },
  { id: 2, name: "Silver Investor", minInvestment: 10000, maxInvestment: 49999, color: "silver", icon: Award, benefits: ["Priority support", "Advanced analytics", "Quarterly reviews"] },
  { id: 3, name: "Gold Investor", minInvestment: 50000, maxInvestment: 149999, color: "gold", icon: Crown, benefits: ["Personal advisor", "Premium strategies", "Weekly insights"] },
  { id: 4, name: "Platinum Investor", minInvestment: 150000, maxInvestment: 499999, color: "platinum", icon: Zap, benefits: ["VIP treatment", "Exclusive opportunities", "Daily market updates"] },
  { id: 5, name: "Diamond Investor", minInvestment: 500000, maxInvestment: Infinity, color: "diamond", icon: Crown, benefits: ["Elite status", "Private banking", "Custom investment solutions"] }
];

const UserActivityProgress = ({ totalInvestment = 0, totalIncome = null }) => {
  const userInfo = useSelector((state) => state?.isLoggedUser?.data);
  
  const investmentGoal = useMemo(() => {
    const investment = Number(totalInvestment) || 0;
    return investment * 2.5;
  }, [totalInvestment]);

  // Trading Profit Income progress: should show actual trading profit against 2.5x goal
  // NOT the investment amount - only profit generated from trading should be shown
  const progressPercentage = useMemo(() => {
    const investment = Number(totalInvestment) || 0;
    const tradingProfit = Number(totalIncome?.totalTrading || 0);
    if (investment <= 0) return 0;
    const goal = investment * 2.5;
    const progress = (tradingProfit / goal) * 100;
    return Math.min(progress, 100);
  }, [totalInvestment, totalIncome]);

  const amountToGoal = useMemo(() => {
    const investment = Number(totalInvestment) || 0;
    const tradingProfit = Number(totalIncome?.totalTrading || 0);
    const goal = investment * 2.5;
    return Math.max(0, goal - tradingProfit);
  }, [totalInvestment, totalIncome]);

  const currentLevelData = useMemo(() => {
    const investment = Number(totalInvestment) || 0;
    const level = investmentLevels.find(level => 
      investment >= level.minInvestment && investment <= level.maxInvestment
    ) || investmentLevels[0];
    return level;
  }, [totalInvestment]);

  const nextLevelData = useMemo(() => {
    const currentIndex = investmentLevels.findIndex(level => level.id === currentLevelData.id);
    if (currentIndex < investmentLevels.length - 1) {
      return investmentLevels[currentIndex + 1];
    }
    return currentLevelData;
  }, [currentLevelData]);

  const CurrentLevelIcon = currentLevelData?.icon || Star;
  const NextLevelIcon = nextLevelData?.icon || Crown;
  const memberSince = userInfo?.createdAt || new Date().toISOString();
  const totalReturns = 0;

  // Calculate total income excluding reward income (rankReward) for 4X limit
  const totalIncomeExcludingReward = useMemo(() => {
    if (!totalIncome) return 0;
    const trading = Number(totalIncome?.totalTrading || 0);
    const level = Number(totalIncome?.totalLevel || 0);
    const referral = Number(totalIncome?.totalReferral || 0);
    const override = Number(totalIncome?.totalOverride || 0);
    const teamBonus = Number(totalIncome?.totalTeamBonus || 0);
    const salary = Number(totalIncome?.totalSalary || 0);
    const bdf = Number(totalIncome?.totalBdf || 0);
    const royalty = Number(totalIncome?.totalRoyalty || 0);
    // Exclude rankReward (REWARD_AWARD)
    return trading + level + referral + override + teamBonus + salary + bdf + royalty;
  }, [totalIncome]);

  const investment4XLimit = useMemo(() => {
    const investment = Number(totalInvestment) || 0;
    return investment * 4;
  }, [totalInvestment]);

  const progress4XPercentage = useMemo(() => {
    const investment = Number(totalInvestment) || 0;
    if (investment <= 0) return 0;
    const limit = investment * 4;
    const progress = (totalIncomeExcludingReward / limit) * 100;
    return Math.min(progress, 100);
  }, [totalInvestment, totalIncomeExcludingReward]);

  const amountTo4XGoal = useMemo(() => {
    const limit = investment4XLimit;
    return Math.max(0, limit - totalIncomeExcludingReward);
  }, [investment4XLimit, totalIncomeExcludingReward]);

  // Income breakdown data - Show all incomes even if 0
  const incomeBreakdown = useMemo(() => {
    return [
      { name: "Trading Profit", value: Number(totalIncome?.totalTrading || 0), color: "text-green-400", bgColor: "bg-green-500/10", borderColor: "border-green-400/30" },
      { name: "AI Agent Sponsor", value: Number(totalIncome?.totalLevel || 0), color: "text-blue-400", bgColor: "bg-blue-500/10", borderColor: "border-blue-400/30" },
      { name: "Referral Income", value: Number(totalIncome?.totalReferral || 0), color: "text-purple-400", bgColor: "bg-purple-500/10", borderColor: "border-purple-400/30" },
      { name: "Override Income", value: Number(totalIncome?.totalOverride || 0), color: "text-cyan-400", bgColor: "bg-cyan-500/10", borderColor: "border-cyan-400/30" },
      { name: "Team Bonus", value: Number(totalIncome?.totalTeamBonus || 0), color: "text-yellow-400", bgColor: "bg-yellow-500/10", borderColor: "border-yellow-400/30" },
      { name: "Salary Income", value: Number(totalIncome?.totalSalary || 0), color: "text-orange-400", bgColor: "bg-orange-500/10", borderColor: "border-orange-400/30" },
      { name: "BDF Income", value: Number(totalIncome?.totalBdf || 0), color: "text-pink-400", bgColor: "bg-pink-500/10", borderColor: "border-pink-400/30" },
      { name: "Royalty Income", value: Number(totalIncome?.totalRoyalty || 0), color: "text-indigo-400", bgColor: "bg-indigo-500/10", borderColor: "border-indigo-400/30" },
    ];
    // Show all incomes even if value is 0
  }, [totalIncome]);

  const getColorClasses = (color) => {
    const colors = {
      bronze: { 
        bg: "bg-gradient-to-br from-amber-900/20 to-amber-800/10", 
        border: "border-amber-600/30", 
        text: "text-amber-400",
        glow: "shadow-amber-500/20"
      },
      silver: { 
        bg: "bg-gradient-to-br from-gray-600/20 to-gray-500/10", 
        border: "border-gray-400/30", 
        text: "text-gray-300",
        glow: "shadow-gray-400/20"
      },
      gold: { 
        bg: "bg-gradient-to-br from-yellow-600/20 to-yellow-500/10", 
        border: "border-yellow-400/30", 
        text: "text-yellow-400",
        glow: "shadow-yellow-500/20"
      },
      platinum: { 
        bg: "bg-gradient-to-br from-cyan-600/20 to-blue-500/10", 
        border: "border-cyan-400/30", 
        text: "text-cyan-300",
        glow: "shadow-cyan-500/20"
      },
      diamond: { 
        bg: "bg-gradient-to-br from-purple-600/20 to-indigo-500/10", 
        border: "border-purple-400/30", 
        text: "text-purple-300",
        glow: "shadow-purple-500/20"
      }
    };
    return colors[color] || colors.bronze;
  };

  const currentColors = getColorClasses(currentLevelData?.color);
  const nextColors = getColorClasses(nextLevelData?.color);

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300
      }
    }
  };

  return (
    <motion.div 
      className="relative"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Cyber Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-purple-500/3 to-blue-400/5 rounded-2xl blur-xl" />
      
      <div className="relative bg-gradient-to-br from-gray-900/80 via-slate-900/70 to-gray-800/80 backdrop-blur-2xl border border-cyan-400/20 rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-5 md:p-6 lg:p-8 overflow-hidden -mx-2 sm:mx-0">
        {/* Header Section */}
        <motion.div 
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-6 sm:mb-7 md:mb-8 gap-4 lg:gap-6"
          variants={itemVariants}
        >
          <div className="flex items-center gap-4 sm:gap-5 flex-1 min-w-0">
            <div className="p-3 sm:p-4 rounded-xl bg-green-500/10 border border-green-400/30 flex-shrink-0">
              <TrendingUp className="w-6 h-6 sm:w-7 sm:h-7 text-green-400" />
            </div>
            <div className="space-y-1 min-w-0 flex-1">
              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-white tracking-tight leading-tight break-words">
                INVESTMENT<br className="hidden sm:block" /> <br/>PROGRESS
              </h2>
              <p className="text-cyan-300/70 text-xs sm:text-sm leading-snug break-words">
                Track your journey to the next level
              </p>
            </div>
          </div>
          <motion.div 
            className="text-left lg:text-right w-full lg:w-auto flex-shrink-0"
            whileHover={{ scale: 1.02 }}
          >
            <div className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-1 whitespace-nowrap">
              ${Number(totalInvestment || 0).toLocaleString()}
            </div>
            <div className="text-cyan-300/70 text-xs sm:text-sm uppercase tracking-wider">SELF INVESTMENT</div>
          </motion.div>
        </motion.div>

        {/* Level Progress Section */}
        <motion.div 
          className="relative bg-gradient-to-br from-gray-800/60 to-slate-900/60 backdrop-blur-md border border-cyan-400/30 rounded-xl sm:rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-7 lg:p-8 mb-6 sm:mb-7 md:mb-8 overflow-hidden -mx-2 sm:mx-0 shadow-xl shadow-cyan-400/10"
          variants={itemVariants}
        >
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-400 to-transparent rounded-full -translate-y-16 translate-x-16" />
          </div>

          <div className="flex items-center justify-start mt-5 sm:mt-5 md:mt-6 mb-6 sm:mb-7 md:mb-8 relative z-10 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
            {/* Trading Profit Income */}
            <motion.div 
              className="flex items-center gap-4 sm:gap-5 md:gap-6 lg:gap-8 w-full"
              whileHover={{ scale: 1.05 }}
            >
              <div className="p-2 sm:p-2.5 md:p-3 rounded-lg sm:rounded-xl border backdrop-blur-sm border-green-400/30 bg-green-500/10 flex-shrink-0">
                <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-green-400" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-base sm:text-lg md:text-xl lg:text-2xl font-black text-white leading-tight">
                  Trading Profit Income
                </div>
                <div className="text-cyan-300/60 font-mono text-xs sm:text-sm mt-0.5">
                  ${Number(totalIncome?.totalTrading || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Progress Bar */}
          <div className="relative mt-4 sm:mt-5 md:mt-6 mb-6 sm:mb-7 md:mb-8">
            <div className="w-full bg-gray-700/60 rounded-full h-4 sm:h-5 md:h-6 overflow-hidden backdrop-blur-sm shadow-inner">
              <motion.div 
                className="h-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-full relative overflow-hidden shadow-lg"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
              </motion.div>
            </div>
            <div className="absolute -top-7 sm:-top-10 md:-top-10 left-0 right-0 flex justify-between items-center text-xs sm:text-sm md:text-base text-cyan-300/70 font-semibold gap-3 sm:gap-4 md:gap-6 lg:gap-8">
              <span className="truncate mt-2 max-w-[25%] sm:max-w-[28%] md:max-w-[30%] text-left overflow-hidden">${Number(totalIncome?.totalTrading || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              <span className="text-center px-2 sm:px-3 flex-shrink-0 whitespace-nowrap bg-cyan-400/10 py-1 rounded-full border border-cyan-400/30">{progressPercentage.toFixed(1)}%</span>
              <span className="truncate mt-2max-w-[25%] sm:max-w-[28%] md:max-w-[30%] text-right overflow-hidden">${Number(investmentGoal || 0).toLocaleString()}</span>
            </div>
          </div>

          {/* Investment Needed */}
          <motion.div 
            className="flex items-center justify-center gap-3 sm:gap-4 p-4 sm:p-5 md:p-6 lg:p-7 bg-gradient-to-r from-blue-400/15 to-sky-400/15 rounded-xl sm:rounded-2xl border border-blue-400/40 backdrop-blur-md shadow-lg shadow-blue-400/10"
            whileHover={{ scale: 1.02, shadow: "0 20px 25px -5px rgba(96, 165, 250, 0.2)" }}
          >
            <Target className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-blue-400 flex-shrink-0 sm:mt-2" />
            <span className="text-white font-semibold text-sm sm:text-base md:text-lg text-center leading-relaxed break-words overflow-hidden">
              Need <span className="text-blue-400 font-black whitespace-nowrap">${Number(amountToGoal || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> more trading profit to reach 2.5x goal
            </span>
          </motion.div>
        </motion.div>

        {/* 4X Limit Progress Bar Section - Redesigned */}
        <motion.div 
          className="relative bg-gradient-to-br from-slate-800/90 via-blue-900/80 to-slate-900/90 backdrop-blur-md border border-blue-500/20 rounded-2xl sm:rounded-3xl p-6 sm:p-7 md:p-8 lg:p-10 mt-6 sm:mt-7 md:mt-8 lg:mt-8 overflow-hidden -mx-2 sm:mx-0 shadow-2xl"
          variants={itemVariants}
        >
          {/* Header - Clean Modern Style */}
          <div className="flex items-center gap-4 mb-6 relative z-10">
            <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-400/30 flex-shrink-0">
              <TrendingUp className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">All Type of Income</h3>
            </div>
          </div>

          {/* Current Income / Target Display */}
          <div className="mb-6 relative z-10">
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-2xl sm:text-3xl font-bold text-purple-400 whitespace-nowrap">
                ${Number(totalIncomeExcludingReward || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className="text-lg sm:text-xl text-gray-400">/</span>
              <span className="text-lg sm:text-xl text-gray-400 whitespace-nowrap">
                ${Number(investment4XLimit || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            
            {/* Target and Percentage Row */}
            <div className="flex items-center justify-between gap-4 mb-5">
              <p className="text-sm text-gray-400 whitespace-nowrap">Target: 4x Investment</p>
              <span className="px-3 py-1.5 bg-purple-500/20 rounded-full border border-purple-400/30 text-purple-400 font-semibold text-sm whitespace-nowrap flex-shrink-0">
                {progress4XPercentage.toFixed(1)}%
              </span>
            </div>
          </div>

          {/* Progress Bar - Clean Style */}
          <div className="relative mb-6">
            <div className="w-full bg-gray-700/40 rounded-full h-3 sm:h-4 overflow-hidden mb-2">
              <motion.div 
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full relative overflow-hidden"
                initial={{ width: 0 }}
                animate={{ width: `${progress4XPercentage}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </div>
            <div className="flex justify-between items-center text-xs sm:text-sm text-gray-300 gap-2">
              <span className="truncate flex-1 min-w-0 text-left">${Number(totalIncomeExcludingReward || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              <span className="truncate flex-1 min-w-0 text-right">${Number(investment4XLimit || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
          </div>

          {/* Goal Info - Clean Button Style */}
          <motion.div 
            className="flex items-center justify-center gap-3 p-4 sm:p-5 bg-blue-600/20 rounded-xl border border-blue-400/30 mb-6 sm:mb-8"
            whileHover={{ scale: 1.02 }}
          >
            <Target className="w-5 h-5 text-blue-400 flex-shrink-0" />
            <span className="text-white font-medium text-sm sm:text-base text-center">
              Need <span className="text-blue-400 font-bold">${Number(amountTo4XGoal || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> more income to reach 4x target
            </span>
          </motion.div>

          {/* Income Breakdown - 2x2 Grid Style */}
          <div className="relative z-10">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {incomeBreakdown.map((income, index) => (
                <motion.div
                  key={income.name}
                  className="p-4 sm:p-5 bg-gray-800/60 rounded-xl border border-gray-700/50 hover:border-gray-600/70 transition-all duration-300 flex flex-col items-center justify-center text-center min-h-[90px] sm:min-h-[100px]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="text-white font-medium text-xs sm:text-sm mb-2 text-center leading-tight">{income.name}</span>
                  <div className={`text-base sm:text-lg font-bold ${income.color} text-center`}>
                    ${Number(income.value || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default UserActivityProgress;
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Transactions from "./Transactions";
import StatCard from "../../components/Screen/UserPanel/StatCard";
import EarningsChart from "../../components/Screen/UserPanel/EarningsChart";
import ProfileCard from "../../components/Screen/UserPanel/ProfileCard";
import { getIncomeTotal, getTransactionHistory } from "../../api/auth.api";
import { setLoading } from "../../redux/slices/loadingSlice";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { Sparkles, Zap } from "lucide-react";
import {
  getIncomeTotalForAdmin,
  getIncomeTotalForAdminIncome,
  getTransactionHistoryForAdmin,
} from "../../api/admin.api";
import {
  AuthenticatedAdminRouters,
  AuthenticatedUserRouters,
} from "../../constants/routes";
import aiTradeBg from "../../assets/Landing/ai-trade.jpg";
import UserActivityProgress from "../../components/Screen/UserPanel/UserActivityProgress";
import MyAiAgentsCard from "../../components/Screen/UserPanel/MyAiAgentsCard";
import WalletCards from "../../components/Screen/UserPanel/WalletCards";
import { Bot, TrendingUp } from "lucide-react";

const Dashboard1 = () => {
  const [transactionHistory, setTransactionHistory] = useState(null);
  const role = useSelector((state) => state?.isLoggedUser?.role);
  const isAdmin = role && (role === "ADMIN" || role === "SUPER-ADMIN" || role === "MANAGER" || role === "STAFF");
  const access = localStorage.getItem("authTokens");
  console.log(access, "access");

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const fetchTransactionHistory = async () => {
    try {
      dispatch(setLoading(true));
      const isAdmin = role && (role === "ADMIN" || role === "SUPER-ADMIN" || role === "MANAGER" || role === "STAFF");
      if (!isAdmin) {
        const response = await getTransactionHistory();
        setTransactionHistory(response?.data);
      } else {
        const response = await getTransactionHistoryForAdmin();
        setTransactionHistory(response?.data);
      }
    } catch (err) {
      console.log("Error fetching transaction history:", err);
      // Don't throw error to prevent logout
    } finally {
      dispatch(setLoading(false));
    }
  };
  useEffect(() => {
    fetchTransactionHistory();
  }, [role]);

  const [totalIncome, setTotalIncome] = useState(null);

  // Debug: Log when totalIncome changes
  useEffect(() => {
    if (totalIncome) {
      console.log("🔄 totalIncome State Updated:", {
        totalPartnersWithBoth: totalIncome?.totalPartnersWithBoth,
        totalActivePartnersWithBoth: totalIncome?.totalActivePartnersWithBoth,
        partnerActive: totalIncome?.partnerActive,
        fullData: totalIncome
      });
    }
  }, [totalIncome]);

  useEffect(() => {
    const fetchIncomeTotal = async () => {
      try {
        dispatch(setLoading(true));
        const isAdmin = role && (role === "ADMIN" || role === "SUPER-ADMIN" || role === "MANAGER" || role === "STAFF");
        if (!isAdmin) {
          const userResponse = await getIncomeTotal();
          console.log("📊 Full Income Summary Response:", userResponse);
          console.log("📊 Response Data:", userResponse?.data);
          console.log("📊 Total Partners With Both:", userResponse?.data?.totalPartnersWithBoth);
          console.log("📊 Total Active Partners With Both:", userResponse?.data?.totalActivePartnersWithBoth);
          console.log("📊 Partner Active (old):", userResponse?.data?.partnerActive);
          if (userResponse?.success && userResponse?.data) {
            setTotalIncome(userResponse.data);
          } else {
            console.error("❌ Invalid response structure:", userResponse);
          }
        } else {
          // Admin dashboard - use dashboard-stats API
          const response = await getIncomeTotalForAdmin();
          if (response?.success !== false && response) {
            // Response structure: { users, userActive, userInactive, todayIncome, totalIncome, ... }
            setTotalIncome(response);
          } else {
            console.error("❌ Invalid admin stats response:", response);
            setTotalIncome({});
          }
        }
      } catch (err) {
        console.log("Error fetching income total:", err);
        // Don't throw error to prevent logout
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchIncomeTotal();
  }, [dispatch, access, role]);

 const revenueOverview = useMemo(() => {
   console.log("🔄 revenueOverview recalculating with totalIncome:", {
     totalPartnersWithBoth: totalIncome?.totalPartnersWithBoth,
     totalActivePartnersWithBoth: totalIncome?.totalActivePartnersWithBoth,
     partnersWithAiAgentOnly: totalIncome?.partnersWithAiAgentOnly,
     partnerActive: totalIncome?.partnerActive
   });
   
   return [
    {
      title: "Total Partners",
      value: `${Number(totalIncome?.partners ?? 0)}`,
      icon: "https://img.icons8.com/3d-fluency/94/conference-call.png",
      path: AuthenticatedUserRouters.MY_REFERRALS,
    },
    {
      title: "Active Partners",
      value: `${Number(totalIncome?.totalActivePartnersWithBoth ?? 0)}`,
      icon: "https://img.icons8.com/3d-fluency/94/ok.png",
      path: AuthenticatedUserRouters.MY_REFERRALS,
      data: "active",
    },
    {
      title: "Inactive Partners",
      value: `${Number(totalIncome?.partnerInactive ?? 0)}`,
      icon: "https://img.icons8.com/3d-fluency/94/group--v3.png",
      path: AuthenticatedUserRouters.MY_REFERRALS,
      data: "inactive",
    },
    {
      title: "AI Agent Purchased Partners Total",
      value: `${Number(totalIncome?.partnersWithAiAgentOnly ?? 0)}`,
      icon: "https://img.icons8.com/3d-fluency/94/robot.png",
      path: AuthenticatedUserRouters.MY_REFERRALS,
    },
    {
      title: "Total Active Partners",
      value: `${Number(totalIncome?.totalActivePartnersWithBoth ?? 0)}`,
      icon: "https://img.icons8.com/3d-fluency/94/ok.png",
      path: AuthenticatedUserRouters.MY_REFERRALS,
    },
    {
      title: "Total Downline Users",
      value: `${Number(totalIncome?.totalDownlineUsers ?? 0)}`,
      icon: "https://img.icons8.com/3d-fluency/94/user-group-woman-woman--v3.png",
      path: AuthenticatedUserRouters.MY_TEAM,
    },
    {
      title: "Total Trading Income",
      value: `$ ${Number(totalIncome?.totalTrading ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/receive-cash.png",
      path: AuthenticatedUserRouters.TRADING_INCOME_HISTORY,
    },
    {
      title: "Today Trading Income",
      value: `$ ${Number(totalIncome?.todayTrading ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/money.png",
      path: AuthenticatedUserRouters.TRADING_INCOME_HISTORY,
      data: "today",
    },
    {
      title: "Total AI Agent Sponsor Income",
      value: `$ ${Number(totalIncome?.totalLevel ?? 0).toFixed(2)}`,
      icon: "https://cdn-icons-png.flaticon.com/512/10102/10102408.png",
      path: AuthenticatedUserRouters.LEVEL_INCOME_HISTORY,
    },
    {
      title: "Today AI Agent Sponsor Income",
      value: `$ ${Number(totalIncome?.todayLevel ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/isometric/50/economic-improvement--v1.png",
      path: AuthenticatedUserRouters.LEVEL_INCOME_HISTORY,
      data: "today",
    },
    {
      title: "Total Team Bonus",
      value: `$ ${Number(totalIncome?.totalTeamBonus ?? 0).toFixed(2)}`,
      icon: "https://cdn-icons-png.flaticon.com/512/10102/10102408.png",
      path: AuthenticatedUserRouters.TEAM_BONUS_HISTORY,
    },
    {
      title: "Today Team Bonus",
      value: `$ ${Number(totalIncome?.todayTeamBonus ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/isometric/50/economic-improvement--v1.png",
      path: AuthenticatedUserRouters.TEAM_BONUS_HISTORY,
      data: "today",
    },
    {
      title: "Total Referrals Income",
      value: `$ ${Number(totalIncome?.totalReferral ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/group.png",
      path: AuthenticatedUserRouters.REFERRAL_INCOME_HISTORY,
    },
    {
      title: "Today Referrals Income",
      value: `$ ${Number(totalIncome?.todayReferral ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-plastilina/69/share--v1.png",
      path: AuthenticatedUserRouters.REFERRAL_INCOME_HISTORY,
      data: "today",
    },
    {
      title: "Total Self Investment",
      value: `$ ${Number(totalIncome?.totalTransaction ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/transaction.png",
      path: AuthenticatedUserRouters.INVESTMENT_HISTORY,
    },
    {
      title: "Today Self Investment",
      value: `$ ${Number(totalIncome?.todayTransaction ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/exchange.png",
      path: AuthenticatedUserRouters.INVESTMENT_HISTORY,
      data: "today",
    },
    {
      title: "Total AI Purchased Amount",
      value: `$ ${Number(totalIncome?.totalAiAgentPurchase ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/robot.png",
      path: AuthenticatedUserRouters.MY_AI_AGENTS,
    },
    {
      title: "Total Team Transaction",
      value: `$ ${Number(totalIncome?.totalTeamTransaction ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/color/48/transaction.png",
      path: AuthenticatedUserRouters.TRANSACTIONS,
    },
    {
      title: "Today Team Transaction",
      value: `$ ${Number(totalIncome?.todayTeamTransaction ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/pulsar-gradient/48/refund-2.png",
      path: AuthenticatedUserRouters.TRANSACTIONS,
      data: "today",
    },
    {
      title: "Total Withdrawals",
      value: `$ ${Number(totalIncome?.totalWithdraw ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/money-bag.png",
      path: AuthenticatedUserRouters.WITHDRAWAL_HISTORY,
    },
    {
      title: "Today Withdrawals",
      value: `$ ${Number(totalIncome?.todayWithdraw ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/isometric/50/card-in-use.png",
      path: AuthenticatedUserRouters.WITHDRAWAL_HISTORY,
      data: "today",
    },
    {
      title: "Total Income",
      value: `$ ${Number(totalIncome?.totalIncome ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/sales-performance.png",
      path: AuthenticatedUserRouters.INCOME_HISTORY,
    },
    {
      title: "Today Income",
      value: `$ ${Number(totalIncome?.todayIncome ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/money-transfer.png",
      path: AuthenticatedUserRouters.INCOME_HISTORY,
      data: "today",
    },
    {
      title: "Rank & Reward",
      value: `$ ${Number(totalIncome?.totalRankReward ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/money-bag.png",
      path: AuthenticatedUserRouters.RANK_REWARD_HISTORY,
      data: "today",
    },
  ];
 }, [totalIncome]);

  const cardData = [
    {
      title: "All Users",
      value: `${Number(totalIncome?.users ?? 0)}`,
      icon: "https://img.icons8.com/3d-fluency/94/group--v2.png",
      path: AuthenticatedAdminRouters.ALL_USERS,
    },
    {
      title: "Active Users",
      value: ` ${Number(totalIncome?.userActive ?? 0)}`,
      icon: "https://img.icons8.com/3d-fluency/94/group.png",
      path: AuthenticatedAdminRouters.ALL_USERS,
      data: "active",
    },
    {
      title: "Inactive Users",
      value: ` ${Number(totalIncome?.userInactive ?? 0)}`,
      icon: "https://img.icons8.com/3d-fluency/94/group--v4.png",
      path: AuthenticatedAdminRouters.ALL_USERS,
      data: "inactive",
    },
    {
      title: "Today Income",
      value: `$ ${Number(totalIncome?.todayIncome ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/cash-in-hand.png",
      path: AuthenticatedAdminRouters.INCOME_HISTORY,
      data: "today",
    },
    {
      title: "Total Income",
      value: `$ ${Number(totalIncome?.totalIncome ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/stack-of-coins.png",
      path: AuthenticatedAdminRouters.INCOME_HISTORY,
    },
    {
      title: "Today Referral Income",
      value: `$ ${Number(totalIncome?.todayReferral ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-plastilina/69/share--v1.png",
      path: AuthenticatedAdminRouters.REFERRAL_INCOME_HISTORY,
      data: "today",
    },
    {
      title: "Total Referral Income",
      value: `$ ${Number(totalIncome?.totalReferral ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-plastilina/69/share--v1.png",
      path: AuthenticatedAdminRouters.REFERRAL_INCOME_HISTORY,
    },
    {
      title: "Today Withdraw",
      value: `$ ${Number(totalIncome?.todayWithdraw ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/atm.png",
      path: AuthenticatedAdminRouters.APPROVED_WITHDRAWAL_REQUEST,
      data: "today",
    },
    {
      title: "Total Withdraw",
      value: `$ ${Number(totalIncome?.totalWithdraw ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/money-bag.png",
      path: AuthenticatedAdminRouters.APPROVED_WITHDRAWAL_REQUEST,
    },
    {
      title: "Today Team Bonus",
      value: `$ ${Number(totalIncome?.todayLevel ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/bar-chart.png",
      path: AuthenticatedAdminRouters.LEVEL_INCOME_HISTORY,
      data: "today",
    },
    {
      title: "Total Team Bonus",
      value: `$ ${Number(totalIncome?.totalLevel ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/bar-chart.png",
      path: AuthenticatedAdminRouters.LEVEL_INCOME_HISTORY,
    },
    {
      title: "Total AI Agent Sponsor Income",
      value: `$ ${Number(totalIncome?.totalAiAgentSponsor ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/robot.png",
      path: AuthenticatedAdminRouters.LEVEL_INCOME_HISTORY,
    },
    {
      title: "Today Transaction",
      value: `$ ${Number(totalIncome?.todayTransaction ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/transaction.png",
      path: AuthenticatedAdminRouters.TOTAL_TRANSACTIONS,
      data: "today",
    },
    {
      title: "Total Transaction",
      value: `$ ${Number(totalIncome?.totalTransaction ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/transaction.png",
      path: AuthenticatedAdminRouters.TOTAL_TRANSACTIONS,
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8 min-h-screen p-3 sm:p-4 md:p-6 bg-rich-black">
      {!isAdmin && (
        <MyAiAgentsCard />
      )}

      {!isAdmin && (
        <div className="card hero-glass">
          <WalletCards />
        </div>
      )}

      {!isAdmin && totalIncome && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {revenueOverview.map((item, index) => {
            // Force re-render for partner cards when values change
            const cardKey = (item.title === "Active Partners" || item.title === "AI Agent Purchased Partners Total" || item.title === "Total Active Partners")
              ? `${item.title}-${totalIncome?.totalPartnersWithBoth ?? 0}-${totalIncome?.totalActivePartnersWithBoth ?? 0}-${index}`
              : `${item.title}-${index}`;
            
            return (
              <StatCard
                key={cardKey}
                title={item.title}
                value={item.value}
                iconImage={item.icon}
                change={item.change}
                changeType={item.changeType}
                path={item.path}
                data={item.data}
              />
            );
          })}
        </div>
      )}

      {!isAdmin && (
        <motion.div
          className="w-full relative h-64 sm:h-72 md:h-80 rounded-xl sm:rounded-2xl overflow-hidden flex items-center justify-between px-4 sm:px-6 md:px-8 group cursor-pointer"
          style={{
            backgroundImage: `url(${aiTradeBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          onClick={() => navigate(AuthenticatedUserRouters.AI_TRADE)}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {/* Cyber Glow Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-purple-500/5 to-blue-400/10 blur-xl" />

          {/* Dark Overlay */}
          <div className="w-full h-full bg-gradient-to-r from-gray-900/80 via-slate-900/70 to-gray-800/60 absolute top-0 z-10 left-0" />

          {/* Animated Border Glow */}
          <motion.div
            className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/20 via-purple-500/10 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            whileHover={{ opacity: 1 }}
          />

          {/* Content */}
          <div className="relative z-50 text-left w-full lg:w-2/3 px-2 sm:px-0">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              {/* Badge */}
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-400/10 border border-cyan-400/30 rounded-full mb-6 backdrop-blur-sm"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                <span className="text-cyan-400 font-mono text-sm uppercase tracking-wider">
                  QUANTUM AI ACTIVE
                </span>
              </motion.div>

              {/* Title */}
              <motion.h3
                className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-3 sm:mb-4 tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                AI TRADING{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                  PLATFORM
                </span>
              </motion.h3>

              {/* Description */}
              <motion.p
                className="text-cyan-300/70 text-sm sm:text-base md:text-lg mb-4 sm:mb-6 md:mb-8 max-w-2xl font-light leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Advanced quantum AI algorithms for automated trading and maximum
                returns. Experience the future of financial technology.
              </motion.p>

              {/* CTA Button */}
              <motion.button
                className="relative flex items-center gap-2 sm:gap-4 px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 border border-cyan-400/30 rounded-xl sm:rounded-2xl text-white font-semibold text-sm sm:text-base md:text-lg hover:from-cyan-400/30 hover:to-purple-500/30 hover:border-cyan-400/50 transition-all duration-300 backdrop-blur-sm group/btn overflow-hidden"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(34, 211, 238, 0.3)",
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                {/* Button Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover/btn:opacity-10 transition-opacity duration-300" />

                {/* Icons */}
                <motion.div
                  animate={{
                    rotate: [0, 5, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                >
                  <Bot className="w-6 h-6 text-cyan-400" />
                </motion.div>

                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent font-black tracking-wide">
                  LAUNCH AI TRADE BOT
                </span>

                <motion.div
                  animate={{
                    x: [0, 5, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                >
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                </motion.div>

                {/* Animated Border */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 via-purple-500 to-blue-400"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </motion.div>
          </div>

          {/* Right Side Visual Elements */}
          <div className="relative z-50 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
              className="relative"
            >
              {/* Floating AI Icon */}
              <motion.div
                className="w-32 h-32 flex items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/10 to-purple-500/10 border border-cyan-400/30 backdrop-blur-sm"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 2, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              >
                <Bot className="w-16 h-16 text-cyan-400" />
              </motion.div>

              {/* Floating Particles */}
              <motion.div
                className="absolute -top-4 -right-4"
                animate={{
                  y: [0, -20, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: 1,
                }}
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -left-4"
                animate={{
                  y: [0, 20, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: 2,
                }}
              >
                <Zap className="w-3 h-3 text-purple-400" />
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom Glow Bar */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: 0.4 }}
          />
        </motion.div>
      )}

      {!isAdmin && (
        <div className="card hero-glass">
          <UserActivityProgress
            totalInvestment={Number(
              totalIncome?.totalInvestment ?? totalIncome?.totalTransaction ?? 0
            )}
            totalIncome={totalIncome}
          />
        </div>
      )}

      {isAdmin && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {cardData.map((item) => (
            <StatCard
              key={item.title}
              title={item.title}
              value={item.value}
              iconImage={item.icon}
              change={item.change}
              changeType={item.changeType}
              path={item.path}
              data={item.data}
            />
          ))}
        </div>
      )}

      {!isAdmin && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-2 card hero-glass">
            <EarningsChart />
          </div>
          <div className="lg:col-span-1 card hero-glass">
            <ProfileCard />
          </div>
        </div>
      )}

      <div className="card hero-glass">
        <Transactions history={transactionHistory} />
      </div>
    </div>
  );
};

export default Dashboard1;

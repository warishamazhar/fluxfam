import React from "react";
import { useSelector } from "react-redux";
import { Wallet, TrendingUp, Briefcase, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { AuthenticatedUserRouters } from "../../../constants/routes";

const WalletCards = () => {
  const userInfo = useSelector((state) => state?.isLoggedUser?.data);
  const navigate = useNavigate();

  const tradingProfitWallet = userInfo?.wallets?.tradingProfitWallet || 0;
  const salaryIncomeWallet = userInfo?.wallets?.salaryIncomeWallet || 0;
  const mainWithdrawalWallet = userInfo?.wallets?.mainWithdrawalWallet || 0;

  const formatCurrency = (amount) => {
    return Number(amount || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const wallets = [
    {
      name: "Trading Profit Wallet",
      balance: tradingProfitWallet,
      icon: TrendingUp,
      color: "from-blue-500 to-cyan-500",
      borderColor: "border-blue-500/30",
      bgColor: "bg-blue-500/10",
      description: "Daily trading profit is added here",
      note: "Transfers to Main Withdrawal Wallet on 1st of every month",
      route: AuthenticatedUserRouters.TRADING_PROFIT_WALLET,
    },
    {
      name: "Salary Income Wallet",
      balance: salaryIncomeWallet,
      icon: Briefcase,
      color: "from-purple-500 to-pink-500",
      borderColor: "border-purple-500/30",
      bgColor: "bg-purple-500/10",
      description: "Monthly salary income is added here",
      note: "Transfers to Main Withdrawal Wallet on 1st of every month",
      route: AuthenticatedUserRouters.SALARY_WALLET,
    },
    {
      name: "Main Withdrawal Wallet",
      balance: mainWithdrawalWallet,
      icon: Wallet,
      color: "from-green-500 to-emerald-500",
      borderColor: "border-green-500/30",
      bgColor: "bg-green-500/10",
      description: "Available for withdrawal",
      note: "Funds from Trading Profit & Salary Income wallets",
      route: AuthenticatedUserRouters.WITHDRAW,
      isWithdrawable: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {wallets.map((wallet, index) => {
        const Icon = wallet.icon;
        return (
          <motion.div
            key={wallet.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-2 ${wallet.borderColor} rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer hover:scale-[1.02]`}
            onClick={() => {
              if (wallet.route) {
                navigate(wallet.route);
              }
            }}
          >
            {/* Background Gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${wallet.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
            />

            {/* Animated Background Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Content */}
            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`p-3 rounded-xl bg-gradient-to-br ${wallet.color} shadow-lg`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className={`flex items-center gap-1 text-xs font-semibold ${
                  wallet.isWithdrawable ? "text-green-400" : "text-slate-400"
                }`}>
                  <span>{wallet.isWithdrawable ? "Withdraw" : "View Details"}</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>

              {/* Wallet Name */}
              <h3 className="text-lg font-bold text-white mb-2">
                {wallet.name}
              </h3>

              {/* Balance */}
              <div className="mb-4">
                <p className="text-slate-400 text-sm mb-1">Available Balance</p>
                <p className="text-3xl font-bold text-white">
                  ${formatCurrency(wallet.balance)}
                </p>
              </div>

              {/* Description */}
              <p className="text-slate-400 text-xs mb-2">{wallet.description}</p>

              {/* Note */}
              <div className={`mt-4 p-3 rounded-lg ${wallet.bgColor} border ${wallet.borderColor}`}>
                <p className="text-xs text-slate-300">{wallet.note}</p>
              </div>
            </div>

            {/* Bottom Glow Effect */}
            <div
              className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${wallet.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
            />
          </motion.div>
        );
      })}
    </div>
  );
};

export default WalletCards;


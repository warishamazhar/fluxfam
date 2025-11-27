import React, { useEffect, useState } from "react";
import {
  Wallet,
  TrendingUp,
  AlertCircle,
  Info,
  Bot,
} from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getUserActiveAiAgent } from "../../api/user.api";
import { AuthenticatedUserRouters } from "../../constants/routes";

const getMoneySymbol = () => "$";

const TradingProfitWallet = () => {
  const navigate = useNavigate();
  const [walletBalance, setWalletBalance] = useState(0);
  const [hasActiveBot, setHasActiveBot] = useState(false);

  // Get the trading profit wallet balance from Redux
  const reduxTradingProfitWallet = useSelector(
    (state) => state?.isLoggedUser?.data?.wallets?.tradingProfitWallet
  ) || 0;

  // Set walletBalance when reduxTradingProfitWallet changes
  useEffect(() => {
    setWalletBalance(reduxTradingProfitWallet);
  }, [reduxTradingProfitWallet]);

  // Check for active bot
  useEffect(() => {
    const checkActiveBot = async () => {
      try {
        const response = await getUserActiveAiAgent();
        if (response?.success) {
          setHasActiveBot(response.data?.hasActiveAgent || false);
        }
      } catch (error) {
        console.error("Failed to check active bot:", error);
        setHasActiveBot(false);
      }
    };
    checkActiveBot();
  }, []);

  const formatAmount = (amt) => {
    return amt ? Number(amt).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) : "0.00";
  };

  return (
    <>
      <div className="max-w-2xl mx-auto">
        <div className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 border border-blue-800/30 rounded-3xl p-8 shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-transparent to-cyan-600/5"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-blue-500/10 via-transparent to-transparent rounded-full blur-3xl"></div>

          {/* Header */}
          <div className="relative flex items-center gap-4 mb-8">
            <div className="p-4 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-2xl shadow-lg shadow-blue-500/10">
              <TrendingUp className="w-8 h-8 text-blue-400" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white mb-1">
                Trading Profit Wallet
              </h2>
              <p className="text-slate-400">
                Daily trading profit is added here
              </p>
            </div>
          </div>

          {/* No Bot Warning */}
          {!hasActiveBot && (
            <div className="relative mb-8 p-6 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-2 border-yellow-500/30 rounded-xl">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-yellow-500/20 rounded-xl">
                  <Bot className="w-6 h-6 text-yellow-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-yellow-300 mb-2">
                    AI Bot Purchase Required
                  </h3>
                  <p className="text-yellow-200/80 text-sm mb-4">
                    You need to purchase an AI Bot to start earning trading profit. Without a bot, you won't receive any trading profit income.
                  </p>
                  <button
                    onClick={() => navigate(AuthenticatedUserRouters.BUY_AI_AGENT)}
                    className="px-6 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Buy AI Bot Now
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Info Notice */}
          <div className="relative mb-8 p-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-xl">
            <div className="flex items-center gap-3">
              <Info className="w-5 h-5 text-blue-400 flex-shrink-0" />
              <div>
                <span className="text-blue-300 font-semibold">
                  Automatic Transfer
                </span>
                <p className="text-blue-200/70 text-sm mt-1">
                  Transfers to Main Withdrawal Wallet on 1st of every month
                </p>
              </div>
            </div>
          </div>

          {/* Wallet Balance Card */}
          <div className="relative space-y-6 mb-8">
            {/* Available Balance */}
            <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-blue-500/20 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-xl">
                    <Wallet className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Available Balance</p>
                    <h3 className="text-3xl font-bold text-white mt-1">
                      {getMoneySymbol()}
                      {formatAmount(walletBalance)}
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Transfer Information */}
            <div className="relative bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-xl p-5">
              <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-400" />
                Transfer Information
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-500/20 rounded-lg mt-0.5">
                    <AlertCircle className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-slate-300 font-semibold mb-1">
                      Automatic Monthly Transfer
                    </p>
                    <p className="text-slate-400 text-xs">
                      Your trading profit wallet balance will automatically transfer to your Main Withdrawal Wallet on the 1st of every month. You can then withdraw funds from your Main Withdrawal Wallet.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pt-2 border-t border-slate-700/50">
                  <div className="p-2 bg-green-500/20 rounded-lg mt-0.5">
                    <Wallet className="w-4 h-4 text-green-400" />
                  </div>
                  <div>
                    <p className="text-slate-300 font-semibold mb-1">
                      Next Transfer Date
                    </p>
                    <p className="text-slate-400 text-xs">
                      Funds will be transferred on the 1st of next month
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TradingProfitWallet;



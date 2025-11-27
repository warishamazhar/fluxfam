import React, { useEffect, useState } from "react";
import {
  Wallet,
  Briefcase,
  AlertCircle,
  Info,
} from "lucide-react";
import { useSelector } from "react-redux";

const getMoneySymbol = () => "$";

const SalaryWallet = () => {
  const [walletBalance, setWalletBalance] = useState(0);

  // Get the salary wallet balance from Redux
  const reduxSalaryWallet = useSelector(
    (state) => state?.isLoggedUser?.data?.wallets?.salaryIncomeWallet
  ) || 0;

  // Set walletBalance when reduxSalaryWallet changes
  useEffect(() => {
    setWalletBalance(reduxSalaryWallet);
  }, [reduxSalaryWallet]);

  const formatAmount = (amt) => {
    return amt ? Number(amt).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) : "0.00";
  };

  return (
    <>
      <div className="max-w-2xl mx-auto">
        <div className="relative bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 border border-purple-800/30 rounded-3xl p-8 shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 via-transparent to-pink-600/5"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-500/10 via-transparent to-transparent rounded-full blur-3xl"></div>

          {/* Header */}
          <div className="relative flex items-center gap-4 mb-8">
            <div className="p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-2xl shadow-lg shadow-purple-500/10">
              <Briefcase className="w-8 h-8 text-purple-400" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white mb-1">
                Salary Income Wallet
              </h2>
              <p className="text-slate-400">
                Monthly salary income is added here
              </p>
            </div>
          </div>

          {/* Info Notice */}
          <div className="relative mb-8 p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl">
            <div className="flex items-center gap-3">
              <Info className="w-5 h-5 text-purple-400 flex-shrink-0" />
              <div>
                <span className="text-purple-300 font-semibold">
                  Automatic Transfer
                </span>
                <p className="text-purple-200/70 text-sm mt-1">
                  Transfers to Main Withdrawal Wallet on 1st of every month
                </p>
              </div>
            </div>
          </div>

          {/* Wallet Balance Card */}
          <div className="relative space-y-6 mb-8">
            {/* Available Balance */}
            <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-purple-500/20 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl">
                    <Wallet className="w-6 h-6 text-purple-400" />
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
                      Your salary income wallet balance will automatically transfer to your Main Withdrawal Wallet on the 1st of every month. You can then withdraw funds from your Main Withdrawal Wallet.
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

export default SalaryWallet;



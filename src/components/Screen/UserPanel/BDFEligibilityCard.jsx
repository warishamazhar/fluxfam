import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { CheckCircle, XCircle, Users, TrendingUp, Gift } from "lucide-react";
import { motion } from "framer-motion";

const BDFEligibilityCard = ({ activeDirectsCount }) => {
  const userInfo = useSelector((state) => state?.isLoggedUser?.data);
  const [activeDirects, setActiveDirects] = useState(0);

  useEffect(() => {
    // Get active direct referrals count from props, user info, or default to 0
    if (activeDirectsCount !== undefined) {
      setActiveDirects(activeDirectsCount);
    } else if (userInfo?.activeUsers !== undefined) {
      setActiveDirects(userInfo.activeUsers);
    } else {
      setActiveDirects(0);
    }
  }, [userInfo, activeDirectsCount]);

  const REQUIRED_ACTIVE_DIRECTS = 2;
  const BONUS_PERCENT = 10;
  const isEligible = activeDirects >= REQUIRED_ACTIVE_DIRECTS;
  const remaining = Math.max(0, REQUIRED_ACTIVE_DIRECTS - activeDirects);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 shadow-xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${
            isEligible 
              ? "from-green-500 to-emerald-600" 
              : "from-orange-500 to-amber-600"
          } flex items-center justify-center shadow-lg`}>
            <Gift className={`w-6 h-6 ${isEligible ? "text-white" : "text-white"}`} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">BDF Income Bonus</h3>
            <p className="text-slate-400 text-sm">10% Extra on AI Agent Earnings</p>
          </div>
        </div>
        {isEligible ? (
          <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-green-400 font-semibold">Unlocked</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 px-4 py-2 bg-orange-500/20 border border-orange-500/30 rounded-lg">
            <XCircle className="w-5 h-5 text-orange-400" />
            <span className="text-orange-400 font-semibold">Locked</span>
          </div>
        )}
      </div>

      {/* Progress Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-400" />
            <span className="text-slate-400 text-sm font-semibold">Active Direct Referrals</span>
          </div>
          <span className={`text-lg font-bold ${isEligible ? "text-green-400" : "text-orange-400"}`}>
            {activeDirects} / {REQUIRED_ACTIVE_DIRECTS}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((activeDirects / REQUIRED_ACTIVE_DIRECTS) * 100, 100)}%` }}
            transition={{ duration: 0.5 }}
            className={`h-full rounded-full ${
              isEligible 
                ? "bg-gradient-to-r from-green-500 to-emerald-500" 
                : "bg-gradient-to-r from-orange-500 to-amber-500"
            }`}
          />
        </div>

        {!isEligible && (
          <p className="text-slate-400 text-xs mt-2">
            {remaining} more active direct referral{remaining !== 1 ? 's' : ''} needed to unlock
          </p>
        )}
      </div>

      {/* Info Section */}
      <div className={`border rounded-lg p-4 ${
        isEligible 
          ? "bg-green-500/10 border-green-500/30" 
          : "bg-slate-800/50 border-slate-700"
      }`}>
        <div className="flex items-start gap-3">
          <TrendingUp className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
            isEligible ? "text-green-400" : "text-slate-400"
          }`} />
          <div>
            <h4 className={`font-semibold mb-1 ${
              isEligible ? "text-green-400" : "text-slate-300"
            }`}>
              {isEligible ? "Bonus Active!" : "How to Unlock"}
            </h4>
            <p className="text-slate-400 text-sm">
              {isEligible ? (
                <>
                  You're earning an extra <strong className="text-green-400">{BONUS_PERCENT}% bonus</strong> on all your AI Agent Sponsor Income. 
                  Every time you receive level income, you automatically get an additional {BONUS_PERCENT}% as BDF income!
                </>
              ) : (
                <>
                  Complete <strong className="text-orange-400">{REQUIRED_ACTIVE_DIRECTS} Direct Referrals</strong> to unlock an extra <strong>{BONUS_PERCENT}% bonus</strong> on your AI Agent earnings — reward yourself for helping fluxfam grow.
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Bonus Details */}
      {isEligible && (
        <div className="mt-4 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
          <h4 className="text-white font-semibold mb-2 text-sm">How It Works</h4>
          <ul className="space-y-1.5 text-slate-400 text-xs">
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>When you receive AI Agent Sponsor Income, you automatically get an extra {BONUS_PERCENT}% bonus</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>The bonus is credited as BDF (Business Development Fund) income</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>Applies to all levels of AI Agent Sponsor Income (L1-L5)</span>
            </li>
          </ul>
        </div>
      )}
    </motion.div>
  );
};

export default BDFEligibilityCard;


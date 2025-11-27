import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getRankRewardEligibility } from "../../../api/user.api";
import { setLoading } from "../../../redux/slices/loadingSlice";
import { CheckCircle, XCircle, Trophy, Target, Calendar, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const RankRewardEligibilityCard = () => {
  const dispatch = useDispatch();
  const [eligibilityData, setEligibilityData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchRankRewardEligibility();
  }, []);

  const fetchRankRewardEligibility = async () => {
    try {
      setIsLoading(true);
      const response = await getRankRewardEligibility();
      if (response?.success) {
        setEligibilityData(response?.data);
      }
    } catch (error) {
      console.error("Error fetching rank reward eligibility:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatAmount = (amount) => {
    return amount ? Number(amount).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) : "0.00";
  };

  if (isLoading) {
    return (
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 shadow-xl">
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-400"></div>
          <p className="text-slate-400 mt-2">Loading rank reward eligibility...</p>
        </div>
      </div>
    );
  }

  if (!eligibilityData) return null;

  const { teamBusiness, achievedSlabs, slabsByRank } = eligibilityData || {};
  
  // Add null checks
  if (!slabsByRank || typeof slabsByRank !== 'object') {
    return (
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 shadow-xl">
        <div className="text-center py-8">
          <p className="text-slate-400">No rank reward data available</p>
        </div>
      </div>
    );
  }

  const rankOrder = [
    "SILVER_ACHIEVER",
    "GOLD_LEADER",
    "PLATINUM_PIONEER",
    "DIAMOND_LEGEND",
    "CROWN_EMPEROR"
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 shadow-xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center shadow-lg">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Rank Reward Income</h3>
            <p className="text-slate-400 text-sm">10-Month Monthly Payouts</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-yellow-500/20 border border-yellow-500/30 rounded-lg">
          <TrendingUp className="w-5 h-5 text-yellow-400" />
          <span className="text-yellow-400 font-semibold">Active</span>
        </div>
      </div>

      {/* Current Team Business */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-400" />
            <span className="text-slate-400 text-sm font-semibold">Current Team Business</span>
          </div>
          <span className="text-lg font-bold text-yellow-400">
            ${formatAmount(teamBusiness)}
          </span>
        </div>
        
        {achievedSlabs.length > 0 && (
          <div className="mt-3 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-sm">Active Reward Slabs</span>
              <span className="text-yellow-400 font-bold text-lg">{achievedSlabs.length}</span>
            </div>
          </div>
        )}
      </div>

      {/* Rank Reward Slabs by Rank */}
      <div className="border-t border-slate-700 pt-6">
        <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-400" />
          Rank Reward Slabs
        </h4>
        <div className="space-y-6">
          {rankOrder.map((rankKey) => {
            const slabs = slabsByRank[rankKey] || [];
            if (slabs.length === 0) return null;

            return (
              <div key={rankKey} className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                <h5 className="text-base font-semibold text-white mb-3 capitalize">
                  {slabs[0]?.rankName || rankKey.replace(/_/g, " ")}
                </h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="text-left py-2 px-2 text-slate-400">Team Business</th>
                        <th className="text-center py-2 px-2 text-slate-400">Total Reward</th>
                        <th className="text-center py-2 px-2 text-slate-400">Monthly</th>
                        <th className="text-center py-2 px-2 text-slate-400">Progress</th>
                        <th className="text-center py-2 px-2 text-slate-400">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {slabs.map((slab, index) => (
                        <tr 
                          key={slab.key}
                          className={`border-b border-slate-800/50 ${
                            slab.isActive ? "bg-yellow-500/10" : slab.isCompleted ? "bg-green-500/10" : ""
                          }`}
                        >
                          <td className="py-2.5 px-2">
                            <span className="text-white font-semibold">
                              ${formatAmount(slab.teamBusinessTarget)}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-center">
                            <span className="text-yellow-400 font-bold">
                              ${formatAmount(slab.totalReward)}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-center">
                            <span className="text-slate-300">
                              ${formatAmount(slab.monthlyPayout)} × 10
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-center">
                            {slab.isAchieved ? (
                              <div className="flex flex-col items-center gap-1">
                                <span className="text-xs text-slate-400">
                                  {slab.paidMonths} / {slab.months} months
                                </span>
                                <div className="w-20 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-gradient-to-r from-yellow-500 to-orange-500"
                                    style={{ width: `${(slab.paidMonths / slab.months) * 100}%` }}
                                  />
                                </div>
                              </div>
                            ) : (
                              <span className="text-slate-500 text-xs">Not Started</span>
                            )}
                          </td>
                          <td className="py-2.5 px-2 text-center">
                            {slab.isCompleted ? (
                              <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">
                                <CheckCircle className="w-3 h-3" />
                                Completed
                              </span>
                            ) : slab.isActive ? (
                              <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-xs">
                                <Calendar className="w-3 h-3" />
                                Active ({slab.remainingMonths} left)
                              </span>
                            ) : slab.isAchieved ? (
                              <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs">
                                <Target className="w-3 h-3" />
                                Eligible
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-1 bg-slate-500/20 text-slate-400 rounded-full text-xs">
                                <XCircle className="w-3 h-3" />
                                Pending
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>

        {/* Info Note */}
        <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="text-blue-400 font-semibold mb-1">How It Works</h4>
              <ul className="space-y-1 text-blue-300/80 text-sm">
                <li>• Each rank has multiple reward slabs based on team business targets</li>
                <li>• When you achieve a team business target, you unlock that reward slab</li>
                <li>• Each reward is paid out over 10 months (monthly installments)</li>
                <li>• You can have multiple active reward slabs at the same time</li>
                <li>• Rewards are credited automatically on monthly closing</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RankRewardEligibilityCard;



import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getRoyaltyEligibility } from "../../../api/user.api";
import { setLoading } from "../../../redux/slices/loadingSlice";
import { CheckCircle, XCircle, TrendingUp, Crown, Target, Calendar } from "lucide-react";
import { motion } from "framer-motion";

const RoyaltyEligibilityCard = () => {
  const dispatch = useDispatch();
  const [eligibilityData, setEligibilityData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchRoyaltyEligibility();
  }, []);

  const fetchRoyaltyEligibility = async () => {
    try {
      setIsLoading(true);
      const response = await getRoyaltyEligibility();
      if (response?.success) {
        setEligibilityData(response?.data);
      }
    } catch (error) {
      console.error("Error fetching royalty eligibility:", error);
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
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-400"></div>
          <p className="text-slate-400 mt-2">Loading royalty eligibility...</p>
        </div>
      </div>
    );
  }

  if (!eligibilityData) return null;

  const { teamBusiness, currentPercent, eligible, nextSlab, allSlabs } = eligibilityData;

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
            eligible 
              ? "from-purple-500 to-pink-600" 
              : "from-slate-500 to-slate-600"
          } flex items-center justify-center shadow-lg`}>
            <Crown className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Royalty Club Income</h3>
            <p className="text-slate-400 text-sm">Monthly Closing on Team Business</p>
          </div>
        </div>
        {eligible ? (
          <div className="flex items-center gap-2 px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-lg">
            <CheckCircle className="w-5 h-5 text-purple-400" />
            <span className="text-purple-400 font-semibold">Active</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-500/20 border border-slate-500/30 rounded-lg">
            <XCircle className="w-5 h-5 text-slate-400" />
            <span className="text-slate-400 font-semibold">Not Eligible</span>
          </div>
        )}
      </div>

      {/* Current Team Business */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-400" />
            <span className="text-slate-400 text-sm font-semibold">Current Month Team Business</span>
          </div>
          <span className={`text-lg font-bold ${eligible ? "text-purple-400" : "text-slate-400"}`}>
            ${formatAmount(teamBusiness)}
          </span>
        </div>
        
        {currentPercent > 0 && (
          <div className="mt-3 p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-sm">Current Commission Rate</span>
              <span className="text-purple-400 font-bold text-lg">{currentPercent}%</span>
            </div>
            <div className="mt-2">
              <span className="text-slate-300 text-sm">
                Estimated Royalty: <strong className="text-purple-400">${formatAmount((teamBusiness * currentPercent) / 100)}</strong>
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Royalty Slabs Table */}
      <div className="border-t border-slate-700 pt-6">
        <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-purple-400" />
          Royalty Club Slabs
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-2 px-3 text-slate-400">Team Business</th>
                <th className="text-center py-2 px-3 text-slate-400">Commission</th>
                <th className="text-center py-2 px-3 text-slate-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {allSlabs.map((slab, index) => (
                <tr 
                  key={index}
                  className={`border-b border-slate-800 ${
                    slab.achieved ? "bg-purple-500/10" : ""
                  }`}
                >
                  <td className="py-2.5 px-3">
                    <span className="text-white font-semibold">
                      ${formatAmount(slab.minTeamBusiness)}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <span className={`font-bold ${
                      slab.achieved ? "text-purple-400" : "text-slate-400"
                    }`}>
                      {slab.percent}%
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {slab.achieved ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">
                        <CheckCircle className="w-3 h-3" />
                        Achieved
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-slate-500/20 text-slate-400 rounded-full text-xs">
                        <Target className="w-3 h-3" />
                        Pending
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Next Slab Info */}
        {nextSlab && (
          <div className="mt-4 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="text-orange-400 font-semibold mb-1">Next Slab</h4>
                <p className="text-slate-400 text-sm">
                  Reach <strong className="text-orange-400">${formatAmount(nextSlab.minTeamIncome)}</strong> team business to unlock <strong>{nextSlab.percent}%</strong> commission.
                </p>
                {teamBusiness > 0 && (
                  <p className="text-slate-500 text-xs mt-1">
                    You need ${formatAmount(nextSlab.minTeamIncome - teamBusiness)} more to reach the next slab.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Info Note */}
        <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
          <p className="text-blue-400 text-xs">
            <strong>Note:</strong> Royalty income is calculated on monthly closing of your team business (deposits/investments made by your team members in the current month).
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default RoyaltyEligibilityCard;



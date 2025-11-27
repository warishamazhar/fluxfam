import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getSalaryEligibility } from "../../../api/user.api";
import { setLoading } from "../../../redux/slices/loadingSlice";
import { CheckCircle, XCircle, Users, DollarSign, Calendar, Gift } from "lucide-react";
import { motion } from "framer-motion";

const SalaryIncomeCard = () => {
  const dispatch = useDispatch();
  const [eligibilityData, setEligibilityData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchSalaryEligibility();
  }, []);

  const fetchSalaryEligibility = async () => {
    try {
      setIsLoading(true);
      const response = await getSalaryEligibility();
      if (response?.success) {
        setEligibilityData(response?.data);
      }
    } catch (error) {
      console.error("Error fetching salary eligibility:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getRankDisplayName = (rankKey) => {
    const rankNames = {
      RISING_STAR: "Rising Star",
      SILVER_ACHIEVER: "Silver Achiever",
      GOLD_LEADER: "Gold Leader",
      PLATINUM_PIONEER: "Platinum Pioneer",
      DIAMOND_LEGEND: "Diamond Legend",
      CROWN_EMPEROR: "Crown Emperor"
    };
    return rankNames[rankKey] || rankKey;
  };

  const getRankColor = (rankKey) => {
    const colors = {
      GOLD_LEADER: "from-yellow-400 to-yellow-600",
      PLATINUM_PIONEER: "from-cyan-400 to-cyan-600",
      DIAMOND_LEGEND: "from-blue-400 to-blue-600",
      CROWN_EMPEROR: "from-purple-500 to-pink-600"
    };
    return colors[rankKey] || "from-gray-500 to-gray-600";
  };

  const getRankIcon = (rankKey) => {
    const icons = {
      GOLD_LEADER: "🥇",
      PLATINUM_PIONEER: "💎",
      DIAMOND_LEGEND: "💠",
      CROWN_EMPEROR: "👑"
    };
    return icons[rankKey] || "⭐";
  };

  if (isLoading) {
    return (
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 shadow-xl">
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-400"></div>
          <p className="text-slate-400 mt-2">Loading salary eligibility...</p>
        </div>
      </div>
    );
  }

  if (!eligibilityData) return null;

  const { eligible, userRank, teamA, teamB, teamC, salaryAmounts, reason } = eligibilityData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 shadow-xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${getRankColor(userRank)} flex items-center justify-center text-2xl shadow-lg`}>
            {getRankIcon(userRank)}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Salary Income Eligibility</h3>
            <p className="text-slate-400 text-sm">Your Rank: {getRankDisplayName(userRank)}</p>
          </div>
        </div>
        {eligible ? (
          <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-green-400 font-semibold">Eligible</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 px-4 py-2 bg-red-500/20 border border-red-500/30 rounded-lg">
            <XCircle className="w-5 h-5 text-red-400" />
            <span className="text-red-400 font-semibold">Not Eligible</span>
          </div>
        )}
      </div>

      {/* Team Ranks Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Team A */}
        <div className={`bg-slate-900/50 rounded-lg p-4 border ${teamA?.rank === userRank ? 'border-green-500/50' : 'border-slate-700'}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm font-semibold">Team A</span>
            {teamA?.rank === userRank ? (
              <CheckCircle className="w-5 h-5 text-green-400" />
            ) : (
              <XCircle className="w-5 h-5 text-red-400" />
            )}
          </div>
          <p className="text-white font-bold text-lg">{getRankDisplayName(teamA?.rank || "N/A")}</p>
          <p className="text-slate-500 text-xs mt-1">Leader: {teamA?.leader || "N/A"}</p>
        </div>

        {/* Team B */}
        <div className={`bg-slate-900/50 rounded-lg p-4 border ${teamB?.rank === userRank ? 'border-green-500/50' : 'border-slate-700'}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm font-semibold">Team B</span>
            {teamB?.rank === userRank ? (
              <CheckCircle className="w-5 h-5 text-green-400" />
            ) : (
              <XCircle className="w-5 h-5 text-red-400" />
            )}
          </div>
          <p className="text-white font-bold text-lg">{getRankDisplayName(teamB?.rank || "N/A")}</p>
          <p className="text-slate-500 text-xs mt-1">Leader: {teamB?.leader || "N/A"}</p>
        </div>

        {/* Team C */}
        <div className={`bg-slate-900/50 rounded-lg p-4 border ${teamC?.rank === userRank ? 'border-green-500/50' : 'border-slate-700'}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm font-semibold">Team C</span>
            {teamC?.rank === userRank ? (
              <CheckCircle className="w-5 h-5 text-green-400" />
            ) : (
              <XCircle className="w-5 h-5 text-red-400" />
            )}
          </div>
          <p className="text-white font-bold text-lg">{getRankDisplayName(teamC?.rank || "N/A")}</p>
          <p className="text-slate-500 text-xs mt-1">Leader: {teamC?.leader || "N/A"}</p>
        </div>
      </div>

      {/* Eligibility Message */}
      {!eligible && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-6">
          <p className="text-red-400 text-sm">
            <strong>Reason:</strong> {reason}
          </p>
          <p className="text-slate-400 text-xs mt-2">
            To qualify for salary income, all three teams (A, B, C) must have the same rank as you.
          </p>
        </div>
      )}

      {/* Salary Amounts */}
      {salaryAmounts && (
        <div className="border-t border-slate-700 pt-6">
          <h4 className="text-lg font-semibold text-white mb-4">Salary Income Amounts</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Daily Salary */}
            <div className="bg-gradient-to-br from-blue-900/50 to-blue-800/50 rounded-lg p-4 border border-blue-700/50">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-blue-400" />
                <span className="text-slate-400 text-sm font-semibold">Daily Salary</span>
              </div>
              <p className="text-white font-bold text-2xl">${salaryAmounts.daily}</p>
              <p className="text-slate-500 text-xs mt-1">Paid daily when eligible</p>
            </div>

            {/* Monthly Salary */}
            <div className="bg-gradient-to-br from-purple-900/50 to-purple-800/50 rounded-lg p-4 border border-purple-700/50">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-purple-400" />
                <span className="text-slate-400 text-sm font-semibold">Monthly Salary</span>
              </div>
              <p className="text-white font-bold text-2xl">${salaryAmounts.monthly}</p>
              <p className="text-slate-500 text-xs mt-1">Paid monthly when eligible</p>
            </div>

            {/* One Time Reward */}
            <div className="bg-gradient-to-br from-yellow-900/50 to-yellow-800/50 rounded-lg p-4 border border-yellow-700/50">
              <div className="flex items-center gap-2 mb-2">
                <Gift className="w-5 h-5 text-yellow-400" />
                <span className="text-slate-400 text-sm font-semibold">One Time Reward</span>
              </div>
              <p className="text-white font-bold text-2xl">${salaryAmounts.oneTime}</p>
              <p className="text-slate-500 text-xs mt-1">Paid once when condition met</p>
            </div>
          </div>
        </div>
      )}

      {/* Info Table */}
      <div className="mt-6 border-t border-slate-700 pt-6">
        <h4 className="text-lg font-semibold text-white mb-4">Salary Income Rules</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-2 px-3 text-slate-400">Rank</th>
                <th className="text-center py-2 px-3 text-slate-400">Daily</th>
                <th className="text-center py-2 px-3 text-slate-400">Monthly</th>
                <th className="text-center py-2 px-3 text-slate-400">One Time</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-800">
                <td className="py-2 px-3 text-white font-semibold">Gold Leader</td>
                <td className="py-2 px-3 text-center text-green-400">$10</td>
                <td className="py-2 px-3 text-center text-green-400">$300</td>
                <td className="py-2 px-3 text-center text-green-400">$200</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-2 px-3 text-white font-semibold">Platinum Pioneer</td>
                <td className="py-2 px-3 text-center text-green-400">$15</td>
                <td className="py-2 px-3 text-center text-green-400">$450</td>
                <td className="py-2 px-3 text-center text-green-400">$400</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-2 px-3 text-white font-semibold">Diamond Legend</td>
                <td className="py-2 px-3 text-center text-green-400">$20</td>
                <td className="py-2 px-3 text-center text-green-400">$600</td>
                <td className="py-2 px-3 text-center text-green-400">$600</td>
              </tr>
              <tr>
                <td className="py-2 px-3 text-white font-semibold">Crown Emperor</td>
                <td className="py-2 px-3 text-center text-green-400">$50</td>
                <td className="py-2 px-3 text-center text-green-400">$1,500</td>
                <td className="py-2 px-3 text-center text-green-400">$1,000</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-slate-400 text-xs mt-4">
          <strong>Note:</strong> Salary income is only distributed when your rank matches all three teams (A, B, C).
        </p>
      </div>
    </motion.div>
  );
};

export default SalaryIncomeCard;



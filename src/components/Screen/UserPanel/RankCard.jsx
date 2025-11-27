import React, { useEffect, useState } from "react";
import { getUserRank } from "../../../api/user.api";
import { setLoading } from "../../../redux/slices/loadingSlice";
import { useDispatch } from "react-redux";
import { Trophy, TrendingUp, Users, DollarSign, Target } from "lucide-react";

const RankCard = () => {
  const dispatch = useDispatch();
  const [rankInfo, setRankInfo] = useState(null);

  const fetchRankInfo = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getUserRank();
      if (response?.success) {
        setRankInfo(response?.data);
      }
    } catch (error) {
      console.error("Error fetching rank info:", error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchRankInfo();
  }, []);

  if (!rankInfo) return null;

  const { currentRank, nextRank } = rankInfo || {};

  // Add null checks and default values
  if (!currentRank || !currentRank.rankKey) {
    return (
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 shadow-xl">
        <div className="text-center py-8">
          <p className="text-slate-400">No rank information available</p>
        </div>
      </div>
    );
  }

  const getRankColor = (rankKey) => {
    if (!rankKey) return "from-gray-500 to-gray-600";
    const colors = {
      RISING_STAR: "from-gray-500 to-gray-600",
      SILVER_ACHIEVER: "from-slate-400 to-slate-500",
      GOLD_LEADER: "from-yellow-400 to-yellow-600",
      PLATINUM_PIONEER: "from-cyan-400 to-cyan-600",
      DIAMOND_LEGEND: "from-blue-400 to-blue-600",
      CROWN_EMPEROR: "from-purple-500 to-pink-600"
    };
    return colors[rankKey] || "from-gray-500 to-gray-600";
  };

  const getRankIcon = (rankKey) => {
    if (!rankKey) return "⭐";
    const icons = {
      RISING_STAR: "⭐",
      SILVER_ACHIEVER: "🥈",
      GOLD_LEADER: "🥇",
      PLATINUM_PIONEER: "💎",
      DIAMOND_LEGEND: "💠",
      CROWN_EMPEROR: "👑"
    };
    return icons[rankKey] || "⭐";
  };

  const currentRankKey = currentRank?.rankKey || "RISING_STAR";
  const currentRankName = currentRank?.rankName || "No Rank";
  const currentRankInvestment = currentRank?.investment || 0;
  const currentRankActiveAMembers = currentRank?.activeAMembers || 0;
  const currentRankActiveBCDEMembers = currentRank?.activeBCDEMembers || 0;
  const currentRankTotalTeamMembers = currentRank?.totalTeamMembers || 0;
  const currentRankRequirements = currentRank?.requirements || {
    investment: 0,
    activeAMembers: 0,
    activeBCDEMembers: 0,
    totalTeamMembers: 0
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${getRankColor(currentRankKey)} flex items-center justify-center text-3xl shadow-lg`}>
            {getRankIcon(currentRankKey)}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">{currentRankName}</h3>
            <p className="text-slate-400 text-sm">Current Rank</p>
          </div>
        </div>
        <Trophy className="w-8 h-8 text-yellow-400" />
      </div>

      {/* Current Rank Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-green-400" />
            <span className="text-slate-400 text-xs">Investment</span>
          </div>
          <p className="text-white font-bold text-lg">${Number(currentRankInvestment).toFixed(2)}</p>
          <p className="text-slate-500 text-xs">Required: ${currentRankRequirements.investment || 0}</p>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-blue-400" />
            <span className="text-slate-400 text-xs">Team A Active</span>
          </div>
          <p className="text-white font-bold text-lg">{currentRankActiveAMembers}</p>
          <p className="text-slate-500 text-xs">Required: {currentRankRequirements.activeAMembers || 0}</p>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-purple-400" />
            <span className="text-slate-400 text-xs">Team B/C/D/E Active</span>
          </div>
          <p className="text-white font-bold text-lg">{currentRankActiveBCDEMembers}</p>
          <p className="text-slate-500 text-xs">Required: {currentRankRequirements.activeBCDEMembers || 0}</p>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-cyan-400" />
            <span className="text-slate-400 text-xs">Total Team</span>
          </div>
          <p className="text-white font-bold text-lg">{currentRankTotalTeamMembers}</p>
          <p className="text-slate-500 text-xs">Required: {currentRankRequirements.totalTeamMembers || 0}</p>
        </div>
      </div>

      {/* Next Rank Progress */}
      {nextRank && nextRank.rankKey && (
        <div className="border-t border-slate-700 pt-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-yellow-400" />
              <h4 className="text-lg font-semibold text-white">Next Rank: {nextRank.rankName || "N/A"}</h4>
            </div>
            <span className="text-slate-400 text-sm">{getRankIcon(nextRank.rankKey)}</span>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Investment</span>
                <span>{Math.round(nextRank?.progress?.investment || 0)}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all"
                  style={{ width: `${Math.min(100, Math.max(0, nextRank?.progress?.investment || 0))}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Active A Members</span>
                <span>{Math.round(nextRank?.progress?.activeAMembers || 0)}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${Math.min(100, Math.max(0, nextRank?.progress?.activeAMembers || 0))}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Active B/C/D/E Members</span>
                <span>{Math.round(nextRank?.progress?.activeBCDEMembers || 0)}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all"
                  style={{ width: `${Math.min(100, Math.max(0, nextRank?.progress?.activeBCDEMembers || 0))}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Total Team Members</span>
                <span>{Math.round(nextRank?.progress?.totalTeamMembers || 0)}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-cyan-600 h-2 rounded-full transition-all"
                  style={{ width: `${Math.min(100, Math.max(0, nextRank?.progress?.totalTeamMembers || 0))}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-slate-900/50 rounded-lg border border-slate-700">
            <p className="text-slate-400 text-xs mb-2">Requirements for {nextRank?.rankName || "Next Rank"}:</p>
            <ul className="text-slate-300 text-xs space-y-1">
              <li>• Investment: ${nextRank?.requirements?.investment || 0}</li>
              <li>• Active A Members: {nextRank?.requirements?.activeAMembers || 0}</li>
              <li>• Active B/C/D/E Members: {nextRank?.requirements?.activeBCDEMembers || 0}</li>
              <li>• Total Team Members: {nextRank?.requirements?.totalTeamMembers || 0}</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default RankCard;



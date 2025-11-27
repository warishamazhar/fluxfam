import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { setLoading } from "../../../redux/slices/loadingSlice";
import { getMyAiAgents } from "../../../api/user.api";
import { useNavigate } from "react-router-dom";
import { AuthenticatedUserRouters } from "../../../constants/routes";
import { Bot, TrendingUp, Calendar, DollarSign, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const MyAiAgentsCard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [myAgents, setMyAgents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchMyAgents();
  }, []);

  const fetchMyAgents = async () => {
    try {
      setIsLoading(true);
      const response = await getMyAiAgents();
      if (response?.success) {
        setMyAgents(response?.data || []);
      } else {
        setMyAgents([]);
      }
    } catch (error) {
      console.error("Failed to fetch AI Agents:", error);
      setMyAgents([]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatAmount = (amount) => {
    return amount ? Number(amount).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) : "0.00";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 border border-blue-800/30 rounded-xl sm:rounded-2xl lg:rounded-3xl p-3 sm:p-4 md:p-5 lg:p-6 shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 overflow-hidden min-h-[90px] sm:min-h-[100px] md:min-h-[110px] flex items-center"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-transparent to-cyan-600/5"></div>
      <div className="absolute top-0 right-0 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-gradient-to-l from-purple-500/10 via-transparent to-transparent rounded-full blur-3xl"></div>

      {isLoading ? (
        <div className="relative w-full flex items-center justify-center">
          <div className="inline-block animate-spin rounded-full h-5 w-5 sm:h-6 sm:w-6 border-b-2 border-purple-400"></div>
          <p className="text-slate-400 ml-2 text-xs sm:text-sm hidden sm:inline">Loading...</p>
        </div>
      ) : myAgents.length > 0 ? (
        <div className="relative w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 md:gap-6">
          {/* Left Section - Icon & Title */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4 flex-shrink-0 w-full sm:w-auto">
            <div className="p-1.5 sm:p-2 md:p-2.5 lg:p-3 bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/30 rounded-lg sm:rounded-xl shadow-lg shadow-purple-500/10 flex-shrink-0">
              <Bot className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-purple-400" />
            </div>
            <div className="min-w-0 flex-1 sm:flex-initial">
              <h2 className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-bold text-white truncate">
                My AI Agents
              </h2>
              <p className="text-[10px] sm:text-xs md:text-sm text-slate-400 truncate">
                {myAgents.length} Agent{myAgents.length > 1 ? 's' : ''}
              </p>
            </div>
          </div>

          {/* Middle Section - Total AI Purchased Amount (Visible on all devices) */}
          <div className="flex sm:hidden items-center gap-2 w-full sm:w-auto">
            <div className="flex-1 text-left sm:text-center">
              <p className="text-[10px] text-slate-400 mb-0.5">Total AI Purchased Amount</p>
              <p className="text-xs sm:text-sm md:text-base font-bold text-white">
                ${formatAmount(
                  myAgents.reduce((sum, agent) => 
                    sum + Number(agent?.purchaseAmount || agent?.amount || 0), 0
                  )
                )}
              </p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-3 md:gap-4 lg:gap-6 flex-1 justify-center">
            <div className="text-center">
              <p className="text-[10px] sm:text-xs md:text-sm text-slate-400 mb-0.5">Total AI Purchased Amount</p>
              <p className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-white">
                ${formatAmount(
                  myAgents.reduce((sum, agent) => 
                    sum + Number(agent?.purchaseAmount || agent?.amount || 0), 0
                  )
                )}
              </p>
            </div>
          </div>

          {/* Right Section - View All Button */}
          <div className="flex-shrink-0 w-full sm:w-auto">
            <motion.button
              onClick={() => navigate(AuthenticatedUserRouters.MY_AI_AGENTS)}
              className="w-full sm:w-auto px-3 py-1.5 sm:px-3 sm:py-1.5 md:px-4 md:py-2 lg:px-5 lg:py-2.5 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 border border-purple-500/30 rounded-lg sm:rounded-xl transition-colors flex items-center justify-center gap-1.5 sm:gap-1.5 text-[10px] sm:text-xs md:text-sm font-semibold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="hidden sm:inline">View All</span>
              <span className="sm:hidden">View All</span>
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
            </motion.button>
          </div>
        </div>
      ) : (
        <div className="relative w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4 flex-1 min-w-0 w-full sm:w-auto">
            <div className="p-1.5 sm:p-2 md:p-2.5 lg:p-3 bg-slate-800/50 rounded-lg sm:rounded-xl flex-shrink-0">
              <Bot className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-slate-500" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-white truncate">
                My AI Agents
              </h2>
              <p className="text-[10px] sm:text-xs md:text-sm text-slate-400 truncate">
                No agents purchased
              </p>
            </div>
          </div>
          <motion.button
            onClick={() => navigate(AuthenticatedUserRouters.BUY_AI_AGENT)}
            className="w-full sm:w-auto px-3 py-1.5 sm:px-3 sm:py-1.5 md:px-4 md:py-2 lg:px-5 lg:py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg sm:rounded-xl text-[10px] sm:text-xs md:text-sm lg:text-base font-semibold hover:from-purple-500 hover:to-blue-500 transition-all flex-shrink-0 flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="hidden sm:inline">Buy AI Agent</span>
            <span className="sm:hidden">Buy AI Agent</span>
          </motion.button>
        </div>
      )}
    </motion.div>
  );
};

export default MyAiAgentsCard;


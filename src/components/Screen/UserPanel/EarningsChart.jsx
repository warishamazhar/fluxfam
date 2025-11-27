import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { getMoneySymbol } from "../../../utils/additionalFunc";
import { setLoading } from "../../../redux/slices/loadingSlice";
import { getIncomeWeakData } from "../../../api/user.api";
import { TrendingUp, Sparkles, Zap, Activity } from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const EarningsChart = () => {
  const dispatch = useDispatch();
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [],
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchIncomeWeekTotal = async () => {
      try {
        dispatch(setLoading(true));
        setIsLoading(true);
        const response = await getIncomeWeakData();

        const rawData = response?.data || [];
        const labels = rawData.map((item) => item.date);
        const dataPoints = rawData.map((item) =>
          parseFloat(item.count.toFixed(2))
        );

        setChartData({
          labels,
          datasets: [
            {
              label: `Earnings (${getMoneySymbol()})`,
              data: dataPoints,
              borderColor: "#22d3ee",
              backgroundColor: (context) => {
                const ctx = context.chart.ctx;
                const gradient = ctx.createLinearGradient(0, 0, 0, 300);
                gradient.addColorStop(0, "rgba(34, 211, 238, 0.4)");
                gradient.addColorStop(0.7, "rgba(34, 211, 238, 0.1)");
                gradient.addColorStop(1, "rgba(34, 211, 238, 0)");
                return gradient;
              },
              tension: 0.4,
              fill: true,
              pointBackgroundColor: "#22d3ee",
              pointBorderColor: "#0f172a",
              pointBorderWidth: 2,
              pointHoverRadius: 8,
              pointRadius: 4,
              borderWidth: 3,
            },
          ],
        });
      } catch (err) {
        console.error("Error fetching weekly income data:", err);
      } finally {
        dispatch(setLoading(false));
        setIsLoading(false);
      }
    };

    fetchIncomeWeekTotal();
  }, [dispatch]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { 
        display: false 
      },
      tooltip: {
        backgroundColor: "rgba(15, 23, 42, 0.9)",
        titleColor: "#22d3ee",
        bodyColor: "#e2e8f0",
        borderColor: "#22d3ee",
        borderWidth: 1,
        cornerRadius: 12,
        displayColors: false,
        callbacks: {
          label: function(context) {
            return `Earnings: ${getMoneySymbol()}${context.parsed.y}`;
          }
        }
      },
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
    scales: {
      x: {
        grid: { 
          color: "rgba(34, 211, 238, 0.1)",
          drawTicks: false,
        },
        ticks: { 
          color: "#94a3b8",
          font: {
            family: "'JetBrains Mono', monospace",
            size: 11
          }
        },
        border: {
          color: "rgba(34, 211, 238, 0.3)",
        }
      },
      y: {
        grid: { 
          color: "rgba(34, 211, 238, 0.1)",
          drawTicks: false,
        },
        ticks: {
          color: "#94a3b8",
          font: {
            family: "'JetBrains Mono', monospace",
            size: 11
          },
          callback: function (value) {
            return getMoneySymbol() + value;
          },
        },
        border: {
          color: "rgba(34, 211, 238, 0.3)",
        }
      },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const chartVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.3,
        duration: 0.8
      }
    }
  };

  return (
    <motion.div 
      className="relative"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Cyber Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-purple-500/5 to-blue-400/10 rounded-2xl blur-xl" />
      
      <div className="relative bg-gradient-to-br from-gray-900/80 via-slate-900/70 to-gray-800/80 backdrop-blur-2xl border border-cyan-400/20 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header Section */}
        <motion.div 
          className="border-b border-cyan-400/20 bg-gradient-to-r from-cyan-400/5 to-purple-500/5 p-5 sm:p-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div className="p-3 rounded-xl bg-teal-500/20 border border-teal-400/30 flex-shrink-0">
                <TrendingUp className="w-6 h-6 text-teal-400" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight mb-1.5 leading-tight">
                  EARNINGS OVERVIEW
                </h2>
                <p className="text-cyan-300/70 text-xs sm:text-sm leading-snug">
                  Real-time profit trajectory analysis
                </p>
              </div>
            </div>

            {/* Live Indicator */}
            <motion.div 
              className="flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-400/40 rounded-lg backdrop-blur-sm flex-shrink-0"
              animate={{ 
                boxShadow: ["0 0 0px rgba(34, 197, 94, 0.3)", "0 0 15px rgba(34, 197, 94, 0.5)", "0 0 0px rgba(34, 197, 94, 0.3)"]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                <div className="w-2 h-2 bg-green-400 rounded-full" />
              </motion.div>
              <span className="text-green-400 font-semibold text-sm uppercase tracking-wide">LIVE</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Chart Container */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div 
                key="loading"
                className="h-80 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="text-center">
                  <motion.div
                    animate={{ 
                      rotate: 360,
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      rotate: {
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear"
                      },
                      scale: {
                        duration: 1.5,
                        repeat: Infinity,
                        repeatType: "reverse"
                      }
                    }}
                  >
                    <Activity className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                  </motion.div>
                  <p className="text-cyan-300/60 font-mono text-sm">
                    LOADING QUANTUM DATA...
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="chart"
                className="h-80 relative"
                variants={chartVariants}
                initial="hidden"
                animate="visible"
              >
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-transparent to-purple-500" />
                </div>

                <Line data={chartData} options={options} />

                {/* Floating Particles */}
                <motion.div 
                  className="absolute top-4 right-4 opacity-0"
                  animate={{
                    y: [0, -10, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: 1
                  }}
                >
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </motion.div>
                <motion.div 
                  className="absolute bottom-4 left-4 opacity-0"
                  animate={{
                    y: [0, 10, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: 2
                  }}
                >
                  <Zap className="w-3 h-3 text-purple-400" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <motion.div 
          className="border-t border-cyan-400/20 bg-gradient-to-r from-cyan-400/5 to-purple-500/5 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex justify-between items-center text-xs text-cyan-300/40 font-mono">
            <motion.span
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              AI-POWERED ANALYTICS
            </motion.span>
            <motion.span
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            >
              QUANTUM PROCESSED
            </motion.span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default EarningsChart;
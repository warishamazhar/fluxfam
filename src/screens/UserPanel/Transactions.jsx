/* eslint-disable react/prop-types */
import { motion } from "framer-motion";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { NumberFormatCommas } from "../../utils/FormatText";
import { CheckCircle, XCircle, Clock, TrendingUp, TrendingDown } from "lucide-react";

const Transactions = ({ history }) => {
  const columns = [
    {
      header: "Transaction ID",
      accessor: "id",
      cell: (row) => (
        <motion.span 
          className="font-mono font-medium text-cyan-300 tracking-wide"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          {row?._id?.slice(-8).toUpperCase()}
        </motion.span>
      ),
    },
    {
      header: "Type",
      accessor: "type",
      cell: (row) => {
        // Check if it's an AI Agent purchase by hash pattern
        const isAiAgentPurchase = row?.hash && (
          row.hash.startsWith("AI-AGENT-") || 
          row.hash.includes("AI-AGENT")
        );
        return (
          <motion.span 
            className="text-cyan-100/80 font-medium capitalize"
            whileHover={{ scale: 1.05 }}
          >
            {isAiAgentPurchase ? "AI Agent Purchase" : row?.type || "N/A"}
          </motion.span>
        );
      },
    },
    {
      header: "Amount",
      accessor: "amount",
      cell: (row) => {
        const isInvestment = row?.type === "investment";
        return (
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            {isInvestment ? (
              <TrendingUp className="w-4 h-4 text-green-400" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-400" />
            )}
            <span className={`font-bold ${isInvestment ? 'text-green-400' : 'text-red-400'}`}>
              <NumberFormatCommas value={isInvestment ? row?.amount : row?.investment} />
            </span>
          </motion.div>
        );
      },
    },
    {
      header: "Date",
      accessor: "date",
      cell: (row) => (
        <motion.span 
          className="text-cyan-100/60 font-light font-mono text-sm"
          whileHover={{ scale: 1.02 }}
        >
          {new Date(row?.createdAt)?.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </motion.span>
      ),
    },
    {
      header: "Status",
      accessor: "status",
      className: "text-center",
      cell: (row) => {
        const statusConfig = {
          "Processing": {
            icon: Clock,
            color: "text-yellow-400",
            bg: "bg-yellow-400/10",
            border: "border-yellow-400/30",
            glow: "shadow-yellow-400/20"
          },
          "Cancelled": {
            icon: XCircle,
            color: "text-red-400",
            bg: "bg-red-400/10",
            border: "border-red-400/30",
            glow: "shadow-red-400/20"
          },
          "Completed": {
            icon: CheckCircle,
            color: "text-green-400",
            bg: "bg-green-400/10",
            border: "border-green-400/30",
            glow: "shadow-green-400/20"
          }
        };

        const config = statusConfig[row.status] || statusConfig.Completed;
        const IconComponent = config.icon;

        return (
          <motion.span 
            className={`
              px-3 py-2 text-xs font-semibold rounded-full border backdrop-blur-sm
              ${config.color} ${config.bg} ${config.border} ${config.glow}
              transition-all duration-300 hover:shadow-lg
            `}
            whileHover={{ 
              scale: 1.1,
              y: -2
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div 
              className="flex items-center gap-2"
              initial={{ opacity: 0.8 }}
              whileHover={{ opacity: 1 }}
            >
              <motion.div
                animate={row.status === "Processing" ? {
                  rotate: [0, 10, 0],
                } : {}}
                transition={row.status === "Processing" ? {
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse"
                } : {}}
              >
                <IconComponent className="w-3 h-3" />
              </motion.div>
              {row.status}
            </motion.div>
          </motion.span>
        );
      },
    },
  ];

  const tableVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300
      }
    }
  };

  return (
    <motion.div
      variants={tableVariants}
      initial="hidden"
      animate="visible"
      className="relative"
    >
      {/* Cyber Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-purple-500/3 to-blue-400/5 rounded-2xl blur-xl" />
      
      <div className="relative bg-gradient-to-br from-gray-900/80 via-slate-900/70 to-gray-800/80 backdrop-blur-2xl border border-cyan-400/20 rounded-2xl shadow-2xl overflow-hidden">
        {/* Animated Header */}
        <motion.div 
          className="border-b border-cyan-400/20 bg-gradient-to-r from-cyan-400/5 to-purple-500/5 p-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3">
            <motion.div
              className="w-2 h-8 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full"
              animate={{
                scaleY: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
            <h2 className="text-2xl font-black text-white tracking-tight">
              TRANSACTIONS
            </h2>
            <motion.span 
              className="text-xs font-mono text-cyan-400/60 bg-cyan-400/10 px-2 py-1 rounded border border-cyan-400/20"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              LIVE
            </motion.span>
          </div>
          <p className="text-cyan-300/60 text-sm font-light mt-2 font-mono">
            Real-time transaction monitoring system
          </p>
        </motion.div>

        {/* Data Table with Enhanced Styling */}
        <motion.div
          variants={tableVariants}
          initial="hidden"
          animate="visible"
        >
          <DataTable
            title=""
            columns={columns}
            data={history}
            pageSize={10}
            rowVariants={rowVariants}
            className="cyber-luxury-table"
          />
        </motion.div>

        {/* Animated Footer */}
        <motion.div 
          className="border-t border-cyan-400/20 bg-gradient-to-r from-cyan-400/5 to-purple-500/5 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex justify-between items-center text-xs text-cyan-300/40 font-mono">
            <motion.span
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              QUANTUM SECURED
            </motion.span>
            <motion.span
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              ENCRYPTED TRANSMISSION
            </motion.span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Transactions;
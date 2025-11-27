import React, { useEffect, useState } from "react";
import { setLoading } from "../../redux/slices/loadingSlice";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { NumberFormatCommas } from "../../utils/FormatText";
import { useLocation } from "react-router-dom";
import { isToday } from "../../utils/helper";
import { getAllInvestmentHistory } from "../../api/user.api";

const InvestmentHistoryPage = () => {
  const [allTransactions, setAllTransactions] = useState([]);
  const dispatch = useDispatch();
  const location = useLocation();
  const data = location?.state;
  const fetchAllTransactions = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getAllInvestmentHistory();
      console.log("📊 Investment History API Response:", response);
      if(response?.success){
        const historyData = response?.data?.history || response?.data || [];
        console.log("📊 Investment History Data:", historyData);
        console.log("📊 History Length:", Array.isArray(historyData) ? historyData.length : 0);
        setAllTransactions(Array.isArray(historyData) ? historyData : []);
      } else {
        console.error("❌ Investment History API Error:", response);
        toast.error(response?.message || "Something went wrong");
        setAllTransactions([]);
      }
    } catch (err) {
      console.error("❌ Investment History Fetch Error:", err);
      toast.error("Failed to fetch investment history");
      setAllTransactions([]);
    } finally {
      dispatch(setLoading(false));
    }
  };
  useEffect(() => {
    fetchAllTransactions();
  }, []);

  const filteredIncomeHistory =
  data === "today"
    ? allTransactions.filter((item) => isToday(new Date(item.createdAt)))
    : allTransactions;

  const columns = [
    {
      header: "Transaction ID",
      accessor: "id",
      cell: (row) => <span className="font-medium text-white">{row?.id || row?._id || "N/A"}</span>,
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
          <span className="text-slate-300">
            {isAiAgentPurchase ? "AI Agent Purchase" : row?.type || "N/A"}
          </span>
        );
      },
    },
    {
      header: "Amount",
      accessor: "amount",
      cell: (row) => {
        // Investment transactions use 'investment' field, not 'amount'
        const amount = row?.investment || row?.amount || 0;
        const numericAmount = Number(amount) || 0;
        return (
          <span className="font-semibold text-green-400">
            $<NumberFormatCommas value={numericAmount} decimalScale={2} />
          </span>
        );
      },
    },

    {
      header: "Date & Time",
      accessor: "date",
      cell: (row) => (
        <span className="text-slate-300">
          {row?.createdAt 
            ? new Date(row.createdAt).toLocaleString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
              })
            : 'N/A'
          }
        </span>
      ),
    },
    {
      header: "Status",
      accessor: "status",
      className: "text-center",
      cell: (row) => {
        return row.status === "Processing" ? (
          <span className="px-2 py-1 text-xs font-semibold text-yellow-200 bg-yellow-500/20 rounded-full">
            {row.status}
          </span>
        ) : row.status === "Cancelled" ? (
          <span className="px-2 py-1 text-xs font-semibold text-red-200 bg-red-500/20 rounded-full">
            {row.status}
          </span>
        ) : (
          <span className="px-2 py-1 text-xs font-semibold text-green-200 bg-green-500/20 rounded-full">
            {row.status}
          </span>
        );
      },
    },
  ];
  return (
    <DataTable
      title="Investment History"
      columns={columns}
      data={filteredIncomeHistory}
      pageSize={10}
    />
  );
};

export default InvestmentHistoryPage;

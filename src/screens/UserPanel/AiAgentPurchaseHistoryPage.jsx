import React, { useEffect, useState } from "react";
import { setLoading } from "../../redux/slices/loadingSlice";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { NumberFormatCommas } from "../../utils/FormatText";
import { useLocation } from "react-router-dom";
import { isToday } from "../../utils/helper";
import { getAiAgentPurchaseHistory } from "../../api/user.api";

const AiAgentPurchaseHistoryPage = () => {
  const [allPurchases, setAllPurchases] = useState([]);
  const dispatch = useDispatch();
  const location = useLocation();
  const data = location?.state;

  const fetchAllPurchases = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getAiAgentPurchaseHistory();
      console.log("📊 AI Agent Purchase History API Response:", response);
      if (response?.success) {
        const historyData = response?.data?.history || response?.data || [];
        console.log("📊 AI Agent Purchase History Data:", historyData);
        console.log("📊 History Length:", Array.isArray(historyData) ? historyData.length : 0);
        setAllPurchases(Array.isArray(historyData) ? historyData : []);
      } else {
        console.error("❌ AI Agent Purchase History API Error:", response);
        toast.error(response?.message || "Something went wrong");
        setAllPurchases([]);
      }
    } catch (err) {
      console.error("❌ AI Agent Purchase History Fetch Error:", err);
      toast.error("Failed to fetch AI Agent purchase history");
      setAllPurchases([]);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchAllPurchases();
  }, []);

  const filteredPurchaseHistory =
    data === "today"
      ? allPurchases.filter((item) => isToday(new Date(item.createdAt)))
      : allPurchases;

  const columns = [
    {
      header: "Transaction ID",
      accessor: "id",
      cell: (row) => (
        <span className="font-medium text-white">{row?.id || row?._id || "N/A"}</span>
      ),
    },
    {
      header: "AI Agent Name",
      accessor: "agentName",
      cell: (row) => (
        <span className="text-slate-300 font-medium">
          {row?.agentName || "N/A"}
        </span>
      ),
    },
    {
      header: "Type",
      accessor: "type",
      cell: (row) => (
        <span className="text-slate-300">
          {row?.type || "AI Agent Purchase"}
        </span>
      ),
    },
    {
      header: "Amount",
      accessor: "amount",
      cell: (row) => {
        // Try multiple fields to get the amount
        const amount = row?.amount || row?.investment || row?.agentPrice || 0;
        const numericAmount = Number(amount) || 0;
        
        return (
          <span className="font-semibold text-green-400">
            $<NumberFormatCommas value={numericAmount} decimalScale={2} />
          </span>
        );
      },
    },
    {
      header: "Transaction Hash",
      accessor: "hash",
      cell: (row) => (
        <span className="text-slate-400 font-mono text-xs">
          {row?.hash ? (
            <span className="truncate max-w-[150px] inline-block" title={row.hash}>
              {row.hash}
            </span>
          ) : (
            "N/A"
          )}
        </span>
      ),
    },
    {
      header: "Date & Time",
      accessor: "date",
      cell: (row) => (
        <span className="text-slate-300">
          {row?.createdAt
            ? new Date(row.createdAt).toLocaleString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })
            : "N/A"}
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
            {row.status || "Completed"}
          </span>
        );
      },
    },
  ];

  return (
    <DataTable
      title="AI Agent Purchase History"
      columns={columns}
      data={filteredPurchaseHistory}
      pageSize={10}
    />
  );
};

export default AiAgentPurchaseHistoryPage;


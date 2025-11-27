import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

import DataTable from "../../components/Screen/UserPanel/DataTable";
import { setLoading } from "../../redux/slices/loadingSlice";
import {
  getAllIncomeHistory,
  getAllLevelIncomeHistory,
  getAllReferralIncomeHistory,
} from "../../api/admin.api";
import ServerSideTable from "../../components/Screen/UserPanel/ServerSideTable";
import { isToday } from "../../utils/helper";
import { useLocation } from "react-router-dom";
import { getAllUserLevelIncomeHistory } from "../../api/user.api";
import { AuthenticatedUserRouters } from "../../constants/routes";
import StatCard from "../../components/Screen/UserPanel/StatCard";
import { getIncomeTotal } from "../../api/auth.api";

const LevelIncomeHistoryPage = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const data = location?.state;

  const [allLevelIncomeHistory, setAllLevelIncomeHistory] = useState([]);
  const [totalIncome, setTotalIncome] = useState({});

  const fetchAllLevelIncomeHistory = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getAllUserLevelIncomeHistory();
      if (response?.success) {
        setAllLevelIncomeHistory(response?.data?.history || []);
      } else {
        toast.error(response?.message || "Something went wrong");
        setAllLevelIncomeHistory([]);
      }
    } catch (err) {
      toast.error("Failed to fetch AI Agent Sponsor Income history");
      setAllLevelIncomeHistory([]);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchAllLevelIncomeHistory();
  }, []);

  const filteredIncomeHistory =
    data === "today"
      ? allLevelIncomeHistory.filter((item) =>
          isToday(new Date(item.createdAt))
        )
      : allLevelIncomeHistory;

  const columns = [
    {
      header: "S/N",
      accessor: "_id",
      cell: (_, rowIndex) => (
        <span className="font-medium text-white">{rowIndex + 1}</span>
      ),
    },
    {
      header: "From User",
      accessor: "fromUser.username",
      cell: (row) => (
        <span className="font-medium text-white">
          {row?.fromUser?.username || "-"}
        </span>
      ),
    },
    {
      header: "Amount",
      accessor: "amount",
      cell: (row) => (
        <span className="font-medium text-green-400 text-nowrap">
          $ {row?.amount?.toFixed(2) || "0.00"}
        </span>
      ),
    },
    {
      header: "Level",
      accessor: "level",
      cell: (row) => (
        <span className="font-medium text-white">
          Level {row?.level || "-"}
        </span>
      ),
    },
    {
      header: "Percentage",
      accessor: "meta.percent",
      cell: (row) => (
        <span className="font-medium text-white">
          {row?.meta?.percent ? `${row.meta.percent}%` : "-"}
        </span>
      ),
    },
    {
      header: "Source Type",
      accessor: "meta.type",
      cell: (row) => {
        const sourceType = row?.meta?.type || row?.meta?.source;
        return (
          <span className={`font-medium ${
            sourceType === "PURCHASE" || sourceType === "AI_AGENT_PURCHASE"
              ? "text-blue-400" 
              : sourceType === "DAILY_TRADING_ROI" || sourceType === "TRADING_PROFIT"
              ? "text-purple-400"
              : "text-slate-400"
          }`}>
            {sourceType === "PURCHASE" || sourceType === "AI_AGENT_PURCHASE"
              ? "AI Agent Purchase" 
              : sourceType === "DAILY_TRADING_ROI" || sourceType === "TRADING_PROFIT"
              ? "Trading Profit"
              : "AI Agent Purchase"}
          </span>
        );
      },
    },
    {
      header: "Source Amount",
      accessor: "meta.purchaseAmount",
      cell: (row) => {
        const sourceAmount = row?.meta?.purchaseAmount || row?.meta?.agentRoi || row?.meta?.investment;
        return (
          <span className="font-medium text-slate-300">
            {sourceAmount ? `$${Number(sourceAmount).toFixed(2)}` : "-"}
          </span>
        );
      },
    },
    {
      header: "Description",
      accessor: "description",
      cell: (row) => (
        <span className="font-medium text-slate-300 text-sm">
          {row?.description || "-"}
        </span>
      ),
    },
    {
      header: "Created At",
      accessor: "createdAt",
      cell: (row) => (
        <span className="text-slate-300">
          {row?.createdAt ? new Date(row.createdAt).toLocaleDateString() : "N/A"}
        </span>
      ),
    },
  ];

  const cardData = [
      {
        title: "Total AI Agent Sponsor Income",
        value: `$ ${Number(totalIncome?.totalLevel ?? 0).toFixed(2)}`,
        icon: "https://cdn-icons-png.flaticon.com/512/10102/10102408.png",
        path: AuthenticatedUserRouters.LEVEL_INCOME_HISTORY,
      },
      {
        title: "Today AI Agent Sponsor Income",
        value: `$ ${Number(totalIncome?.todayLevel ?? 0).toFixed(2)}`,
        icon: "https://img.icons8.com/3d-fluency/94/money.png",
        path: AuthenticatedUserRouters.LEVEL_INCOME_HISTORY,
        data: "today",
      },
    ];

  const fetchCardData = async (page = 1) => {
    try {
      dispatch(setLoading(true));
      const response = await getIncomeTotal();
      if (response?.success) {
        setTotalIncome(response?.data || {});
      } else {
        toast.error(response?.message || "Something went wrong");
        setTotalIncome({});
      }
    } catch (err) {
      toast.error("Failed to fetch income history");
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchCardData();
  }, []);

  return (
    <div className="space-y-5 mt-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cardData.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            iconImage={item.icon}
            change={item.change}
            changeType={item.changeType}
            path={item.path}
            data={item.data}
          />
        ))}
      </div>
      <DataTable
        title="AI Agent Sponsor Income History"
        columns={columns}
        data={filteredIncomeHistory}
        pageSize={10}
      />
    </div>
  );
};

export default LevelIncomeHistoryPage;

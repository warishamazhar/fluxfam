import React, { useEffect, useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

import DataTable from "../../components/Screen/UserPanel/DataTable";
import { setLoading } from "../../redux/slices/loadingSlice";
import { getAllAdminAiAgentSponsorHistory, getIncomeTotalForAdmin } from "../../api/admin.api";
import { isToday } from "../../utils/helper";
import { useLocation } from "react-router-dom";
import { AuthenticatedAdminRouters } from "../../constants/routes";
import StatCard from "../../components/Screen/UserPanel/StatCard";

const LevelIncomeHistory = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const data = location?.state;

  const [allLevelIncomeHistory, setAllLevelIncomeHistory] = useState([]);
  const [totalIncome, setTotalIncome] = useState({});
  
  // Calculate today's AI Agent Sponsor Income from history
  const todayAiAgentSponsorIncome = useMemo(() => {
    if (!allLevelIncomeHistory || allLevelIncomeHistory.length === 0) return 0;
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const todayHistory = allLevelIncomeHistory.filter((item) => 
      new Date(item.createdAt) >= startOfToday
    );
    return todayHistory.reduce((sum, item) => sum + (item.amount || 0), 0);
  }, [allLevelIncomeHistory]);
  
  // Calculate total AI Agent Sponsor Income from history
  const totalAiAgentSponsorIncome = useMemo(() => {
    if (!allLevelIncomeHistory || allLevelIncomeHistory.length === 0) return 0;
    return allLevelIncomeHistory.reduce((sum, item) => sum + (item.amount || 0), 0);
  }, [allLevelIncomeHistory]);

  const fetchAllLevelIncomeHistory = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getAllAdminAiAgentSponsorHistory();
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
      header: "User ID",
      accessor: "user.username",
      cell: (row) => (
        <span className="font-medium text-white">
          {row?.user?.username || "N/A"}
        </span>
      ),
      searchValue: (row) => row?.user?.username || "",
    },
    {
      header: "From User",
      accessor: "fromUser.username",
      cell: (row) => (
        <span className="font-medium text-white">
          {row?.fromUser?.username || "-"}
        </span>
      ),
      searchValue: (row) => row?.fromUser?.username || "",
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
        const sourceType = row?.meta?.type;
        return (
          <span className={`font-medium ${
            sourceType === "PURCHASE" 
              ? "text-blue-400" 
              : sourceType === "DAILY_TRADING_ROI"
              ? "text-purple-400"
              : "text-slate-400"
          }`}>
            {sourceType === "PURCHASE" 
              ? "AI Agent Purchase" 
              : sourceType === "DAILY_TRADING_ROI"
              ? "Trading Profit"
              : "Other"}
          </span>
        );
      },
    },
    {
      header: "Source Amount",
      accessor: "meta.purchaseAmount",
      cell: (row) => {
        const sourceType = row?.meta?.type;
        const sourceAmount = row?.meta?.purchaseAmount || row?.meta?.agentRoi;
        return (
          <span className="font-medium text-slate-300">
            {sourceAmount ? `$${sourceAmount.toFixed(2)}` : "-"}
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
      searchValue: (row) => {
        return row?.createdAt ? new Date(row.createdAt).toLocaleDateString() : "";
      },
    },
  ];

  const cardData = [
    {
      title: "Total AI Agent Sponsor Income",
      value: `$ ${Number(totalAiAgentSponsorIncome).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/robot.png",
      path: AuthenticatedAdminRouters.LEVEL_INCOME_HISTORY,
    },
    {
      title: "Today AI Agent Sponsor Income",
      value: `$ ${Number(todayAiAgentSponsorIncome).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/money.png",
      path: AuthenticatedAdminRouters.LEVEL_INCOME_HISTORY,
      data: "today",
    },
  ];

  const fetchCardData = async (page = 1) => {
    try {
      dispatch(setLoading(true));
      const response = await getIncomeTotalForAdmin();
      if (response?.success) {
        setTotalIncome(response || {});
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

export default LevelIncomeHistory;

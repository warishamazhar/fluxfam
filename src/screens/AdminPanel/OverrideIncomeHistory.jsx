import React, { useEffect, useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { setLoading } from "../../redux/slices/loadingSlice";
import { isToday } from "../../utils/helper";
import { useLocation } from "react-router-dom";
import { getAllAdminOverrideHistory } from "../../api/admin.api";
import { AuthenticatedAdminRouters } from "../../constants/routes";
import StatCard from "../../components/Screen/UserPanel/StatCard";

const OverrideIncomeHistory = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const data = location?.state;

  const [allOverrideHistory, setAllOverrideHistory] = useState([]);
  
  // Calculate totals from history data
  const totalOverrideIncome = useMemo(() => {
    if (!allOverrideHistory || allOverrideHistory.length === 0) return 0;
    return allOverrideHistory.reduce((sum, item) => sum + (item.amount || 0), 0);
  }, [allOverrideHistory]);
  
  const todayOverrideIncome = useMemo(() => {
    if (!allOverrideHistory || allOverrideHistory.length === 0) return 0;
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const todayHistory = allOverrideHistory.filter((item) => 
      new Date(item.createdAt) >= startOfToday
    );
    return todayHistory.reduce((sum, item) => sum + (item.amount || 0), 0);
  }, [allOverrideHistory]);

  const fetchAllOverrideHistory = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getAllAdminOverrideHistory();
      if (response?.success) {
        setAllOverrideHistory(response?.data?.history || []);
      } else {
        toast.error(response?.message || "Something went wrong");
        setAllOverrideHistory([]);
      }
    } catch (err) {
      toast.error("Failed to fetch Override Income history");
      setAllOverrideHistory([]);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchAllOverrideHistory();
  }, []);

  const filteredIncomeHistory =
    data === "today"
      ? allOverrideHistory.filter((item) =>
          isToday(new Date(item.createdAt))
        )
      : allOverrideHistory;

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
      searchValue: (row) => row?.user?.username,
    },
    {
      header: "From User (Referral)",
      accessor: "fromUser.username",
      cell: (row) => (
        <span className="font-medium text-blue-400">
          {row?.fromUser?.username || row?.fromUser?.id || "-"}
        </span>
      ),
      searchValue: (row) => row?.fromUser?.username || row?.fromUser?.id,
    },
    {
      header: "Trading Profit",
      accessor: "meta.tradingProfitAmount",
      cell: (row) => (
        <span className="font-medium text-slate-300">
          $ {Number(row?.meta?.tradingProfitAmount || 0).toFixed(2)}
        </span>
      ),
    },
    {
      header: "Percentage",
      accessor: "meta.percent",
      cell: (row) => (
        <span className="font-medium text-white">
          {row?.meta?.percent || 10}%
        </span>
      ),
    },
    {
      header: "Override Income",
      accessor: "amount",
      cell: (row) => (
        <span className="font-medium text-green-400 text-nowrap">
          $ {Number(row?.amount || 0).toFixed(2)}
        </span>
      ),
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
      title: "Total Override Income",
      value: `$ ${Number(totalOverrideIncome).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/money-bag.png",
      path: AuthenticatedAdminRouters.OVERRIDE_INCOME_HISTORY,
    },
    {
      title: "Today Override Income",
      value: `$ ${Number(todayOverrideIncome).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/money.png",
      path: AuthenticatedAdminRouters.OVERRIDE_INCOME_HISTORY,
      data: "today",
    },
  ];

  return (
    <div className="space-y-5 mt-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cardData.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            iconImage={item.icon}
            path={item.path}
            data={item.data}
          />
        ))}
      </div>
      <DataTable
        title="Override Income History"
        columns={columns}
        data={filteredIncomeHistory}
        pageSize={10}
      />
    </div>
  );
};

export default OverrideIncomeHistory;


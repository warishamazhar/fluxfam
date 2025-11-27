import React, { useEffect, useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

import DataTable from "../../components/Screen/UserPanel/DataTable";
import { setLoading } from "../../redux/slices/loadingSlice";
import {
  getAllReferralIncomeHistory,
} from "../../api/admin.api";
import ServerSideTable from "../../components/Screen/UserPanel/ServerSideTable";
import { isToday } from "../../utils/helper";
import { useLocation } from "react-router-dom";
import { AuthenticatedAdminRouters } from "../../constants/routes";
import StatCard from "../../components/Screen/UserPanel/StatCard";

const ReferralIncomeHistory = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const data = location?.state;

  const [allReferralIncomeHistory, setAllReferralIncomeHistory] = useState([]);
  
  // Calculate totals from history data
  const totalReferralIncome = useMemo(() => {
    if (!allReferralIncomeHistory || allReferralIncomeHistory.length === 0) return 0;
    return allReferralIncomeHistory.reduce((sum, item) => sum + (item.amount || item.income || 0), 0);
  }, [allReferralIncomeHistory]);
  
  const todayReferralIncome = useMemo(() => {
    if (!allReferralIncomeHistory || allReferralIncomeHistory.length === 0) return 0;
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const todayHistory = allReferralIncomeHistory.filter((item) => 
      new Date(item.createdAt) >= startOfToday
    );
    return todayHistory.reduce((sum, item) => sum + (item.amount || item.income || 0), 0);
  }, [allReferralIncomeHistory]);

  const fetchAllReferralIncomeHistory = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getAllReferralIncomeHistory();
      if (response?.success) {
        setAllReferralIncomeHistory(response?.data?.history || []);
      } else {
        toast.error(response?.message || "Something went wrong");
        setAllReferralIncomeHistory([]);
      }
    } catch (err) {
      toast.error("Failed to fetch ReferralIncome history");
      setAllReferralIncomeHistory([]);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchAllReferralIncomeHistory();
  }, []);

  const filteredIncomeHistory =
    data === "today"
      ? allReferralIncomeHistory.filter((item) =>
          isToday(new Date(item.createdAt))
        )
      : allReferralIncomeHistory;

  const columns = [
    {
      header: "S/N",
      accessor: "_id",
      cell: (_, rowIndex) => (
        <span className="font-medium text-white">{rowIndex + 1}</span>
      ),
    },
    {
      header: "Transaction ID",
      accessor: "id",
      cell: (row) => <span className="font-medium text-white">{row?.id}</span>,
    },
    {
      header: "User ID",
      accessor: "user.username",
      cell: (row) => (
        <span className="font-medium text-white">{row?.user?.username}</span>
      ),
      searchValue: (row) => row?.user?.username,
    },
    {
      header: "From User",
      accessor: "fromUser.username",
      cell: (row) => (
        <span className="font-medium text-white">
          {row?.fromUser?.username || "-"}
        </span>
      ),
      searchValue: (row) => row?.fromUser?.username,
    },
    {
      header: "Amount",
      accessor: "amount",
      cell: (row) => (
        <span className="font-medium text-white">$ {row?.amount}</span>
      ),
    },
    {
      header: "ReferralIncome",
      accessor: "income",
      cell: (row) => (
        <span className="font-medium text-white">$ {row?.income}</span>
      ),
    },
    {
      header: "Level",
      accessor: "level",
      cell: (row) => (
        <span className="font-medium text-white">{row?.level}</span>
      ),
    },
    {
      header: "Days",
      accessor: "days",
      cell: (row) => (
        <span className="font-medium text-white">{row?.days}</span>
      ),
    },
    {
      header: "Type",
      accessor: "type",
      cell: (row) => (
        <span className="font-medium text-white">{row?.type}</span>
      ),
    },
    {
      header: "Reward Paid",
      accessor: "rewardPaid",
      cell: (row) => (
        <span className="font-medium text-white">{row?.rewardPaid}</span>
      ),
    },
    {
      header: "Status",
      accessor: "status",
      cell: (row) => (
        <span
          className={`font-medium ${
            row?.status === "Completed" ? "text-green-500" : "text-yellow-400"
          }`}
        >
          {row?.status}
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
      title: "Total Referral Income",
      value: `$ ${Number(totalReferralIncome).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-plastilina/69/share--v1.png",
      path: AuthenticatedAdminRouters.REFERRAL_INCOME_HISTORY,
    },
    {
      title: "Today Referral Income",
      value: `$ ${Number(todayReferralIncome).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/money.png",
      path: AuthenticatedAdminRouters.REFERRAL_INCOME_HISTORY,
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
            change={item.change}
            changeType={item.changeType}
            path={item.path}
          />
        ))}
      </div>
      <DataTable
        title="Referral Income History"
        columns={columns}
        data={filteredIncomeHistory}
        pageSize={10}
      />
    </div>
  );
};

export default ReferralIncomeHistory;

import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

import DataTable from "../../components/Screen/UserPanel/DataTable";
import { setLoading } from "../../redux/slices/loadingSlice";
import {
  getAllIncomeHistory,
  getAllReferralIncomeHistory,
} from "../../api/admin.api";
import ServerSideTable from "../../components/Screen/UserPanel/ServerSideTable";
import { isToday } from "../../utils/helper";
import { useLocation } from "react-router-dom";
import { getAllUserReferralIncomeHistory } from "../../api/user.api";
import StatCard from "../../components/Screen/UserPanel/StatCard";
import { getIncomeTotal } from "../../api/auth.api";
import { AuthenticatedUserRouters } from "../../constants/routes";

const UserReferralIncomeHistory = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const data = location?.state;

  const [allReferralIncomeHistory, setAllReferralIncomeHistory] = useState([]);
  const [totalIncome, setTotalIncome] = useState({});

  const fetchAllReferralIncomeHistory = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getAllUserReferralIncomeHistory();
      if (response?.success) {
        // Handle both new API format (data.history) and old API format (data.history)
        const history = response?.data?.history || response?.data?.data?.history || [];
        setAllReferralIncomeHistory(history);
      } else {
        toast.error(response?.message || "Something went wrong");
        setAllReferralIncomeHistory([]);
      }
    } catch (err) {
      console.error("Error fetching referral income:", err);
      toast.error("Failed to fetch Referral Income history");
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
      accessor: "tx",
      cell: (row) => (
        <span className="font-medium text-white">
          {row?.tx?.id || row?.id || "-"}
        </span>
      ),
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
      header: "Investment Amount",
      accessor: "meta.investmentAmount",
      cell: (row) => (
        <span className="font-medium text-slate-300">
          $ {Number(row?.meta?.investmentAmount || row?.amount || 0).toFixed(2)}
        </span>
      ),
    },
    {
      header: "Percentage",
      accessor: "meta.percent",
      cell: (row) => (
        <span className="font-medium text-white">
          {row?.meta?.percent || 5}%
        </span>
      ),
    },
    {
      header: "Referral Income",
      accessor: "amount",
      cell: (row) => (
        <span className="font-medium text-green-400">
          $ {Number(row?.amount || 0).toFixed(2)}
        </span>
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
    },
  ];

  const cardData = [
      {
        title: "Total Referrals Income",
        value: `$ ${Number(totalIncome?.totalReferral ?? 0).toFixed(2)}`,
        icon: "https://img.icons8.com/3d-fluency/94/group.png",
        path: AuthenticatedUserRouters.REFERRAL_INCOME_HISTORY,
      },
      {
        title: "Today Referrals Income",
        value: `$ ${Number(totalIncome?.todayReferral ?? 0).toFixed(2)}`,
        icon: "https://img.icons8.com/3d-fluency/94/money.png",
        path: AuthenticatedUserRouters.REFERRAL_INCOME_HISTORY,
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
        title="Referral Income History"
        columns={columns}
        data={filteredIncomeHistory}
        pageSize={10}
      />
    </div>
  );
};

export default UserReferralIncomeHistory;

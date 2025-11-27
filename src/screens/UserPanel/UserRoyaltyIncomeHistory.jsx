import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { setLoading } from "../../redux/slices/loadingSlice";
import { isToday } from "../../utils/helper";
import { useLocation } from "react-router-dom";
import { getAllUserRoyaltyHistory } from "../../api/user.api";
import StatCard from "../../components/Screen/UserPanel/StatCard";
import { getIncomeTotal } from "../../api/auth.api";
import { AuthenticatedUserRouters } from "../../constants/routes";
import RoyaltyEligibilityCard from "../../components/Screen/UserPanel/RoyaltyEligibilityCard";

const UserRoyaltyIncomeHistory = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const data = location?.state;

  const [allRoyaltyHistory, setAllRoyaltyHistory] = useState([]);
  const [totalIncome, setTotalIncome] = useState({});

  const fetchAllRoyaltyHistory = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getAllUserRoyaltyHistory();
      if (response?.success) {
        setAllRoyaltyHistory(response?.data?.history || []);
      } else {
        toast.error(response?.message || "Something went wrong");
        setAllRoyaltyHistory([]);
      }
    } catch (err) {
      toast.error("Failed to fetch Royalty Club Income history");
      setAllRoyaltyHistory([]);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchAllRoyaltyHistory();
  }, []);

  const filteredIncomeHistory =
    data === "today"
      ? allRoyaltyHistory.filter((item) =>
          isToday(new Date(item.createdAt))
        )
      : allRoyaltyHistory;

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
      cell: (row) => <span className="font-medium text-white">{row?.id || "N/A"}</span>,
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
      header: "Description",
      accessor: "description",
      cell: (row) => (
        <span className="font-medium text-white">
          {row?.description || "-"}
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
      title: "Total Royalty Income",
      value: `$ ${Number(totalIncome?.totalRoyalty ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/crown.png",
      path: AuthenticatedUserRouters.ROYALTY_INCOME_HISTORY,
    },
    {
      title: "Today Royalty Income",
      value: `$ ${Number(totalIncome?.todayRoyalty ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/money.png",
      path: AuthenticatedUserRouters.ROYALTY_INCOME_HISTORY,
      data: "today",
    },
  ];

  const fetchCardData = async () => {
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
      toast.error("Failed to fetch income data");
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchCardData();
  }, []);

  return (
    <div className="space-y-5 mt-5">
      <RoyaltyEligibilityCard />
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
        title="Royalty Club Income History"
        columns={columns}
        data={filteredIncomeHistory}
        pageSize={10}
      />
    </div>
  );
};

export default UserRoyaltyIncomeHistory;


import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

import DataTable from "../../components/Screen/UserPanel/DataTable";
import { setLoading } from "../../redux/slices/loadingSlice";
import { getAllUserRankRewardHistory } from "../../api/user.api";
import RankCard from "../../components/Screen/UserPanel/RankCard";
import RankRewardEligibilityCard from "../../components/Screen/UserPanel/RankRewardEligibilityCard";

const UserRankRewardHistory = () => {
  const dispatch = useDispatch();

  const [allRankRewardHistory, setAllRankRewardHistory] = useState([]);

  const fetchAllRankRewardHistory = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getAllUserRankRewardHistory();
      if (response?.success) {
        setAllRankRewardHistory(response?.data?.history || []);
      } else {
        toast.error(response?.message || "Something went wrong");
        setAllRankRewardHistory([]);
      }
    } catch (err) {
      toast.error("Failed to fetch Rank Reward history");
      setAllRankRewardHistory([]);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchAllRankRewardHistory();
  }, []);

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
      accessor: "user",
      cell: (row) => (
        <span className="font-medium text-white">
          {row?.user?.username || row?.user || "N/A"}
        </span>
      ),
      searchValue: (row) => row?.user?.username || row?.user,
    },
    {
      header: "From User",
      accessor: "fromUser",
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
        <span className="font-medium text-white text-nowrap">
          $ {row?.amount?.toFixed(2) || 0}
        </span>
      ),
    },
    {
      header: "Referral Income",
      accessor: "income",
      cell: (row) => (
        <span className="font-medium text-white text-nowrap">
          $ {row?.income?.toFixed(2) || 0}
        </span>
      ),
    },
    {
      header: "Reward Title",
      accessor: "reward.title",
      cell: (row) => (
        <span className="font-medium text-white">
          {row?.reward?.title || "N/A"}
        </span>
      ),
    },
    {
      header: "Reward Investment",
      accessor: "reward.investment",
      cell: (row) => (
        <span className="font-medium text-white text-nowrap">
          $ {row?.reward?.investment?.toFixed(2) || 0}
        </span>
      ),
    },
    {
      header: "Level",
      accessor: "level",
      cell: (row) => (
        <span className="font-medium text-white">{row?.level || "N/A"}</span>
      ),
    },
    {
      header: "Days",
      accessor: "days",
      cell: (row) => (
        <span className="font-medium text-white">{row?.days || 0}</span>
      ),
    },
    {
      header: "Type",
      accessor: "type",
      cell: (row) => (
        <span className="font-medium text-white">{row?.type || "N/A"}</span>
      ),
    },
    {
      header: "Reward Paid",
      accessor: "rewardPaid",
      cell: (row) => (
        <span className="font-medium text-white">
          {row?.rewardPaid || "N/A"}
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
          {row?.status || "N/A"}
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

  return (
    <div className="space-y-5 mt-5">
      <div className="card hero-glass">
        <RankCard />
      </div>
      <RankRewardEligibilityCard />
      <DataTable
        title="Rank Reward History"
        columns={columns}
        data={allRankRewardHistory}
        pageSize={10}
      />
    </div>
  );
};

export default UserRankRewardHistory;

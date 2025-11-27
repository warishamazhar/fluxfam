import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { setLoading } from "../../redux/slices/loadingSlice";
import { isToday } from "../../utils/helper";
import { useLocation } from "react-router-dom";
import { getAllUserTeamBonusHistory } from "../../api/user.api";
import StatCard from "../../components/Screen/UserPanel/StatCard";
import { getIncomeTotal } from "../../api/auth.api";
import { AuthenticatedUserRouters } from "../../constants/routes";

const UserTeamBonusHistory = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const data = location?.state;

  const [allTeamBonusHistory, setAllTeamBonusHistory] = useState([]);
  const [totalIncome, setTotalIncome] = useState({});

  const fetchAllTeamBonusHistory = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getAllUserTeamBonusHistory();
      if (response?.success) {
        setAllTeamBonusHistory(response?.data?.history || []);
      } else {
        toast.error(response?.message || "Something went wrong");
        setAllTeamBonusHistory([]);
      }
    } catch (err) {
      toast.error("Failed to fetch Team Bonus history");
      setAllTeamBonusHistory([]);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchAllTeamBonusHistory();
  }, []);

  const filteredIncomeHistory =
    data === "today"
      ? allTeamBonusHistory.filter((item) =>
          isToday(new Date(item.createdAt))
        )
      : allTeamBonusHistory;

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
      header: "From User (Downline)",
      accessor: "fromUser.username",
      cell: (row) => (
        <span className="font-medium text-blue-400">
          {row?.fromUser?.username || row?.fromUser?.id || "-"}
        </span>
      ),
      searchValue: (row) => row?.fromUser?.username || row?.fromUser?.id,
    },
    {
      header: "Level",
      accessor: "meta.level",
      cell: (row) => (
        <span className="font-medium text-white">
          {row?.meta?.level ? `Level ${row.meta.level}` : "-"}
        </span>
      ),
    },
    {
      header: "Rank",
      accessor: "meta.rankKey",
      cell: (row) => {
        const rankNames = {
          RISING_STAR: "Rising Star",
          SILVER_ACHIEVER: "Silver Achiever",
          GOLD_LEADER: "Gold Leader",
          PLATINUM_PIONEER: "Platinum Pioneer",
          DIAMOND_LEGEND: "Diamond Legend",
          CROWN_EMPEROR: "Crown Emperor"
        };
        const rankKey = row?.meta?.rankKey || "RISING_STAR";
        return (
          <span className="font-medium text-yellow-400">
            {rankNames[rankKey] || rankKey}
          </span>
        );
      },
    },
    {
      header: "Investment Amount",
      accessor: "meta.investmentAmount",
      cell: (row) => (
        <span className="font-medium text-slate-300">
          $ {Number(row?.meta?.investmentAmount || 0).toFixed(2)}
        </span>
      ),
    },
    {
      header: "Percentage",
      accessor: "meta.percent",
      cell: (row) => (
        <span className="font-medium text-white">
          {row?.meta?.percent || 0}%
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
      title: "Total Team Bonus",
      value: `$ ${Number(totalIncome?.totalTeamBonus ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/bar-chart.png",
      path: AuthenticatedUserRouters.TEAM_BONUS_HISTORY,
    },
    {
      title: "Today Team Bonus",
      value: `$ ${Number(totalIncome?.todayTeamBonus ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/isometric/50/economic-improvement--v1.png",
      path: AuthenticatedUserRouters.TEAM_BONUS_HISTORY,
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
        title="Team Bonus Income History"
        columns={columns}
        data={filteredIncomeHistory}
        pageSize={10}
      />
    </div>
  );
};

export default UserTeamBonusHistory;


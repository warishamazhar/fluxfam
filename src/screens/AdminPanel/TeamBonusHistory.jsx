import React, { useEffect, useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { setLoading } from "../../redux/slices/loadingSlice";
import { isToday } from "../../utils/helper";
import { useLocation } from "react-router-dom";
import { getAllAdminTeamBonusHistory } from "../../api/admin.api";
import { AuthenticatedAdminRouters } from "../../constants/routes";
import StatCard from "../../components/Screen/UserPanel/StatCard";

const TeamBonusHistory = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const data = location?.state;

  const [allTeamBonusHistory, setAllTeamBonusHistory] = useState([]);
  
  // Calculate totals from history data
  const totalTeamBonus = useMemo(() => {
    if (!allTeamBonusHistory || allTeamBonusHistory.length === 0) return 0;
    return allTeamBonusHistory.reduce((sum, item) => sum + (item.amount || 0), 0);
  }, [allTeamBonusHistory]);
  
  const todayTeamBonus = useMemo(() => {
    if (!allTeamBonusHistory || allTeamBonusHistory.length === 0) return 0;
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const todayHistory = allTeamBonusHistory.filter((item) => 
      new Date(item.createdAt) >= startOfToday
    );
    return todayHistory.reduce((sum, item) => sum + (item.amount || 0), 0);
  }, [allTeamBonusHistory]);

  const fetchAllTeamBonusHistory = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getAllAdminTeamBonusHistory();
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
      value: `$ ${Number(totalTeamBonus).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/bar-chart.png",
      path: AuthenticatedAdminRouters.TEAM_BONUS_HISTORY,
    },
    {
      title: "Today Team Bonus",
      value: `$ ${Number(todayTeamBonus).toFixed(2)}`,
      icon: "https://img.icons8.com/isometric/50/economic-improvement--v1.png",
      path: AuthenticatedAdminRouters.TEAM_BONUS_HISTORY,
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
        title="Team Bonus Income History"
        columns={columns}
        data={filteredIncomeHistory}
        pageSize={10}
      />
    </div>
  );
};

export default TeamBonusHistory;


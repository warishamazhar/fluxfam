import React, { useEffect, useState } from "react";
import { setLoading } from "../../redux/slices/loadingSlice";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import { isToday } from "../../utils/helper";
import { getAllTradingIncomeHistory } from "../../api/user.api";
import { getIncomeTotal } from "../../api/auth.api";
import StatCard from "../../components/Screen/UserPanel/StatCard";
import { AuthenticatedUserRouters } from "../../constants/routes";
import { toast } from "react-toastify";

const TradingIncomeHistory = () => {
  const [allTradingIncomeHistory, setAllTradingIncomeHistory] = useState([]);
  const [totalIncome, setTotalIncome] = useState({});
  const dispatch = useDispatch();
  const location = useLocation();
  const data = location?.state;
  const fetchAllTradingIncomeHistory = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getAllTradingIncomeHistory();
      console.log("📊 Trading Income History API Response:", response);
      if (response?.success) {
        const historyData = response?.data?.history || response?.data || [];
        console.log("📊 Trading Income History Data:", historyData);
        console.log("📊 History Length:", Array.isArray(historyData) ? historyData.length : 0);
        setAllTradingIncomeHistory(Array.isArray(historyData) ? historyData : []);
      } else {
        setAllTradingIncomeHistory([]);
        toast.error(response?.message || "Something went wrong");
      }
    } catch (err) {
      console.error("❌ Trading Income History Fetch Error:", err);
      setAllTradingIncomeHistory([]);
      toast.error("Failed to fetch trading income history");
    } finally {
      dispatch(setLoading(false));
    }
  };
  useEffect(() => {
    fetchAllTradingIncomeHistory();
  }, []);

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

  const filteredIncomeHistory =
    data === "today"
      ? allTradingIncomeHistory.filter((item) =>
          item?.createdAt && isToday(new Date(item.createdAt))
        )
      : allTradingIncomeHistory;

  const columns = [
    {
      header: "S/N",
      accessor: "_id",
      cell: (row, rowIndex) => (
        <span className="font-medium text-white">{rowIndex + 1}</span>
      ),
    },
    {
      header: "User ID",
      accessor: "id",
      cell: (row) => (
        <span className="font-medium text-white">
          {row?.user?.username || row?.user?.id || "N/A"}
        </span>
      ),
      searchValue: (row) => row?.user?.username || row?.user?.id,
    },
    // {
    //   header: "Package",
    //   accessor: "package.title",
    //   cell: (row) => (
    //     <span className="font-medium text-white">
    //       {row?.package?.title || row?.package?.id || "N/A"}
    //     </span>
    //   ),
    //   searchValue: (row) => row?.package?.title || row?.package?.id,
    // },
    {
      header: "Amount",
      accessor: "amount",
      cell: (row) => {
        // Amount column should show INVESTMENT amount (principal), not profit income
        // Priority: meta.investment > tx.investment > fallback to 0
        const investmentAmount = row?.meta?.investment || row?.tx?.investment || 0;
        return (
          <span className="font-medium text-white text-nowrap">
            $ {Number(investmentAmount).toFixed(2)}
          </span>
        );
      },
    },
    {
      header: "Income",
      accessor: "income",
      cell: (row) => {
        // Support both old (income) and new (amount) structures
        const income = row?.income || row?.amount || 0;
        return (
          <span className="font-medium text-green-400">
            $ {Number(income).toFixed(2)}
          </span>
        );
      },
    },
    {
      header: "Percentage",
      accessor: "percentage",
      cell: (row) => {
        // Support both old (percentage) and new (meta.percent) structures
        let percentage = row?.percentage || row?.meta?.percent || row?.meta?.percentage;
        
        // If percentage not found, calculate it from amount and investment
        if (percentage === undefined || percentage === null || percentage === 0) {
          const amount = row?.amount || row?.income || 0;
          const investment = row?.meta?.investment || row?.tx?.investment || row?.amount || 0;
          if (investment > 0) {
            percentage = (amount / investment) * 100;
          } else {
            percentage = 0;
          }
        }
        
        return (
          <span className="font-medium text-white">
            {Number(percentage).toFixed(2)}%
          </span>
        );
      },
    },
    // {
    //   header: "Reward Paid",
    //   accessor: "rewardPaid",
    //   cell: (row) => (
    //     <span className="font-medium text-white">{row?.rewardPaid}</span>
    //   ),
    // },
    // {
    //   header: "Status",
    //   accessor: "status",
    //   cell: (row) => (
    //     <span
    //       className={`font-medium ${
    //         row?.status === "Completed" ? "text-green-500" : "text-yellow-400"
    //       }`}
    //     >
    //       {row?.status || "N/A"}
    //     </span>
    //   ),
    // },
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
      title: "Total Trading Income",
      value: `$ ${Number(totalIncome?.totalTrading ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/receive-cash.png",
      path: AuthenticatedUserRouters.TRADING_INCOME_HISTORY,
    },
    {
      title: "Today Trading Income",
      value: `$ ${Number(totalIncome?.todayTrading ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/money.png",
      path: AuthenticatedUserRouters.TRADING_INCOME_HISTORY,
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
            data={item.data}
          />
        ))}
      </div>
      <DataTable
        title="Trading Profit Income History"
        columns={columns}
        data={filteredIncomeHistory}
        pageSize={10}
      />
    </div>
  );
};

export default TradingIncomeHistory;

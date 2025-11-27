import React, { useEffect, useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { setLoading } from "../../redux/slices/loadingSlice";
import { isToday } from "../../utils/helper";
import { useLocation } from "react-router-dom";
import { getAllAdminBDFHistory } from "../../api/admin.api";
import { AuthenticatedAdminRouters } from "../../constants/routes";
import StatCard from "../../components/Screen/UserPanel/StatCard";

const BDFHistory = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const data = location?.state;

  const [allBDFHistory, setAllBDFHistory] = useState([]);
  
  // Calculate totals from history data
  const totalBDFIncome = useMemo(() => {
    if (!allBDFHistory || allBDFHistory.length === 0) return 0;
    return allBDFHistory.reduce((sum, item) => sum + (item.amount || 0), 0);
  }, [allBDFHistory]);
  
  const todayBDFIncome = useMemo(() => {
    if (!allBDFHistory || allBDFHistory.length === 0) return 0;
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const todayHistory = allBDFHistory.filter((item) => 
      new Date(item.createdAt) >= startOfToday
    );
    return todayHistory.reduce((sum, item) => sum + (item.amount || 0), 0);
  }, [allBDFHistory]);

  const fetchAllBDFHistory = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getAllAdminBDFHistory();
      if (response?.success) {
        setAllBDFHistory(response?.data?.history || []);
      } else {
        toast.error(response?.message || "Something went wrong");
        setAllBDFHistory([]);
      }
    } catch (err) {
      toast.error("Failed to fetch Business Development Fund history");
      setAllBDFHistory([]);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchAllBDFHistory();
  }, []);

  const filteredIncomeHistory =
    data === "today"
      ? allBDFHistory.filter((item) =>
          isToday(new Date(item.createdAt))
        )
      : allBDFHistory;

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
      title: "Total BDF Income",
      value: `$ ${Number(totalBDFIncome).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/business.png",
      path: AuthenticatedAdminRouters.BDF_HISTORY,
    },
    {
      title: "Today BDF Income",
      value: `$ ${Number(todayBDFIncome).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/money.png",
      path: AuthenticatedAdminRouters.BDF_HISTORY,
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
        title="Business Development Fund History"
        columns={columns}
        data={filteredIncomeHistory}
        pageSize={10}
      />
    </div>
  );
};

export default BDFHistory;



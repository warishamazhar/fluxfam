import React, { useEffect, useState } from "react";
import {
  BlockUser,
  getAllUsers,
  getIncomeTotalForAdmin,
  getUserDashboardAccess,
  HoldCapitalIncome,
  RoiGenerate,
  updateUserDetails,
  lockUnlockCapitalInvestment,
} from "../../api/admin.api";
import { setLoading } from "../../redux/slices/loadingSlice";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import Swal from "sweetalert2";
import { loginUser } from "../../redux/slices/authSlice";
import { AuthenticatedUserRouters } from "../../constants/routes";
import { useDispatch } from "react-redux";
import { maskWalletAddress } from "../../utils/additionalFunc";
import { useLocation, useNavigate } from "react-router-dom";
import StatCard from "../../components/Screen/UserPanel/StatCard";

const AllUsers = () => {
  const location = useLocation();
  const data = location.state;
  const [allUsers, setAllUsers] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editFormData, setEditFormData] = useState({
    username: "",
    account: "",
    email: "",
    countryCode: "",
    mobile: "",
    country: "",
    password: ""
  });
  const [totalIncome, setTotalIncome] = useState({});
  const fetchAllUsers = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getAllUsers();
      // Debug: Log first user to check rankKey
      if (response?.data && response.data.length > 0) {
        console.log("Sample user data:", response.data[0]);
        console.log("RankKey:", response.data[0]?.rankKey);
      }
      setAllUsers(response?.data);
      const response2 = await getIncomeTotalForAdmin();
      setTotalIncome(response2);
    } catch (err) {
      console.log(err);
    } finally {
      dispatch(setLoading(false));
    }
  };
  useEffect(() => {
    fetchAllUsers();
  }, []);

  const handleOpenEditModal = (user) => {
    setSelectedUser(user);
    setEditFormData({
      username: user?.username || "",
      account: user?.account || "",
      email: user?.email || "",
      mobile: user?.mobile || "",
      country: user?.country || "",
      countryCode: user?.countryCode || "",
    });
    setIsEditModalOpen(true);
  };

  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!selectedUser) return;

    try {
      dispatch(setLoading(true));
      const response = await updateUserDetails(selectedUser._id, editFormData);

      if (response?.success) {
        Swal.fire({
          icon: "success",
          text: response?.message || "User updated successfully",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
        });

        // Update UI
        setAllUsers((prevUsers) =>
          prevUsers.map((user) =>
            user._id === selectedUser._id ? { ...user, ...editFormData } : user
          )
        );

        setIsEditModalOpen(false);
        setSelectedUser(null);
      } else {
        Swal.fire({
          icon: "error",
          text: response?.message || "Failed to update user",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
        });
      }
    } catch (err) {
      console.error("Failed to update user:", err);
      Swal.fire({
        icon: "error",
        text: "Something went wrong!",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
    } finally {
      dispatch(setLoading(false));
    }
  };

  const filteredUsers = allUsers?.filter((user) => {
    if (data === "active") {
      return user.active?.isActive === true;
    } else if (data === "inactive") {
      return user.active?.isActive === false;
    }
    return true; // If no filter, return all users
  });

  const handleBlock = async (id) => {
    try {
      dispatch(setLoading(true));
      const response = await BlockUser(id);
      if (response?.success) {
        Swal.fire({
          icon: "success",
          text: response?.message || "User block/unblock successful",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
        });

        setAllUsers((prevUsers) =>
          prevUsers.map((user) =>
            user._id === id
              ? {
                  ...user,
                  active: {
                    ...user.active,
                    isBlocked: !user.active?.isBlocked,
                  },
                }
              : user
          )
        );
      }
    } catch (error) {
      console.error("Error blocking user:", error);
      Swal.fire({
        icon: "error",
        text: "Something went wrong!",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
    } finally {
      dispatch(setLoading(false));
    }
  };
  const handleBlockIncome = async (id) => {
    try {
      dispatch(setLoading(true));
      const response = await HoldCapitalIncome(id);
      if (response?.success) {
        Swal.fire({
          icon: "success",
          text: response?.message || "User income hold/unhold successful",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
        });

        setAllUsers((prevUsers) =>
          prevUsers.map((user) =>
            user._id === id
              ? {
                  ...user,
                  active: {
                    ...user.active,
                    isCurrentIncomeHold: !user.active?.isCurrentIncomeHold,
                  },
                }
              : user
          )
        );
      }
    } catch (error) {
      console.error("Error blocking user:", error);
      Swal.fire({
        icon: "error",
        text: "Something went wrong!",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
    } finally {
      dispatch(setLoading(false));
    }
  };
  const handleRoiGenerate = async (id) => {
    try {
      dispatch(setLoading(true));
      const response = await RoiGenerate(id);
      if (response?.success) {
        Swal.fire({
          icon: "success",
          text: response?.message || "User ROI status changes successfully",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
        });

        setAllUsers((prevUsers) =>
          prevUsers.map((user) =>
            user._id === id
              ? {
                  ...user,
                  active: {
                    ...user.active,
                    isRoiBlocked: !user.active?.isRoiBlocked,
                  },
                }
              : user
          )
        );
      } else {
        Swal.fire({
          icon: "error",
          text: response?.message || "Something went wrong!",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
        });
      }
    } catch (error) {
      console.error("Error changing ROI status of user:", error);
      Swal.fire({
        icon: "error",
        text: "Something went wrong!",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleCapitalLock = async (id) => {
    try {
      dispatch(setLoading(true));
      const response = await lockUnlockCapitalInvestment(id);
      if (response?.success) {
        Swal.fire({
          icon: "success",
          text: response?.message || "Capital investment lock/unlock successful",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
        });

        // Refresh the users list to get updated data
        fetchAllUsers();
      } else {
        Swal.fire({
          icon: "error",
          text: response?.message || "Something went wrong!",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
        });
      }
    } catch (error) {
      console.error("Error locking/unlocking capital:", error);
      Swal.fire({
        icon: "error",
        text: "Something went wrong!",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleAccess = async (id) => {
    dispatch(setLoading(true));
    try {
      // Ensure id is a string, not an object
      let userId;
      if (typeof id === 'string') {
        userId = id;
      } else if (typeof id === 'object') {
        // Handle ObjectId or { id: '...' } format
        userId = id?.toString ? id.toString() : (id?.id ? id.id : (id?._id ? String(id._id) : String(id)));
      } else {
        userId = String(id);
      }
      
      if (!userId) {
        throw new Error("User ID is required");
      }
      
      console.log("Access User - ID:", userId, "Type:", typeof userId);
      const response = await getUserDashboardAccess({ id: userId });
      if (response?.success) {
        await dispatch(
          loginUser({
            token: response?.token,
            userId: response?.data?._id,
            role: response?.data?.role,
            data: response?.data,
          })
        );
        localStorage.setItem("access", response.admin);
        navigate(AuthenticatedUserRouters.DASHBOARD);
        Swal.fire({
          icon: "success",
          text: response?.message || "Access granted successfully",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
        });
      } else {
        Swal.fire({
          icon: "error",
          text: response?.message || "Failed to grant access",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
        });
      }
    } catch (error) {
      console.error("Access error:", error);
      Swal.fire({
        icon: "error",
        text: error?.response?.data?.message || error?.message || "Something went wrong while granting access!",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
    } finally {
      dispatch(setLoading(false));
    }
  };

  const columns = [
    {
      header: "ID",
      accessor: "id",
      cell: (row, rowIndex) => (
        <span className="font-medium text-white">{rowIndex + 1}</span> // 1-based index
      ),
    },
    {
      header: "Name",
      accessor: "name",
      cell: (row) => (
        <span className="font-medium text-white">{row?.username}</span>
      ),
    },
    {
      header: "User ID",
      accessor: "username",
      cell: (row) => <span className="font-medium text-white">{row?.id}</span>,
    },
    {
      header: "Rank",
      accessor: "rankKey",
      className: "min-w-[120px]",
      cell: (row) => {
        const rankNames = {
          RISING_STAR: "Rising Star",
          SILVER_ACHIEVER: "Silver Achiever",
          GOLD_LEADER: "Gold Leader",
          PLATINUM_PIONEER: "Platinum Pioneer",
          DIAMOND_LEGEND: "Diamond Legend",
          CROWN_EMPEROR: "Crown Emperor"
        };
        const rankColors = {
          RISING_STAR: "bg-gray-500/20 text-gray-400 border border-gray-500/30",
          SILVER_ACHIEVER: "bg-slate-400/20 text-slate-300 border border-slate-400/30",
          GOLD_LEADER: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
          PLATINUM_PIONEER: "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30",
          DIAMOND_LEGEND: "bg-blue-500/20 text-blue-400 border border-blue-500/30",
          CROWN_EMPEROR: "bg-purple-500/20 text-purple-400 border border-purple-500/30"
        };
        // Try multiple possible field names for rank
        const rankKey = (row?.rankKey || row?.rank?.rankKey || row?.user?.rankKey || null);
        if (!rankKey) {
          return (
            <span className="px-2 sm:px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap inline-block bg-gray-600/20 text-gray-500 border border-gray-600/30">
              No Rank
            </span>
          );
        }
        const rankKeyUpper = rankKey.toUpperCase();
        const displayRank = rankNames[rankKeyUpper] || rankKeyUpper || "No Rank";
        return (
          <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap inline-block ${rankColors[rankKeyUpper] || rankColors.RISING_STAR}`}>
            {displayRank}
          </span>
        );
      },
      searchValue: (row) => {
        const rankKey = row?.rankKey || row?.rank?.rankKey || row?.user?.rankKey || "RISING_STAR";
        const rankNames = {
          RISING_STAR: "Rising Star",
          SILVER_ACHIEVER: "Silver Achiever",
          GOLD_LEADER: "Gold Leader",
          PLATINUM_PIONEER: "Platinum Pioneer",
          DIAMOND_LEGEND: "Diamond Legend",
          CROWN_EMPEROR: "Crown Emperor"
        };
        return rankNames[rankKey] || rankKey;
      },
    },
    {
      header: "Investment",
      accessor: "investment",
      cell: (row) => (
        <span className="font-medium text-green-400">
          $ {Number(row?.investment || 0).toFixed(2)}
        </span>
      ),
    },
    {
      header: "Wallet Address",
      accessor: "account",
      cell: (row) => (
        <span className="font-medium text-white">
          {maskWalletAddress(row?.account)}
        </span>
      ),
    },
    {
      header: "Status",
      accessor: "active.isActive",
      cell: (row) => {
        return row?.active?.isActive === true ? (
          <span className="font-semibold text-green-400">Active</span>
        ) : (
          <span className="font-semibold text-red-400">Inactive</span>
        );
      },
      searchValue: (row) => (row?.active?.isActive ? "active" : "inactive"),
    },
    {
      header: "Block/Unblock",
      accessor: "isBlocked",
      exportable: false,
      cell: (row) => {
        return row?.active?.isBlocked === true ? (
          <div
            className="flex items-center justify-center w-full cursor-pointer hover:scale-110 transition-all duration-200 p-2"
            onClick={(e) => {
              e.stopPropagation();
              handleBlock(row?._id);
            }}
            title="Click to unblock user"
          >
            <div className="w-12 h-6 bg-green-500 rounded-full flex items-center justify-end px-1 shadow-lg">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
        ) : (
          <div
            className="flex items-center justify-center w-full cursor-pointer hover:scale-110 transition-all duration-200 p-2"
            onClick={(e) => {
              e.stopPropagation();
              handleBlock(row?._id);
            }}
            title="Click to block user"
          >
            <div className="w-12 h-6 bg-red-500 rounded-full flex items-center justify-start px-1 shadow-lg">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
        );
      },
    },
    {
      header: "Hold Current Income",
      accessor: "isCurrentIncomeHold",
      exportable: false,
      cell: (row) => {
        return row?.active?.isCurrentIncomeHold === true ? (
          <div
            className="flex items-center justify-center w-full cursor-pointer hover:scale-110 transition-all duration-200 p-2"
            onClick={(e) => {
              e.stopPropagation();
              handleBlockIncome(row?._id);
            }}
            title="Click to unhold income"
          >
            <div className="w-12 h-6 bg-green-500 rounded-full flex items-center justify-end px-1 shadow-lg">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
        ) : (
          <div
            className="flex items-center justify-center w-full cursor-pointer hover:scale-110 transition-all duration-200 p-2"
            onClick={(e) => {
              e.stopPropagation();
              handleBlockIncome(row?._id);
            }}
            title="Click to hold income"
          >
            <div className="w-12 h-6 bg-red-500 rounded-full flex items-center justify-start px-1 shadow-lg">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
        );
      },
    },
    {
      header: "Lock/Unlock Capital Investment",
      accessor: "isCapitalLocked",
      exportable: false,
      cell: (row) => {
        // Check if capital is locked - adjust field name based on backend response
        const isLocked = row?.active?.isCapitalLocked === true || row?.isCapitalLocked === true;
        return isLocked ? (
          <div
            className="flex items-center justify-center w-full cursor-pointer hover:scale-110 transition-all duration-200 p-2"
            onClick={(e) => {
              e.stopPropagation();
              handleCapitalLock(row?._id);
            }}
            title="Capital Investment Locked - Click to unlock"
          >
            <div className="w-12 h-6 bg-green-500 rounded-full flex items-center justify-end px-1 shadow-lg">
              <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                <i className="fa-solid fa-lock text-[8px] text-green-500"></i>
              </div>
            </div>
          </div>
        ) : (
          <div
            className="flex items-center justify-center w-full cursor-pointer hover:scale-110 transition-all duration-200 p-2"
            onClick={(e) => {
              e.stopPropagation();
              handleCapitalLock(row?._id);
            }}
            title="Capital Investment Unlocked - Click to lock"
          >
            <div className="w-12 h-6 bg-red-500 rounded-full flex items-center justify-start px-1 shadow-lg">
              <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                <i className="fa-solid fa-lock-open text-[8px] text-red-500"></i>
              </div>
            </div>
          </div>
        );
      },
    },
    {
      header: "User ROI Status",
      accessor: "active.isRoiBlocked",
      exportable: false,
      cell: (row) => {
        return row?.active?.isRoiBlocked === true ? (
          <div
            className="flex items-center justify-center w-full cursor-pointer hover:scale-110 transition-all duration-200 p-2"
            onClick={(e) => {
              e.stopPropagation();
              handleRoiGenerate(row?._id);
            }}
            title="Click to unblock ROI"
          >
            <div className="w-12 h-6 bg-green-500 rounded-full flex items-center justify-end px-1 shadow-lg">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
        ) : (
          <div
            className="flex items-center justify-center w-full cursor-pointer hover:scale-110 transition-all duration-200 p-2"
            onClick={(e) => {
              e.stopPropagation();
              handleRoiGenerate(row?._id);
            }}
            title="Click to block ROI"
          >
            <div className="w-12 h-6 bg-red-500 rounded-full flex items-center justify-start px-1 shadow-lg">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
        );
      },
      searchValue: (row) =>
        row?.active?.isRoiBlocked === true ? "true" : "false",
    },

    {
      header: "Date",
      accessor: "createdAt",
      cell: (row) => (
        <span className="text-slate-300">
          {new Date(row?.createdAt)?.toLocaleDateString()}
        </span>
      ),
      searchValue: (row) => {
        return new Date(row?.createdAt)?.toLocaleDateString();
      },
    },
    {
      header: "Action",
      accessor: "action",
      exportable: false,
      className: "!sticky !right-0 bg-slate-900/98 backdrop-blur-md z-20 border-l border-cyan-400/20",
      cell: (row) => (
        <div className="flex items-center gap-2 flex-nowrap justify-center min-w-[140px]">
          <button
            type="button"
            className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-blue-500 rounded-md hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 cursor-pointer whitespace-nowrap shadow-md hover:shadow-lg min-w-[70px] sm:min-w-[80px] flex-shrink-0 flex items-center justify-center"
            onClick={(e) => {
              e.stopPropagation();
              // Convert _id to string to avoid ObjectId casting issues
              const userId = row?._id?.toString ? row._id.toString() : (row?._id ? String(row._id) : null);
              if (userId) {
                handleAccess(userId);
              } else {
                Swal.fire({
                  icon: "error",
                  text: "User ID not found",
                  toast: true,
                  position: "top-end",
                  showConfirmButton: false,
                  timer: 3000,
                });
              }
            }}
            title="Access user dashboard"
          >
            Access
          </button>
          <button
            type="button"
            className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-green-500 rounded-md hover:bg-green-600 active:bg-green-700 transition-all duration-200 cursor-pointer whitespace-nowrap shadow-md hover:shadow-lg min-w-[50px] sm:min-w-[60px] flex-shrink-0 flex items-center justify-center"
            onClick={(e) => {
              e.stopPropagation();
              handleOpenEditModal(row);
            }}
            title="Edit user details"
          >
            Edit
          </button>
        </div>
      ),
    },
  ];

  const cardData = [
    {
      title: "All Users",
      value: `${Number(totalIncome?.users ?? 0)}`,
      icon: "https://img.icons8.com/3d-fluency/94/group--v2.png",
    },
    {
      title: "Active Users",
      value: ` ${Number(totalIncome?.userActive ?? 0)}`,
      icon: "https://img.icons8.com/3d-fluency/94/group.png",
    },
    {
      title: "Inactive Users",
      value: ` ${Number(totalIncome?.userInactive ?? 0)}`,
      icon: "https://img.icons8.com/3d-fluency/94/group--v4.png",
    },
  ];

  return (
    <div className="space-y-3 sm:space-y-4 md:space-y-5 mt-3 sm:mt-4 md:mt-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {cardData.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            iconImage={item.icon}
            change={item.change}
            changeType={item.changeType}
          />
        ))}
      </div>
      <DataTable
        title={
          data === "active"
            ? "Active Users"
            : data === "inactive"
            ? "Inactive Users"
            : "All Users"
        }
        columns={columns}
        data={filteredUsers}
        pageSize={10}
        dropdownFilters={[
          {
            accessor: "active.isActive",
            label: "Status",
            options: [
              { value: "active", label: "Active" },
              { value: "inactive", label: "Inactive" },
            ],
          },
          {
            accessor: "active.isRoiBlocked",
            label: "ROI Status",
            options: [
              { value: true, label: "Blocked" },
              { value: false, label: "Unblocked" },
            ],
          },
        ]}
      />
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 py-5 bg-black/70 flex justify-center">
          <div className="bg-slate-900 p-4 sm:p-5 md:p-6 rounded-lg shadow-xl w-full max-w-md overflow-y-auto mx-2 sm:mx-0">
            <h2 className="text-xl font-bold text-white mb-4">Edit User</h2>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div className="space-y-2">
                <span className="text-slate-400 text-sm">Name</span>
                <input
                  type="text"
                  name="username"
                  value={editFormData.username}
                  onChange={handleEditInputChange}
                  placeholder="Username"
                  className="w-full p-2 rounded border bg-slate-800 text-white text-sm"
                />
              </div>
              <div className="space-y-2">
                <span className="text-slate-400 text-sm">Wallet Address</span>
                <input
                  type="text"
                  name="account"
                  value={editFormData.account}
                  onChange={handleEditInputChange}
                  placeholder="Wallet Address"
                  className="w-full p-2 rounded border bg-slate-800 text-white text-sm"
                />
              </div>
              <div className="space-y-2">
                <span className="text-slate-400 text-sm">Email</span>
                <input
                  type="email"
                  name="email"
                  value={editFormData.email}
                  onChange={handleEditInputChange}
                  placeholder="Email"
                  className="w-full p-2 rounded border bg-slate-800 text-white text-sm"
                />
              </div>
              <div className="space-y-2">
                <span className="text-slate-400 text-sm">Country Code</span>
                <input
                  type="text"
                  name="countryCode"
                  value={editFormData.countryCode}
                  onChange={handleEditInputChange}
                  placeholder="Country Code"
                  className="w-full p-2 rounded border bg-slate-800 text-white text-sm"
                />
              </div>
              <div className="space-y-2">
                <span className="text-slate-400 text-sm">Mobile Number</span>
                <input
                  type="tel"
                  name="mobile"
                  value={editFormData.mobile}
                  onChange={handleEditInputChange}
                  placeholder="Mobile Number"
                  className="w-full p-2 rounded border bg-slate-800 text-white text-sm"
                />
              </div>
              <div className="space-y-2">
                <span className="text-slate-400 text-sm">Country Name</span>
                <input
                  type="text"
                  name="country"
                  value={editFormData.country}
                  onChange={handleEditInputChange}
                  placeholder="Country Name"
                  className="w-full p-2 rounded border bg-slate-800 text-white text-sm"
                />
              </div>
              <div className="space-y-2">
                <span className="text-slate-400 text-sm">Password</span>
                <input
                  type="text"
                  name="password"
                  value={editFormData.password}
                  onChange={handleEditInputChange}
                  placeholder="Password"
                  className="w-full p-2 rounded border bg-slate-800 text-white text-sm"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditModalOpen(false);
                    setSelectedUser(null);
                  }}
                  className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-500 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-500 cursor-pointer"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllUsers;

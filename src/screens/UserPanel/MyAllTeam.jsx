import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { setLoading } from "../../redux/slices/loadingSlice";
import { getAllTeam } from "../../api/user.api";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { motion } from "framer-motion";

const MyAllTeam = () => {
  const dispatch = useDispatch();
  const [teamData, setTeamData] = useState(null);

  useEffect(() => {
    const fetchTeamData = async () => {
      try {
        dispatch(setLoading(true));
        const response = await getAllTeam();
        if (response?.success) {
          setTeamData(response?.data);
        } else {
          toast.error(response?.message || "Failed to fetch team data");
          setTeamData(null);
        }
      } catch (error) {
        console.error("Error fetching team data:", error);
        toast.error("Failed to fetch team data");
        setTeamData(null);
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchTeamData();
  }, [dispatch]);

  // Table columns for all team members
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
      accessor: "id",
      cell: (row) => (
        <span className="font-medium text-white">{row?.id || "-"}</span>
      ),
    },
    {
      header: "Username",
      accessor: "username",
      cell: (row) => (
        <span className="font-medium text-white">{row?.username || "-"}</span>
      ),
    },
    {
      header: "Wallet Address",
      accessor: "walletAddress",
      cell: (row) => (
        <span className="font-medium text-slate-300 text-sm">
          {row?.walletAddress
            ? `${row.walletAddress.slice(0, 6)}...${row.walletAddress.slice(-4)}`
            : "-"}
        </span>
      ),
    },
    {
      header: "Level",
      accessor: "level",
      cell: (row) => (
        <span className="font-medium text-blue-400">Level {row?.level || 0}</span>
      ),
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
      header: "Status",
      accessor: "active.isActive",
      cell: (row) => (
        <span
          className={`font-medium px-2 py-1 rounded ${
            row?.active?.isActive
              ? "bg-green-500/20 text-green-400"
              : "bg-red-500/20 text-red-400"
          }`}
        >
          {row?.active?.isActive ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      header: "Joined Date",
      accessor: "createdAt",
      cell: (row) => (
        <span className="text-slate-300">
          {row?.createdAt
            ? new Date(row.createdAt).toLocaleDateString()
            : "-"}
        </span>
      ),
    },
  ];

  // Team card component
  const TeamCard = ({ title, members, color }) => {
    if (!members || members.length === 0) {
      return (
        <div className={`card hero-glass border-2 border-dashed ${color}`}>
          <h3 className="text-xl font-bold mb-4">{title}</h3>
          <p className="text-slate-400">No members in this team</p>
        </div>
      );
    }

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`card hero-glass border-2 ${color}`}
      >
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span>{title}</span>
          <span className="text-sm font-normal text-slate-400">
            ({members.length} {members.length === 1 ? "member" : "members"})
          </span>
        </h3>
        <div className="space-y-3">
          {members.map((member, index) => (
            <div
              key={member._id || index}
              className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50"
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-semibold text-white">{member.username}</p>
                  <p className="text-sm text-slate-400">ID: {member.id}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-400">
                    ${Number(member.monthlyBusiness || 0).toFixed(2)}
                  </p>
                  <p className="text-xs text-slate-400">Monthly Business</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                <div>
                  <span className="text-slate-400">Investment: </span>
                  <span className="text-white">
                    ${Number(member.investment || 0).toFixed(2)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400">Status: </span>
                  <span
                    className={
                      member.active?.isActive ? "text-green-400" : "text-red-400"
                    }
                  >
                    {member.active?.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-8 mt-6">
      <div>
        <h1 className="text-3xl font-bold text-white">My All Team</h1>
        <p className="text-slate-400 mt-1">
          View all your team members (direct + indirect referrals) and team
          categorization
        </p>
      </div>

      {teamData && (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="card hero-glass">
              <p className="text-slate-400 text-sm">Total Team Members</p>
              <p className="text-2xl font-bold text-white">
                {teamData.stats?.totalTeamUsers || 0}
              </p>
            </div>
            <div className="card hero-glass">
              <p className="text-slate-400 text-sm">Active Members</p>
              <p className="text-2xl font-bold text-green-400">
                {teamData.stats?.totalActive || 0}
              </p>
            </div>
            <div className="card hero-glass">
              <p className="text-slate-400 text-sm">Inactive Members</p>
              <p className="text-2xl font-bold text-red-400">
                {teamData.stats?.totalInactive || 0}
              </p>
            </div>
            <div className="card hero-glass">
              <p className="text-slate-400 text-sm">Direct Referrals</p>
              <p className="text-2xl font-bold text-blue-400">
                {teamData.stats?.directReferrals || 0}
              </p>
            </div>
          </div>

          {/* All Team Members Table */}
          <div className="card hero-glass">
            <h2 className="text-xl font-bold text-white mb-4">
              All Team Members (Direct + Indirect)
            </h2>
            <DataTable
              columns={columns}
              data={teamData.allTeamMembers || []}
              pageSize={10}
            />
          </div>

          {/* Team A-E Sections */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">
              Team Categorization (Based on Monthly Business)
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              <TeamCard
                title="Team A"
                members={teamData.teamA || []}
                color="border-blue-500/50"
              />
              <TeamCard
                title="Team B"
                members={teamData.teamB || []}
                color="border-purple-500/50"
              />
              <TeamCard
                title="Team C"
                members={teamData.teamC || []}
                color="border-green-500/50"
              />
              <TeamCard
                title="Team D"
                members={teamData.teamD || []}
                color="border-yellow-500/50"
              />
              <TeamCard
                title="Team E"
                members={teamData.teamE || []}
                color="border-orange-500/50"
              />
            </div>
          </div>
        </>
      )}

      {!teamData && (
        <div className="card hero-glass text-center py-12">
          <p className="text-slate-400">No team data available</p>
        </div>
      )}
    </div>
  );
};

export default MyAllTeam;



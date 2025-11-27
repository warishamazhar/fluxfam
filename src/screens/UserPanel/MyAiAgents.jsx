import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { setLoading } from "../../redux/slices/loadingSlice";
import { getMyAiAgents, getUserActiveAiAgent, getAllAiAgents, upgradeAiAgent } from "../../api/user.api";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { useNavigate } from "react-router-dom";
import { AuthenticatedUserRouters } from "../../constants/routes";
import { ethers } from "ethers";
import Swal from "sweetalert2";
import { ArrowUp, Bot } from "lucide-react";

const MyAiAgents = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userInfo = useSelector((state) => state?.isLoggedUser?.data);
  const [myAgents, setMyAgents] = useState([]);
  const [activeAgent, setActiveAgent] = useState(null);
  const [hasActiveAgent, setHasActiveAgent] = useState(false);
  const [availableAgents, setAvailableAgents] = useState([]);
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [selectedAgentForUpgrade, setSelectedAgentForUpgrade] = useState(null);

  useEffect(() => {
    fetchMyAgents();
    fetchActiveAgent();
    fetchAvailableAgents();
  }, []);

  const fetchMyAgents = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getMyAiAgents();
      if (response?.success) {
        setMyAgents(response?.data || []);
      } else {
        toast.error(response?.message || "Failed to fetch your AI Agents");
        setMyAgents([]);
      }
    } catch (error) {
      toast.error("Failed to fetch your AI Agents");
      setMyAgents([]);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const fetchActiveAgent = async () => {
    try {
      const response = await getUserActiveAiAgent();
      if (response?.success) {
        setHasActiveAgent(response.data?.hasActiveAgent || false);
        setActiveAgent(response.data?.activeAgent || null);
      }
    } catch (error) {
      console.error("Failed to fetch active agent:", error);
      setHasActiveAgent(false);
      setActiveAgent(null);
    }
  };

  const fetchAvailableAgents = async () => {
    try {
      const response = await getAllAiAgents();
      if (response?.success) {
        setAvailableAgents(response?.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch available agents:", error);
      setAvailableAgents([]);
    }
  };

  const handleUpgrade = async (agent) => {
    setSelectedAgentForUpgrade(agent);
    setIsUpgrading(true);

    try {
      dispatch(setLoading(true));

      if (!window.ethereum) {
        Swal.fire({
          icon: "error",
          title: "Wallet Not Found",
          text: "Please install a compatible wallet (MetaMask, Trust Wallet, SafePal, Bitget, etc.) that supports USDT on BSC network.",
        });
        setIsUpgrading(false);
        dispatch(setLoading(false));
        return;
      }

      await window.ethereum.request({ method: "eth_requestAccounts" });

      // Switch to BSC network
      try {
        await window.ethereum.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: "0x38" }],
        });
      } catch (switchError) {
        if (switchError.code === 4902) {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: "0x38",
                chainName: "Binance Smart Chain",
                nativeCurrency: {
                  name: "BNB",
                  symbol: "BNB",
                  decimals: 18,
                },
                rpcUrls: ["https://bsc-dataseed1.binance.org/"],
                blockExplorerUrls: ["https://bscscan.com/"],
              },
            ],
          });
        }
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const userAddress = await signer.getAddress();

      if (userAddress.toLowerCase() !== userInfo?.account?.toLowerCase()) {
        throw new Error("Please connect to the registered wallet address.");
      }

      const recipientAddress = import.meta.env.VITE_PAYMENT_ADDRESS;
      if (!recipientAddress) {
        toast.error("Payment address not configured");
        setIsUpgrading(false);
        dispatch(setLoading(false));
        return;
      }

      const USDT_ADDRESS = "0x55d398326f99059fF775485246999027B3197955";
      const USDT_ABI = [
        "function transfer(address to, uint256 amount) returns (bool)",
        "function balanceOf(address account) view returns (uint256)",
        "function decimals() view returns (uint8)",
      ];

      const usdtContract = new ethers.Contract(USDT_ADDRESS, USDT_ABI, signer);
      
      try {
        const decimals = await usdtContract.decimals();
        console.log(`USDT decimals: ${decimals}`);
      } catch (error) {
        console.error("Error fetching USDT decimals:", error);
        throw new Error("Invalid USDT contract on BSC network");
      }
      
      const balance = await usdtContract.balanceOf(userAddress);
      const amountInUSDT = ethers.parseUnits(agent.price.toString(), 18);

      if (balance < amountInUSDT) {
        throw new Error(`Insufficient USDT balance. You need ${agent.price} USDT but have ${ethers.formatUnits(balance, 18)} USDT`);
      }

      toast.info("Please confirm the transaction in your wallet...");
      const tx = await usdtContract.transfer(recipientAddress, amountInUSDT);
      toast.info("Transaction submitted! Waiting for confirmation...");
      
      await tx.wait();
      console.log("Transaction hash:", tx.hash);

      // Send upgrade request
      const response = await upgradeAiAgent(agent.id, {
        txnHash: tx.hash,
        fromWalletAddress: userAddress,
        toWalletAddress: recipientAddress,
        amount: agent.price
      });
      
      if (response?.success) {
        toast.success(`🎉 ${agent.name} upgraded successfully!`);
        
        // Refresh data
        await fetchMyAgents();
        await fetchActiveAgent();
        await fetchAvailableAgents();
        setSelectedAgentForUpgrade(null);
      } else {
        toast.error(response?.message || "Upgrade failed");
      }
    } catch (error) {
      console.error("Upgrade error:", error);
      Swal.fire({
        icon: "error",
        title: "Upgrade Failed",
        text: error.message || "Failed to upgrade AI Agent. Please try again.",
      });
    } finally {
      dispatch(setLoading(false));
      setIsUpgrading(false);
    }
  };

  const columns = [
    {
      header: "S/N",
      accessor: "_id",
      cell: (_, rowIndex) => (
        <span className="font-medium text-white">{rowIndex + 1}</span>
      ),
    },
    {
      header: "Purchase ID",
      accessor: "id",
      cell: (row) => (
        <span className="font-medium text-white">{row?.id || "-"}</span>
      ),
    },
    {
      header: "Agent Name",
      accessor: "agentId.name",
      cell: (row) => (
        <span className="font-medium text-white">
          {row?.agentId?.name || "-"}
        </span>
      ),
    },
    {
      header: "Price",
      accessor: "amount",
      cell: (row) => (
        <span className="font-medium text-green-400">
          ${row?.amount?.toFixed(2) || "0.00"}
        </span>
      ),
    },
    {
      header: "Monthly ROI",
      accessor: "agentId.monthlyReturnPercentMax",
      cell: (row) => (
        <span className="font-medium text-blue-400">
          {row?.agentId?.monthlyReturnPercentMin || 0}% - {row?.agentId?.monthlyReturnPercentMax || 0}%
        </span>
      ),
    },
    {
      header: "Status",
      accessor: "status",
      cell: (row) => (
        <span
          className={`font-medium px-3 py-1 rounded-full text-xs ${
            row?.status === "Completed"
              ? "bg-green-500/20 text-green-400"
              : row?.status === "Pending"
              ? "bg-yellow-500/20 text-yellow-400"
              : "bg-red-500/20 text-red-400"
          }`}
        >
          {row?.status || "-"}
        </span>
      ),
    },
    {
      header: "Purchased At",
      accessor: "purchasedAt",
      cell: (row) => (
        <span className="text-slate-300">
          {row?.purchasedAt
            ? new Date(row.purchasedAt).toLocaleString()
            : row?.createdAt
            ? new Date(row.createdAt).toLocaleString()
            : "-"}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6 mt-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">My AI Agents</h2>
          <p className="text-slate-400 mt-1">
            View all your purchased AI Agents and their details
          </p>
          {hasActiveAgent && activeAgent && (
            <div className="mt-3 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
              <p className="text-sm text-green-300">
                <Bot className="w-4 h-4 inline mr-2" />
                Active Bot: <span className="font-bold">{activeAgent.agentId?.name || 'N/A'}</span>
              </p>
            </div>
          )}
        </div>
        <div className="flex gap-3">
          {hasActiveAgent ? (
            <button
              onClick={() => navigate(AuthenticatedUserRouters.BUY_AI_AGENT)}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2"
            >
              <ArrowUp className="w-5 h-5" />
              Upgrade Bot
            </button>
          ) : (
            <button
              onClick={() => navigate(AuthenticatedUserRouters.BUY_AI_AGENT)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300"
            >
              Buy New Agent
            </button>
          )}
        </div>
      </div>

      {myAgents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {myAgents.map((purchase) => (
            <div
              key={purchase._id}
              className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">
                  {purchase.agentId?.name || "Unknown Agent"}
                </h3>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    purchase.status === "Completed"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {purchase.status}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Purchase Price:</span>
                  <span className="text-green-400 font-semibold">
                    ${purchase.amount?.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Monthly ROI:</span>
                  <span className="text-blue-400 font-semibold">
                    {purchase.agentId?.monthlyReturnPercentMin || 0}% -{" "}
                    {purchase.agentId?.monthlyReturnPercentMax || 0}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Purchase Date:</span>
                  <span className="text-slate-300 text-sm">
                    {purchase.purchasedAt
                      ? new Date(purchase.purchasedAt).toLocaleDateString()
                      : purchase.createdAt
                      ? new Date(purchase.createdAt).toLocaleDateString()
                      : "-"}
                  </span>
                </div>
              </div>

              <div className="border-t border-slate-700 pt-4">
                <p className="text-slate-400 text-sm mb-2">Sponsor Income (On Purchase):</p>
                <div className="grid grid-cols-5 gap-2 text-xs">
                  <div className="text-center">
                    <p className="text-slate-500">L1</p>
                    <p className="text-blue-400 font-semibold">
                      {purchase.agentId?.levelIncome?.level1 || 0}%
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-slate-500">L2</p>
                    <p className="text-blue-400 font-semibold">
                      {purchase.agentId?.levelIncome?.level2 || 0}%
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-slate-500">L3</p>
                    <p className="text-blue-400 font-semibold">
                      {purchase.agentId?.levelIncome?.level3 || 0}%
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-slate-500">L4</p>
                    <p className="text-blue-400 font-semibold">
                      {purchase.agentId?.levelIncome?.level4 || 0}%
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-slate-500">L5</p>
                    <p className="text-blue-400 font-semibold">
                      {purchase.agentId?.levelIncome?.level5 || 0}%
                    </p>
                  </div>
                </div>
              </div>

              {/* Upgrade Button for Active Agent */}
              {hasActiveAgent && 
               activeAgent && 
               purchase.status === "Completed" &&
               purchase._id.toString() === activeAgent._id?.toString() && (
                <div className="border-t border-slate-700 pt-4 mt-4">
                  <p className="text-slate-400 text-sm mb-3">Available Upgrades:</p>
                  <div className="space-y-2">
                    {availableAgents
                      .filter(agent => agent.price > (activeAgent.agentId?.price || 0))
                      .map(agent => (
                        <button
                          key={agent._id}
                          onClick={() => handleUpgrade(agent)}
                          disabled={isUpgrading && selectedAgentForUpgrade?._id === agent._id}
                          className={`w-full py-2 px-4 rounded-lg font-semibold text-sm transition-all duration-300 flex items-center justify-between ${
                            isUpgrading && selectedAgentForUpgrade?._id === agent._id
                              ? "bg-slate-700 text-slate-400 cursor-not-allowed"
                              : "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
                          }`}
                        >
                          <span>
                            Upgrade to {agent.name} (${agent.price})
                          </span>
                          {isUpgrading && selectedAgentForUpgrade?._id === agent._id ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            <ArrowUp className="w-4 h-4" />
                          )}
                        </button>
                      ))}
                    {availableAgents.filter(agent => agent.price > (activeAgent.agentId?.price || 0)).length === 0 && (
                      <p className="text-slate-500 text-sm text-center py-2">
                        No higher tier bots available
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-slate-800 rounded-xl p-12 text-center border border-slate-700">
          <p className="text-slate-400 text-lg mb-4">You haven't purchased any AI Agents yet</p>
          <button
            onClick={() => navigate(AuthenticatedUserRouters.BUY_AI_AGENT)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
          >
            Buy Your First AI Agent
          </button>
        </div>
      )}

      {myAgents.length > 0 && (
        <DataTable
          title="AI Agents Purchase History"
          columns={columns}
          data={myAgents}
          pageSize={10}
        />
      )}
    </div>
  );
};

export default MyAiAgents;


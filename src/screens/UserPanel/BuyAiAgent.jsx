import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ethers } from "ethers";
import Swal from "sweetalert2";
import { setLoading } from "../../redux/slices/loadingSlice";
import { getAllAiAgents, purchaseAiAgent, upgradeAiAgent, getUserActiveAiAgent } from "../../api/user.api";
import { AuthenticatedUserRouters } from "../../constants/routes";
import { Axios } from "../../constants/mainContent";
import { 
  Bot, 
  DollarSign, 
  TrendingUp, 
  Users, 
  CheckCircle, 
  AlertCircle,
  ArrowRight
} from 'lucide-react';

const BuyAiAgent = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userInfo = useSelector((state) => state?.isLoggedUser?.data);
  const [agents, setAgents] = useState([]);
  const [investmentBalance, setInvestmentBalance] = useState(0);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [activeAgent, setActiveAgent] = useState(null);
  const [hasActiveAgent, setHasActiveAgent] = useState(false);

  useEffect(() => {
    fetchAgents();
    fetchInvestmentBalance();
    fetchActiveAgent();
  }, []);
  
  // Update balance when userInfo changes
  useEffect(() => {
    if (userInfo?.investment !== undefined) {
      setInvestmentBalance(userInfo.investment || 0);
    }
  }, [userInfo?.investment]);

  const fetchAgents = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getAllAiAgents();
      if (response?.success) {
        setAgents(response?.data || []);
        console.log("AI Agents fetched:", response?.data);
      } else {
        toast.error(response?.message || "Failed to fetch AI Agents");
        setAgents([]);
      }
    } catch (error) {
      console.error("Error fetching agents:", error);
      toast.error("Failed to fetch AI Agents");
      setAgents([]);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const fetchInvestmentBalance = async () => {
    try {
      // First try to get from Redux state
      if (userInfo?.investment !== undefined) {
        setInvestmentBalance(userInfo.investment || 0);
        return;
      }
      
      // If not in Redux, fetch from API
      const response = await Axios.get("/api/user/get-user");
      if (response?.data?.success && response?.data?.data) {
        const investment = response.data.data.investment || 0;
        setInvestmentBalance(investment);
        console.log("Investment balance fetched from API:", investment);
      } else {
        console.log("User info not found in API response");
      }
    } catch (error) {
      console.error("Failed to fetch investment balance:", error);
      // Set to 0 if fetch fails
      setInvestmentBalance(0);
    }
  };

  const fetchActiveAgent = async () => {
    try {
      const response = await getUserActiveAiAgent();
      if (response?.success) {
        setHasActiveAgent(response.data?.hasActiveAgent || false);
        setActiveAgent(response.data?.activeAgent || null);
        console.log("Active agent:", response.data?.activeAgent);
      }
    } catch (error) {
      console.error("Failed to fetch active agent:", error);
      setHasActiveAgent(false);
      setActiveAgent(null);
    }
  };

  const handleUpgrade = async (agent) => {
    setSelectedAgent(agent);
    setIsPurchasing(true);

    try {
      dispatch(setLoading(true));

      // Same wallet payment flow as purchase
      if (!window.ethereum) {
        Swal.fire({
          icon: "error",
          title: "Wallet Not Found",
          text: "Please install a compatible wallet (MetaMask, Trust Wallet, SafePal, Bitget, etc.) that supports USDT on BSC network.",
        });
        setIsPurchasing(false);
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
        setIsPurchasing(false);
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
        await fetchInvestmentBalance();
        await fetchAgents();
        await fetchActiveAgent();
        setSelectedAgent(null);
        
        setTimeout(() => {
          const shouldRedirect = window.confirm("Would you like to view your AI Agents?");
          if (shouldRedirect) {
            navigate(AuthenticatedUserRouters.MY_AI_AGENTS);
          }
        }, 1000);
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
      setIsPurchasing(false);
    }
  };

  const handlePurchase = async (agent) => {
    setSelectedAgent(agent);
    setIsPurchasing(true);

    try {
      dispatch(setLoading(true));

      // Wallet payment flow - USDT only (any compatible wallet)
      if (!window.ethereum) {
        Swal.fire({
          icon: "error",
          title: "Wallet Not Found",
          text: "Please install a compatible wallet (MetaMask, Trust Wallet, SafePal, Bitget, etc.) that supports USDT on BSC network.",
        });
        setIsPurchasing(false);
        dispatch(setLoading(false));
        return;
      }

      // Check wallet type - any wallet that supports USDT on BSC is allowed
      const walletType = sessionStorage.getItem("walletType");
      if (walletType === "metamask") {
        const isMetaMask = window.ethereum.isMetaMask;
        if (!isMetaMask) {
          throw new Error("Please use MetaMask wallet.");
        }
      } else if (walletType === "trustwallet") {
        const isTrustWallet = window.ethereum.isTrust;
        if (!isTrustWallet) {
          throw new Error("Please use Trust Wallet.");
        }
      } else if (walletType === "safepal") {
        const isSafePal = window.ethereum.isSafePal || navigator.userAgent.toLowerCase().includes("safepal");
        if (!isSafePal) {
          throw new Error("Please use SafePal wallet.");
        }
      } else if (walletType === "bitget") {
        const isBitget = window.ethereum.isBitKeep || window.bitkeep || window.ethereum.isBitget;
        if (!isBitget) {
          throw new Error("Please use Bitget wallet.");
        }
      }
      // If no wallet type specified, allow any wallet that supports ethereum

      // Request account access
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

      // Verify wallet matches registered wallet
      if (userAddress.toLowerCase() !== userInfo?.account?.toLowerCase()) {
        throw new Error("Please connect to the registered wallet address.");
      }

      const recipientAddress = import.meta.env.VITE_PAYMENT_ADDRESS;
      if (!recipientAddress) {
        toast.error("Payment address not configured");
        setIsPurchasing(false);
        dispatch(setLoading(false));
        return;
      }

      // USDT contract details (BSC Network)
      const USDT_ADDRESS = "0x55d398326f99059fF775485246999027B3197955";
      const USDT_ABI = [
        "function transfer(address to, uint256 amount) returns (bool)",
        "function balanceOf(address account) view returns (uint256)",
        "function decimals() view returns (uint8)",
      ];

      const usdtContract = new ethers.Contract(USDT_ADDRESS, USDT_ABI, signer);
      
      // Verify USDT contract and check balance
      try {
        const decimals = await usdtContract.decimals();
        console.log(`USDT decimals: ${decimals}`);
      } catch (error) {
        console.error("Error fetching USDT decimals:", error);
        throw new Error("Invalid USDT contract on BSC network");
      }
      
      // Check USDT balance
      const balance = await usdtContract.balanceOf(userAddress);
      const amountInUSDT = ethers.parseUnits(agent.price.toString(), 18);

      if (balance < amountInUSDT) {
        throw new Error(`Insufficient USDT balance. You need ${agent.price} USDT but have ${ethers.formatUnits(balance, 18)} USDT`);
      }

      // Transfer USDT
      toast.info("Please confirm the transaction in your wallet...");
      const tx = await usdtContract.transfer(recipientAddress, amountInUSDT);
      toast.info("Transaction submitted! Waiting for confirmation...");
      
      await tx.wait();
      console.log("Transaction hash:", tx.hash);

      // Send purchase request with transaction details
      const response = await purchaseAiAgent(agent.id, {
        txnHash: tx.hash,
        fromWalletAddress: userAddress,
        toWalletAddress: recipientAddress,
        amount: agent.price
      });
      
      if (response?.success) {
        toast.success(`🎉 ${agent.name} purchased successfully!`);
        
        // Refresh balance and agents
        await fetchInvestmentBalance();
        await fetchAgents();
        await fetchActiveAgent();
        setSelectedAgent(null);
        
        // Show success message and redirect option
        setTimeout(() => {
          const shouldRedirect = window.confirm("Would you like to view your AI Agents?");
          if (shouldRedirect) {
            navigate(AuthenticatedUserRouters.MY_AI_AGENTS);
          }
        }, 1000);
      } else {
        toast.error(response?.message || "Purchase failed");
      }
    } catch (error) {
      console.error("Purchase error:", error);
      Swal.fire({
        icon: "error",
        title: "Purchase Failed",
        text: error.message || "Failed to purchase AI Agent. Please try again.",
      });
    } finally {
      dispatch(setLoading(false));
      setIsPurchasing(false);
    }
  };

  return (
    <div className="space-y-6 mt-5">
      {/* Header Section */}
      <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-4 bg-white/20 rounded-xl backdrop-blur-sm">
              <Bot className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-2">
                {hasActiveAgent ? "Upgrade AI Agent" : "Buy AI Agent"}
              </h2>
              <p className="text-blue-100 text-sm">
                {hasActiveAgent 
                  ? "Upgrade your AI Agent to unlock higher trading profit percentages"
                  : "Purchase AI Agents to start earning daily trading profits and unlock sponsor income benefits"
                }
              </p>
              {hasActiveAgent && activeAgent && (
                <div className="mt-3 p-3 bg-white/10 rounded-lg border border-white/20">
                  <p className="text-sm text-blue-200">
                    Current Active Bot: <span className="font-bold">{activeAgent.agentId?.name || 'N/A'}</span>
                  </p>
                </div>
              )}
            </div>
          </div>
          
          <div className="mt-6 bg-white/20 rounded-xl p-6 backdrop-blur-sm border border-white/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-100 mb-1">Payment Method</p>
                <p className="text-xl font-bold">USDT (BSC Network)</p>
                <p className="text-xs text-blue-200 mt-1">Pay with USDT from any compatible wallet</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-blue-100 mb-1">Network</p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                  <span className="font-semibold">BSC</span>
                </div>
                <p className="text-xs text-blue-200 mt-1">USDT Only</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Agents Grid */}
      {agents.length === 0 ? (
        <div className="bg-slate-800 rounded-xl p-12 text-center border border-slate-700">
          <Bot className="w-16 h-16 text-slate-500 mx-auto mb-4" />
          <p className="text-slate-400 text-lg mb-2">No AI Agents available at the moment</p>
          <p className="text-slate-500 text-sm">Please contact admin to initialize AI Agents</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent) => {
            const isSelected = selectedAgent?._id === agent._id;
            
            return (
              <div
                key={agent._id}
                className={`relative bg-slate-800 rounded-2xl p-6 border-2 transition-all duration-300 border-slate-700 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20 ${isSelected && isPurchasing ? "ring-2 ring-blue-500" : ""}`}
              >
                {/* Badge */}
                <div className="absolute top-4 right-4">
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    agent.price === 25 
                      ? "bg-blue-500/20 text-blue-400"
                      : agent.price === 50
                      ? "bg-purple-500/20 text-purple-400"
                      : "bg-pink-500/20 text-pink-400"
                  }`}>
                    ${agent.price}
                  </div>
                </div>

                {/* Agent Icon & Name */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                    <Bot className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{agent.name}</h3>
                </div>

                {/* ROI Section */}
                <div className="mb-6 p-4 bg-slate-900/50 rounded-xl border border-slate-700">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-slate-400 text-sm">Monthly Trading Profit</span>
                  </div>
                  <p className="text-2xl font-bold text-green-400">
                    {agent.price === 25 ? "5% - 7%" : agent.price === 50 ? "5% - 10%" : agent.price === 100 ? "5% - 13%" : `${agent.monthlyReturnPercentMin || 5}% - ${agent.monthlyReturnPercentMax || 10}%`}
                  </p>
                  <p className="text-slate-500 text-xs mt-1">Maximum monthly return</p>
                </div>

                {/* Sponsor Income (Purchase-based) */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Users className="w-4 h-4 text-blue-400" />
                    <span className="text-slate-400 text-sm font-semibold">Sponsor Income (On Purchase)</span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <div
                        key={level}
                        className="text-center p-2 bg-slate-900/50 rounded-lg border border-slate-700"
                      >
                        <p className="text-slate-500 text-xs mb-1">L{level}</p>
                        <p className="text-blue-400 font-bold text-sm">
                          {agent.levelIncome?.[`level${level}`] || 0}%
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-300">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span>Daily Trading Profit</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-300">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span>5-Level Sponsor Income (On Purchase)</span>
                  </div>
                </div>

                {/* Purchase/Upgrade Button */}
                {hasActiveAgent ? (
                  <>
                    {activeAgent?.agentId?.price && agent.price > activeAgent.agentId.price ? (
                      <button
                        onClick={() => handleUpgrade(agent)}
                        disabled={isPurchasing}
                        className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                          !isPurchasing
                            ? "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl"
                            : "bg-slate-700 text-slate-400 cursor-not-allowed"
                        }`}
                      >
                        {isPurchasing && isSelected ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Upgrading...</span>
                          </>
                        ) : (
                          <>
                            <span>Upgrade to {agent.name}</span>
                            <ArrowRight className="w-5 h-5" />
                          </>
                        )}
                      </button>
                    ) : (
                      <div className="w-full py-4 rounded-xl bg-slate-700 text-slate-400 text-center">
                        {agent.price <= (activeAgent?.agentId?.price || 0) 
                          ? "Cannot downgrade" 
                          : "Already have this or higher tier"}
                      </div>
                    )}
                  </>
                ) : (
                  <button
                    onClick={() => handlePurchase(agent)}
                    disabled={isPurchasing}
                    className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                      !isPurchasing
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl"
                        : "bg-slate-700 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    {isPurchasing && isSelected ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Processing Payment...</span>
                      </>
                    ) : (
                      <>
                        <span>Purchase</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default BuyAiAgent;

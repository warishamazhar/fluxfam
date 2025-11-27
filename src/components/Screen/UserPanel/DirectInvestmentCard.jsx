import { useState } from "react";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { ethers } from "ethers";
import Swal from "sweetalert2";
import { getMoneySymbol } from "../../../utils/additionalFunc";
import { setLoading } from "../../../redux/slices/loadingSlice";
import { sendPaymentDetail } from "../../../api/user.api";
import { Wallet, TrendingUp, Shield, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const DirectInvestmentCard = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state) => state?.isLoggedUser?.data);
  const [amount, setAmount] = useState("");
  const MINIMUM_AMOUNT = 50;

  const USDT_ADDRESS = "0x55d398326f99059fF775485246999027B3197955";
  const USDT_ABI = [
    "function allowance(address owner, address spender) view returns (uint256)",
    "function approve(address spender, uint256 amount) returns (bool)",
    "function transfer(address to, uint256 amount) returns (bool)",
    "function balanceOf(address account) view returns (uint256)",
    "function decimals() view returns (uint8)",
  ];

  const handleChange = (e) => {
    const value = e.target.value;
    setAmount(value);
  };

  const handleInvest = async () => {
    const numberAmount = Number(amount);

    if (!amount || numberAmount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    if (numberAmount < MINIMUM_AMOUNT) {
      toast.error(`Minimum investment amount is ${getMoneySymbol()}${MINIMUM_AMOUNT}`);
      return;
    }

    try {
      dispatch(setLoading(true));

      if (!window.ethereum) {
        Swal.fire({
          icon: "error",
          title: "Wallet Not Found",
          text: "Please install MetaMask, Trust Wallet, SafePal, or Bitget wallet.",
        });
        return;
      }

      const walletType = sessionStorage.getItem("walletType");
      if (walletType === "safepal") {
        const isSafePal =
          window.ethereum.isSafePal ||
          navigator.userAgent.toLowerCase().includes("safepal");
        if (!isSafePal) {
          throw new Error("Please use SafePal wallet.");
        }
      }
      if (walletType === "metamask") {
        const isMetaMask = window.ethereum.isMetaMask;
        if (!isMetaMask) {
          throw new Error("Please use MetaMask wallet.");
        }
      }
      if (walletType === "trustwallet") {
        const isTrustWallet = window.ethereum.isTrust;
        if (!isTrustWallet) {
          throw new Error("Please use Trust Wallet.");
        }
      }
      if (walletType === "bitget") {
        const isBitget = window.ethereum.isBitKeep || window.bitkeep || window.ethereum.isBitget;
        if (!isBitget) {
          throw new Error("Please use Bitget wallet.");
        }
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
          try {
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
          } catch (addError) {
            console.error("Error adding BSC network:", addError);
            throw new Error("Failed to add BSC network");
          }
        } else {
          throw switchError;
        }
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const userAddress = await signer.getAddress();
      
      if (userAddress.toLowerCase() !== userInfo?.account?.toLowerCase()) {
        throw new Error("Please connect to the registered wallet.");
      }

      const recipientAddress = import.meta.env.VITE_PAYMENT_ADDRESS;
      if (!recipientAddress) {
        toast.error("Payment address not configured");
        return;
      }

      const chainId = await window.ethereum.request({
        method: "eth_chainId",
      });
      if (chainId !== "0x38") {
        throw new Error("Please connect to BSC network first");
      }

      const usdtContract = new ethers.Contract(
        USDT_ADDRESS,
        USDT_ABI,
        signer
      );

      const decimals = await usdtContract.decimals();
      const balance = await usdtContract.balanceOf(userAddress);
      const amountInUSDT = ethers.parseUnits(amount.toString(), decimals);

      if (balance < amountInUSDT) {
        throw new Error("Insufficient USDT balance");
      }

      const tx = await usdtContract.transfer(recipientAddress, amountInUSDT);
      await tx.wait();
      console.log("Transaction hash:", tx.hash);

      // Send payment details to backend
      await sendPaymentDetail({
        txnHash: tx.hash,
        amount: numberAmount,
        toWalletAddress: recipientAddress,
        fromWalletAddress: userAddress,
      });

      Swal.fire({
        icon: "success",
        title: "Investment Successful!",
        text: `Your investment of ${getMoneySymbol()}${numberAmount} has been processed.`,
        timer: 3000,
      });

      setAmount("");
    } catch (error) {
      console.error("Error during investment:", error);
      Swal.fire({
        icon: "error",
        title: "Investment Failed",
        text: error.message || "Failed to complete investment. Please try again.",
      });
    } finally {
      dispatch(setLoading(false));
    }
  };

  const numberAmount = Number(amount);
  const isAmountValid = amount && numberAmount >= MINIMUM_AMOUNT;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 border border-blue-800/30 rounded-3xl p-8 shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-transparent to-cyan-600/5"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-blue-500/10 via-transparent to-transparent rounded-full blur-3xl"></div>

      {/* Header */}
      <div className="relative flex items-center gap-4 mb-6">
        <div className="p-4 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-2xl shadow-lg shadow-blue-500/10">
          <TrendingUp className="w-8 h-8 text-blue-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Direct Investment</h2>
          <p className="text-slate-400 text-sm">Invest directly using your wallet</p>
        </div>
      </div>

      {/* Investment Form */}
      <div className="relative space-y-6">
        <div>
          <label className="text-sm text-slate-400 mb-2 block flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Investment Amount ({getMoneySymbol()})
          </label>
          <input
            type="number"
            value={amount}
            onChange={handleChange}
            min={MINIMUM_AMOUNT}
            placeholder={`Enter amount (minimum ${getMoneySymbol()}${MINIMUM_AMOUNT})`}
            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-4 px-4 text-white text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
          />
          {amount && numberAmount < MINIMUM_AMOUNT && (
            <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
              <Shield className="w-3 h-3" />
              Minimum investment amount is {getMoneySymbol()}{MINIMUM_AMOUNT}
            </p>
          )}
        </div>

        <div className="text-xs text-slate-400 p-4 bg-slate-900/50 rounded-xl border border-slate-700/50">
          <p className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-green-400" />
            <span className="font-semibold text-white">Secure Investment</span>
          </p>
          <p>• Minimum investment: {getMoneySymbol()}{MINIMUM_AMOUNT}</p>
          <p>• Payment will be processed via USDT on BSC network</p>
          <p>• Ensure you're connected to the registered wallet address</p>
        </div>

        <motion.button
          onClick={handleInvest}
          disabled={!isAmountValid}
          className={`w-full p-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
            !isAmountValid
              ? "bg-slate-700 text-slate-400 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-500 hover:to-cyan-500 shadow-lg shadow-blue-600/30"
          }`}
          whileHover={isAmountValid ? { scale: 1.02 } : {}}
          whileTap={isAmountValid ? { scale: 0.98 } : {}}
        >
          <Wallet className="w-5 h-5" />
          {!isAmountValid
            ? `Minimum ${getMoneySymbol()}${MINIMUM_AMOUNT} Required`
            : `Invest ${getMoneySymbol()}${amount || MINIMUM_AMOUNT}`}
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default DirectInvestmentCard;


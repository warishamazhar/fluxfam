import { Axios } from "../constants/mainContent";

const userApi = "/user";

export const loginUser = async (payload) => {
  try {
    const response = await Axios.post("/api/auth/login", payload);
    return response.data;
  } catch (error) {
    // Optional: handle Axios error shape
    if (error.response && error.response.data) {
      return { error: true, message: error.response.data.message };
    }
    return { error: true, message: "Something went wrong." };
  }
};

export async function getIncomeWeakData() {
  try {
    const response = await Axios.get(`${userApi}/7-days-history`);
    return response?.data;
  } catch (error) {
    return error;
  }
}

export async function sendPaymentDetail(payload) {
  try {
    const response = await Axios.post(`${userApi}/investment`, payload);
    return response?.data;
  } catch (error) {
    return error;
  }
}

export async function getPackageInfo() {
  try {
    const response = await Axios.get(`${userApi}/get-all-packages`);
    return response?.data;
  } catch (error) {
    return error;
  }
}

export async function getDirectUsers() {
  try {
    const response = await Axios.get(`${userApi}/get-myteams`);
    return response?.data;
  } catch (error) {
    return error;
  }
}

export async function getAllTeam() {
  try {
    const response = await Axios.get(`${userApi}/get-all-team`);
    return response?.data;
  } catch (error) {
    return error;
  }
}

export async function getReferralPartners() {
  try {
    const response = await Axios.get(`${userApi}/get-partners`);
    return response?.data;
  } catch (error) {
    return error;
  }
}

export async function tradeInAi() {
  try {
    const response = await Axios.get(`${userApi}/calculate-roi`);
    return response?.data;
  } catch (error) {
    return error;
  }
}

export async function getEarningHistory() {
  try {
    const response = await Axios.get(`${userApi}/get-earning-history`);
    return response?.data;
  } catch (error) {
    return error;
  }
}

export const getAllInvestmentHistory = async () => {
  try {
    const response = await Axios.get(`${userApi}/get-investment-reports`);
    return response?.data;
  } catch (error) {
    return error;
  }
};

// New Income API structure using /user/income/:type/history
export const getIncomeHistoryByType = async (incomeType) => {
  try {
    const response = await Axios.get(`${userApi}/income/${incomeType}/history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

// Legacy APIs - keeping for backward compatibility but will be deprecated
export const getAllTradingIncomeHistory = async () => {
  try {
    // Try new API first
    const response = await Axios.get(`${userApi}/income/TRADING_PROFIT/history`);
    if (response?.data?.success) {
      return {
        success: true,
        data: {
          history: response.data.data.history || [],
          totalIncome: response.data.data.history?.reduce((sum, item) => sum + (item.amount || 0), 0) || 0,
          todayTotal: 0 // Calculate from history if needed
        }
      };
    }
    // Fallback to old API
    const oldResponse = await Axios.get(`${userApi}/get-tradingprofit-history`);
    return oldResponse?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllUserLevelIncomeHistory = async () => {
  try {
    // Try new API first (AI_AGENT_SPONSOR is the new name for level income)
    const response = await Axios.get(`${userApi}/income/AI_AGENT_SPONSOR/history`);
    if (response?.data?.success) {
      return {
        success: true,
        data: {
          history: response.data.data.history || [],
          totalIncome: response.data.data.history?.reduce((sum, item) => sum + (item.amount || 0), 0) || 0,
          todayTotal: 0
        }
      };
    }
    // Fallback to old API
    const oldResponse = await Axios.get(`${userApi}/get-levelincome-history`);
    return oldResponse?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllUserReferralIncomeHistory = async () => {
  try {
    // Try new API first
    const response = await Axios.get(`${userApi}/income/REFERRAL/history`);
    if (response?.data?.success) {
      return {
        success: true,
        data: {
          history: response.data.data.history || [],
          totalIncome: response.data.data.history?.reduce((sum, item) => sum + (item.amount || 0), 0) || 0,
          todayTotal: 0
        }
      };
    }
    // Fallback to old API
    const oldResponse = await Axios.get(`${userApi}/get-referralincome-history`);
    return oldResponse?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllUserRankRewardHistory = async () => {
  try {
    // Try new API first (REWARD_AWARD is the new name for rank reward)
    const response = await Axios.get(`${userApi}/income/REWARD_AWARD/history`);
    if (response?.data?.success) {
      return {
        success: true,
        data: {
          history: response.data.data.history || [],
          totalIncome: response.data.data.history?.reduce((sum, item) => sum + (item.amount || 0), 0) || 0,
          todayTotal: 0
        }
      };
    }
    // Fallback to old API
    const oldResponse = await Axios.get(`${userApi}/get-rankreward-history`);
    return oldResponse?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

// New income types APIs
export const getAllUserTeamBonusHistory = async () => {
  try {
    const response = await Axios.get(`${userApi}/income/TEAM_BONUS/history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllUserSalaryHistory = async () => {
  try {
    const response = await Axios.get(`${userApi}/income/SALARY/history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllUserRoyaltyHistory = async () => {
  try {
    const response = await Axios.get(`${userApi}/income/ROYALTY_CLUB/history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllUserBDFHistory = async () => {
  try {
    const response = await Axios.get(`${userApi}/income/BDF/history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllUserOverrideHistory = async () => {
  try {
    const response = await Axios.get(`${userApi}/income/OVERRIDE/history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};


export const getAllUserTransactions = async () => {
  try {
    const response = await Axios.get(`${userApi}/all-transactions`);
    return response?.data;
  } catch (error) {
    return error;
  }
};

export const getAllUserWithdrawalHistory = async () => {
  try {
    const response = await Axios.get(`${userApi}/get-withdrawal-history`);
    return response?.data;
  } catch (error) {
    return error;
  }
};

export const getAllUserIncomeHistory = async () => {
  try {
    const response = await Axios.get(`${userApi}/get-income-history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllUserUserRoiHistory = async () => {
  try {
    const response = await Axios.get(`${userApi}/get-referralincome-history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllGenerationRoiHistory = async () => {
  try {
    const response = await Axios.get(`${userApi}/generation-roi-history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllDepositWalletHistory = async () => {
  try {
    const response = await Axios.get(
      `${userApi}/tx/get-deposit-history-manually`
    );
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const updateProfile = async (payload) => {
  try {
    const response = await Axios.post(`${userApi}/update-profile`, payload);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const walletDepositRequest = async (payload) => {
  try {
    const response = await Axios.post(
      `${userApi}/tx/deposit-amount-wallet`,
      payload
    );
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const generateWithdrawalRequest = async (payload) => {
  try {
    const response = await Axios.post(
      `${userApi}/tx/withdrawal-request`,
      payload
    );
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const createTicket = async (payload) => {
  try {
    const response = await Axios.post(
      `${userApi}/support/ticket-raise`,
      payload
    );
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllRaisedTickets = async () => {
  try {
    const response = await Axios.get(`${userApi}/support/get-history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const transferFunds = async (payload) => {
  try {
    const response = await Axios.post(`${userApi}/verify-transfer`, payload);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const verifyPayment = async (payload) => {
  try {
    const response = await Axios.post(`${userApi}/add-fund`, payload);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const sendOtp = async (payload) => {
  try {
    const response = await Axios.post(`${userApi}/add-fund`, payload);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const verifyOtp = async (payload) => {
  try {
    const response = await Axios.post(`${userApi}/verify-otp`, payload);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const verifyUser = async (payload) => {
  try {
    const response = await Axios.post(
      `${userApi}/get-name-by-username`,
      payload
    );
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllUserFundTransferHistory = async () => {
  try {
    const response = await Axios.get(`${userApi}/addfund-history`);
    return response?.data;
  } catch (error) {
    return error;
  }
};

export const getOptForWithdrawal = async () => {
  try {
    const response = await Axios.get(`${userApi}/tx/get-otp-for-withdrawal`);
    return response?.data;
  } catch (error) {
    return error;
  }
};

export const verifyWithdrawalDetails = async (payload) => {
  try {
    const response = await Axios.post(
      `${userApi}/tx/withdrawal-request`,
      payload
    );
    return response?.data;
  } catch (error) {
    return error;
  }
};

export const investInDollarBank = async (payload) => {
  try {
    const response = await Axios.post(
      `${userApi}/dollar-bank/invest`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response?.data;
  } catch (error) {
    return error?.response?.data || error;
  }
};

export const getUserDollarBankInvestments = async () => {
  try {
    const response = await Axios.get(`${userApi}/dollar-bank/my-investments`);
    return response?.data;
  } catch (error) {
    return error?.response?.data || error;
  }
};

export const requestDollarBankWithdrawal = async (payload) => {
  try {
    const response = await Axios.post(
      `${userApi}/dollar-bank/withdraw`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response?.data;
  } catch (error) {
    return error?.response?.data || error;
  }
};

export const investInDollarBankFromWithdrawalWallet = async (payload) => {
  try {
    const response = await Axios.post(
      `${userApi}/dollar-bank/invest-from-withdrawal-wallet`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response?.data;
  } catch (error) {
    return error?.response?.data || error;
  }
};

// AI Agent APIs
export const getAllAiAgents = async () => {
  try {
    const response = await Axios.get(`${userApi}/ai-agent/get-all`);
    return response?.data;
  } catch (error) {
    console.error("Get AI Agents error:", error);
    return { success: false, message: error?.response?.data?.message || error.message || "API error" };
  }
};

export const purchaseAiAgent = async (agentId, paymentData = null) => {
  try {
    const payload = { agentId };
    if (paymentData) {
      payload.txnHash = paymentData.txnHash;
      payload.fromWalletAddress = paymentData.fromWalletAddress;
      payload.toWalletAddress = paymentData.toWalletAddress;
      payload.amount = paymentData.amount;
    }
    const response = await Axios.post(`${userApi}/ai-agent/purchase`, payload);
    return response?.data;
  } catch (error) {
    console.error("Purchase AI Agent error:", error);
    return { success: false, message: error?.response?.data?.message || error.message || "API error" };
  }
};

export const getMyAiAgents = async () => {
  try {
    const response = await Axios.get(`${userApi}/ai-agent/my-agents`);
    return response?.data;
  } catch (error) {
    console.error("Get My AI Agents error:", error);
    return { success: false, message: error?.response?.data?.message || error.message || "API error" };
  }
};

export const getAiAgentPurchaseHistory = async () => {
  try {
    const response = await Axios.get(`${userApi}/ai-agent/purchase-history`);
    return response?.data;
  } catch (error) {
    console.error("Get AI Agent Purchase History error:", error);
    return { success: false, message: error?.response?.data?.message || error.message || "API error" };
  }
};

export const getUserActiveAiAgent = async () => {
  try {
    const response = await Axios.get(`${userApi}/ai-agent/active-agent`);
    return response?.data;
  } catch (error) {
    console.error("Get User Active AI Agent error:", error);
    return { success: false, message: error?.response?.data?.message || error.message || "API error" };
  }
};

export const upgradeAiAgent = async (agentId, paymentData = null) => {
  try {
    const payload = { agentId };
    if (paymentData) {
      payload.txnHash = paymentData.txnHash;
      payload.fromWalletAddress = paymentData.fromWalletAddress;
      payload.toWalletAddress = paymentData.toWalletAddress;
      payload.amount = paymentData.amount;
    }
    const response = await Axios.post(`${userApi}/ai-agent/upgrade`, payload);
    return response?.data;
  } catch (error) {
    console.error("Upgrade AI Agent error:", error);
    return { success: false, message: error?.response?.data?.message || error.message || "API error" };
  }
};

export const getUserRank = async () => {
  try {
    const response = await Axios.get(`${userApi}/get-user-rank`);
    return response?.data;
  } catch (error) {
    console.error("Get User Rank error:", error);
    return { success: false, message: error?.response?.data?.message || error.message || "API error" };
  }
};

export const getSalaryEligibility = async () => {
  try {
    const response = await Axios.get(`${userApi}/get-salary-eligibility`);
    return response?.data;
  } catch (error) {
    console.error("Get Salary Eligibility error:", error);
    return { success: false, message: error?.response?.data?.message || error.message || "API error" };
  }
};

export const getRoyaltyEligibility = async () => {
  try {
    const response = await Axios.get(`${userApi}/get-royalty-eligibility`);
    return response?.data;
  } catch (error) {
    console.error("Get Royalty Eligibility error:", error);
    return { success: false, message: error?.response?.data?.message || error.message || "API error" };
  }
};

export const getRankRewardEligibility = async () => {
  try {
    const response = await Axios.get(`${userApi}/get-rank-reward-eligibility`);
    return response?.data;
  } catch (error) {
    console.error("Get Rank Reward Eligibility error:", error);
    return { success: false, message: error?.response?.data?.message || error.message || "API error" };
  }
};
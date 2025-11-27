import { Axios } from "../constants/mainContent";

const adminApi = "/admin";

export const adminLogin = async (payload) => {
  try {
    const response = await Axios.post(`${adminApi}/login`, payload);
    return response?.data;
  } catch (error) {
    return error;
  }
};

export const getAllUsers = async () => {
  try {
    const response = await Axios.get(`${adminApi}/all-users`);
    return response?.data;
  } catch (error) {
    return error;
  }
};

export const getIncomeTotalForAdmin = async () => {
  try {
    const response = await Axios.get(`${adminApi}/dashboard-stats`);
    return response?.data;
  } catch (error) {
    return error;
  }
};

export async function BlockUser(id) {
  try {
    const response = await Axios.get(`${adminApi}/user-block/${id}`);
    return response?.data;
  } catch (error) {
    return error?.response?.data;
  }
}
export async function HoldCapitalIncome(id) {
  try {
    const response = await Axios.get(`${adminApi}/user-currentIncome-hold/${id}`);
    return response?.data;
  } catch (error) {
    return error?.response?.data;
  }
}

export async function lockUnlockCapitalInvestment(id) {
  try {
    const response = await Axios.get(`${adminApi}/user-capital-lock/${id}`);
    return response?.data;
  } catch (error) {
    return error?.response?.data;
  }
}

export async function RoiGenerate(id) {
  try {
    const response = await Axios.get(`${adminApi}/user-roi-block/${id}`);
    return response?.data;
  } catch (error) {
    return error?.response?.data;
  }
}

export async function updateUserDetails(id, payload) {
  try {
    const response = await Axios.post(
      `${adminApi}/update-user-info/${id}`,
      payload
    );
    return response?.data;
  } catch (error) {
    return error?.response?.data;
  }
}

export async function getUserDashboardAccess(id) {
  try {
    const response = await Axios.post(`${adminApi}/get-dashboard-access`, { id });
    return response?.data;
  } catch (error) {
    return error?.response?.data;
  }
}

export async function getTransactionHistoryForAdmin() {
  try {
    const response = await Axios.get(`${adminApi}/recent-transactions`);
    return response?.data;
  } catch (error) {
    return error;
  }
}

export const getAllTransactions = async () => {
  try {
    const response = await Axios.get(`${adminApi}/all-transactions`);
    return response?.data;
  } catch (error) {
    return error;
  }
};

export async function withdrawalRequestApproveReject(id, status) {
  try {
    const response = await Axios.post(
      `${adminApi}/tx/withdrawal-accepted`,
      { id, status }
    );
    return response?.data;
  } catch (error) {
    return error?.response?.data;
  }
}

export const getAllWithdrawalRequests = async () => {
  try {
    const response = await Axios.get(`${adminApi}/get-withdrawal-history`);
    return response?.data;
  } catch (error) {
    return error;
  }
};
export const getAllApprovedWithdrawalRequests = async () => {
  try {
    const response = await Axios.get(
      `${adminApi}/get-approved-withdrawal-request`
    );
    return response?.data;
  } catch (error) {
    return error;
  }
};
export const getAllRejectedWithdrawalRequests = async () => {
  try {
    const response = await Axios.get(
      `${adminApi}/get-rejected-withdrawal-request`
    );
    return response?.data;
  } catch (error) {
    return error;
  }
};


export const getAllTradingList = async () => {
  try {
    const response = await Axios.get(`${adminApi}/get-tradingprofit-history`);
    return response?.data;
  } catch (error) {
    return error;
  }
};

export const getAllIncomeHistory = async ({ page = 1 }) => {
  try {
    const response = await Axios.get(`${adminApi}/income-history`, {
      params: { page },
    });
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllReferralIncomeHistory = async () => {
  try {
    const response = await Axios.get(`${adminApi}/get-referralincome-history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllLevelIncomeHistory = async () => {
  try {
    const response = await Axios.get(`${adminApi}/get-levelincome-history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};


export const getAllRankRewardHistory = async () => {
  try {
    const response = await Axios.get(`${adminApi}/get-rankreward-history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

// New income APIs using /admin/income/:type/history
export const getAllAdminTradingProfitHistory = async () => {
  try {
    const response = await Axios.get(`${adminApi}/income/TRADING_PROFIT/history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllAdminOverrideHistory = async () => {
  try {
    const response = await Axios.get(`${adminApi}/income/OVERRIDE/history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllAdminTeamBonusHistory = async () => {
  try {
    const response = await Axios.get(`${adminApi}/income/TEAM_BONUS/history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllAdminSalaryHistory = async () => {
  try {
    const response = await Axios.get(`${adminApi}/income/SALARY/history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllAdminBDFHistory = async () => {
  try {
    const response = await Axios.get(`${adminApi}/income/BDF/history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllAdminRoyaltyHistory = async () => {
  try {
    const response = await Axios.get(`${adminApi}/income/ROYALTY_CLUB/history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllAdminRewardAwardHistory = async () => {
  try {
    const response = await Axios.get(`${adminApi}/income/REWARD_AWARD/history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllAdminAiAgentSponsorHistory = async () => {
  try {
    // Use new API endpoint for AI_AGENT_SPONSOR income type
    const response = await Axios.get(`${adminApi}/income/AI_AGENT_SPONSOR/history`);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export async function getPackageInfoAdmin() {
  try {
    const response = await Axios.get(`${adminApi}/package/get-all-packages`);
    return response?.data;
  } catch (error) {
    return error?.response?.data || error;
  }
}

export const createPackageAdmin = async (payload) => {
  try {
    const response = await Axios.post(`${adminApi}/package/create`, payload);
    return response?.data;
  } catch (error) {
    return error?.response?.data || error;
  }
};

export const updatePackageAdmin = async (id, payload) => {
  try {
    if (!id) {
      return { success: false, message: "Package ID is required" };
    }
    const response = await Axios.put(
      `${adminApi}/package/update/${id}`,
      payload
    );
    return response?.data;
  } catch (error) {
    return error?.response?.data || error;
  }
};

export const deletePackageAdmin = async (id) => {
  try {
    if (!id) {
      return { success: false, message: "Package ID is required" };
    }
    const response = await Axios.delete(`${adminApi}/package/delete?packageId=${id}`);
    return response?.data;
  } catch (error) {
    return error?.response?.data || error;
  }
};

export const AddUserFund = async (payload) => {
  try {
    const response = await Axios.post(`${adminApi}/fund/add`, payload);
    return response?.data;
  } catch (error) {
    return { success: false, message: error.message || "API error" };
  }
};

export const getAllAddFundHistory = async () => {
  try {
    const response = await Axios.get(`${adminApi}/fund/get-fund-history`);
    return response?.data;
  } catch (error) {
    return error;
  }
};

export const getAddFundRequests = async () => {
  try {
    const response = await Axios.get(`${adminApi}/tx/get-deposit-history`);
    return response?.data;
  } catch (error) {
    return error;
  }
};

export const addFundAcceptReject = async (id, payload) => {
  try {
    const response = await Axios.put(
      `${adminApi}/tx/deposit-amount-admin/${id}`,
      payload
    );
    return response?.data;
  } catch (error) {
    return error;
  }
};

export const getUserFundAccepted = async () => {
  try {
    const response = await Axios.get(
      `${adminApi}/tx/get-completed-deposit-history-manually`
    );
    return response?.data;
  } catch (error) {
    return error;
  }
};

export const getUserFundRejected = async () => {
  try {
    const response = await Axios.get(
      `${adminApi}/tx/get-rejected-deposit-history-manually`
    );
    return response?.data;
  } catch (error) {
    return error;
  }
};

export async function createRankAndReward(payload) {
  try {
    const response = await Axios.post(`${adminApi}/reward/create`, payload);
    return response?.data;
  } catch (error) {
    return error?.response?.data;
  }
}

export async function getRankAndReward() {
  try {
    const response = await Axios.get(`${adminApi}/reward/get-admin-reports`);
    return response?.data;
  } catch (error) {
    return error?.response?.data;
  }
}

export async function updateRewardAndRank(id, payload) {
  try {
    const response = await Axios.put(
      `${adminApi}/reward/update/${id}`,
      payload
    );
    return response?.data;
  } catch (error) {
    return error?.response?.data;
  }
}

export async function rankAndRewardStatus(id) {
  try {
    const response = await Axios.put(`${adminApi}/reward/status/${id}`);
    return response?.data;
  } catch (error) {
    return error?.response?.data;
  }
}

// Deprecated - Global Achievers Club doesn't exist in new system

export async function getAllTickets() {
  try {
    const response = await Axios.get(`${adminApi}/support/get-all-reports`);
    return response?.data;
  } catch (error) {
    return error?.response?.data;
  }
}

export async function getAllClosedTickets() {
  try {
    const response = await Axios.get(`${adminApi}/support/get-approved-support`);
    return response?.data;
  } catch (error) {
    return error?.response?.data;
  }
}

export async function closeTicket(id, payload) {
  try {
    const response = await Axios.put(`${adminApi}/support/ticket-response/${id}`, payload);
    return response?.data;
  } catch (error) {
    return error?.response?.data;
  }
}


export async function requestWithdrawalStatus(payload) {
  try {
    const response = await Axios.post(`${adminApi}/tx/withdrawal-accepted`, payload
    );
    return response?.data;
  } catch (error) {
    return error?.response.data;
  }
}

export async function getAllPackageBuyers() {
  try {
    const response = await Axios.get(`${adminApi}/package/get-package-buyers`);
    return response?.data;
  } catch (error) {
    return error?.response?.data || error;
  }
}

export async function getIncomeTotalForAdminIncome() {
  try {
    const response = await Axios.get(`${adminApi}/get-income-summary`);
    return response?.data;
  } catch (error) {
    return error;
  }
}

export async function changeAdminPassword(payload) {
  try {
    const response = await Axios.put(`${adminApi}/password-change`, payload);
    return response?.data;
  } catch (error) {
    return error?.response?.data;
  }
}

export const getDollarBankSummary = async () => {
  try {
    const response = await Axios.get(`${adminApi}/dollar-bank/summary`);
    return response?.data;
  } catch (error) {
    return error?.response?.data || error;
  }
};

export const getAllDollarBankUsers = async () => {
  try {
    const response = await Axios.get(`${adminApi}/dollar-bank/all-users`);
    return response?.data;
  } catch (error) {
    return error?.response?.data || error;
  }
};

export const getAllDollarBankWithdrawalRequests = async () => {
  try {
    const response = await Axios.get(`${adminApi}/dollar-bank/withdrawal-requests`);
    return response?.data;
  } catch (error) {
    return error?.response?.data || error;
  }
};

export const updateDollarBankWithdrawalStatus = async (payload) => {
  try {
    const response = await Axios.post(
      `${adminApi}/dollar-bank/withdrawal-approve-reject`,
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

export const getUserRank = async (userId) => {
  try {
    const response = await Axios.get(`${adminApi}/user-rank/${userId}`);
    return response?.data;
  } catch (error) {
    console.error("Get User Rank error:", error);
    return { success: false, message: error?.response?.data?.message || error.message || "API error" };
  }
};
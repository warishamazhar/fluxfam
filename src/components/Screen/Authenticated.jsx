import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import {
  AuthenticatedAdminRouters,
  AuthenticatedUserRouters,
} from "../../constants/routes";
import DashboardLayout2 from "../../screens/UserPanel/DashboardLayout2";
import Dashboard1 from "../../screens/UserPanel/Dashboard1";
import InvestmentPage from "../../screens/UserPanel/InvestmentPage";
import Teams from "../../screens/UserPanel/Teams";
import MyAllTeam from "../../screens/UserPanel/MyAllTeam";
import Referrals from "../../screens/UserPanel/Referrals";
import ProfilePage from "../../screens/UserPanel/ProfilePage";
import { useSelector } from "react-redux";
import MyEarningsPage from "../../screens/UserPanel/MyEarningsPage";
import RequestWithdrawal from "../../screens/UserPanel/RequestWithdrawal";
import SalaryWallet from "../../screens/UserPanel/SalaryWallet";
import TradingProfitWallet from "../../screens/UserPanel/TradingProfitWallet";
import AllUsers from "../../screens/AdminPanel/AllUsers";
import ActiveUsers from "../../screens/AdminPanel/ActiveUsers";
import InactiveUsers from "../../screens/AdminPanel/InactiveUsers";
import WithdrawalRequest from "../../screens/AdminPanel/WithdrawalRequest";
import ApprovedWithdrawal from "../../screens/AdminPanel/ApprovedWithdrawal";
import RejectedWithdrawal from "../../screens/AdminPanel/RejectedWithdrawal";
import TotalTransactions from "../../screens/AdminPanel/TotalTransactions";
import TradingList from "../../screens/AdminPanel/TradingList";
import IncomeHistory from "../../screens/AdminPanel/IncomeHistory";
import ReferralIncomeHistory from "../../screens/AdminPanel/ReferralIncomeHistory";
import LevelIncomeHistory from "../../screens/AdminPanel/LevelIncomeHistory";
import RankRewardHistory from "../../screens/AdminPanel/RankRewardHistory";
import InvestmentHistoryPage from "../../screens/UserPanel/InvestmentHistoryPage";
import AiAgentPurchaseHistoryPage from "../../screens/UserPanel/AiAgentPurchaseHistoryPage";
import TradingIncomeHistory from "../../screens/UserPanel/TradingIncomeHistory";
import LevelIncomeHistoryPage from "../../screens/UserPanel/LevelIncomeHistoryPage";
import UserReferralIncomeHistory from "../../screens/UserPanel/UserReferralIncomeHistory";
import Transactions from "../../screens/UserPanel/Transactions";
import WithdrawalHistory from "../../screens/UserPanel/WithdrawalHistory";
import UserIncomeHistory from "../../screens/UserPanel/UserIncomeHistory";
import UserTransactions from "../../screens/UserPanel/UserTransactions";
import UserRoiHistory from "../../screens/UserPanel/UserRoiHistory";
import GenerationRoiHistory from "../../screens/UserPanel/GenerationRoiHistory";
import WalletDepositPage from "../../screens/UserPanel/WalletDepositPage";
import DepositWalletHistory from "../../screens/UserPanel/DepositWalletHistory";
import ManagePackage from "../../screens/AdminPanel/ManagePackages";
import AddFund from "../../screens/AdminPanel/AddFund";
import AddFundHistory from "../../screens/AdminPanel/AddFundHistory";
import UserFundRequest from "../../screens/AdminPanel/UserFundRequest";
import UserFundAccepted from "../../screens/AdminPanel/UserFundAccepted";
import UserFundRejected from "../../screens/AdminPanel/UserFundRejected";
import ManageRankAndReward from "../../screens/AdminPanel/ManageRankAndReward";
import PendingTickets from "../../screens/AdminPanel/PendingTickets";
import ClosedTickets from "../../screens/AdminPanel/ClosedTickets";
import AiTrade from "./UserPanel/AiTrade";
import InvestmentReport from "../../screens/UserPanel/InvestmentReport";
import RaiseTicket from "../../screens/UserPanel/RaiseTicket";
import RaiseTicketHistory from "../../screens/UserPanel/RaiseTicketHistory";
import UserFundTransfer from "../../screens/UserPanel/UserFundTransfer";
import UserFundTransferHistory from "../../screens/UserPanel/UserFundTransferHistory";
// import DollarBankPage from "../../screens/UserPanel/DollarBankPage";
import ChangePassword from "../../screens/AdminPanel/ChangePassword";
import UserRankRewardHistory from "../../screens/UserPanel/UserRankRewardHistory";
import BuyAiAgent from "../../screens/UserPanel/BuyAiAgent";
import MyAiAgents from "../../screens/UserPanel/MyAiAgents";
import UserOverrideIncomeHistory from "../../screens/UserPanel/UserOverrideIncomeHistory";
import UserTeamBonusHistory from "../../screens/UserPanel/UserTeamBonusHistory";
import UserSalaryIncomeHistory from "../../screens/UserPanel/UserSalaryIncomeHistory";
import UserBDFHistory from "../../screens/UserPanel/UserBDFHistory";
import UserRoyaltyIncomeHistory from "../../screens/UserPanel/UserRoyaltyIncomeHistory";
import TradingProfitHistory from "../../screens/AdminPanel/TradingProfitHistory";
import OverrideIncomeHistory from "../../screens/AdminPanel/OverrideIncomeHistory";
import TeamBonusHistory from "../../screens/AdminPanel/TeamBonusHistory";
import SalaryIncomeHistory from "../../screens/AdminPanel/SalaryIncomeHistory";
import BDFHistory from "../../screens/AdminPanel/BDFHistory";
import RoyaltyIncomeHistory from "../../screens/AdminPanel/RoyaltyIncomeHistory";
import RewardAwardHistory from "../../screens/AdminPanel/RewardAwardHistory";
// import DollarBank from "../../screens/AdminPanel/DollarBank";
// import DollarBankInvestments from "../../screens/UserPanel/DollarBankInvestments";
// import DollarBankWithdrawalRequests from "../../screens/AdminPanel/DollarBankWithdrawalRequests";

const Authenticated = () => {
  const role = useSelector((state) => state?.isLoggedUser?.role);
  // If role is ADMIN, SUPER-ADMIN, MANAGER, or STAFF, show admin routes, otherwise show user routes
  const isAdmin = role && (role === "ADMIN" || role === "SUPER-ADMIN" || role === "MANAGER" || role === "STAFF");
  return (
    <>
      {!isAdmin ? (
        <Routes>
          <Route
            path={AuthenticatedUserRouters.DASHBOARD}
            element={<DashboardLayout2 />}
          >
            <Route index element={<Dashboard1 />} />
            <Route
              path={AuthenticatedUserRouters.MY_TEAM}
              element={<Teams />}
            />
            <Route
              path={AuthenticatedUserRouters.MY_ALL_TEAM}
              element={<MyAllTeam />}
            />
            <Route
              path={AuthenticatedUserRouters.MY_REFERRALS}
              element={<Referrals />}
            />
            <Route
              path={AuthenticatedUserRouters.PROFILE}
              element={<ProfilePage />}
            />
            <Route
              path={AuthenticatedUserRouters.WITHDRAW}
              element={<RequestWithdrawal />}
            />
            <Route
              path={AuthenticatedUserRouters.SALARY_WALLET}
              element={<SalaryWallet />}
            />
            <Route
              path={AuthenticatedUserRouters.TRADING_PROFIT_WALLET}
              element={<TradingProfitWallet />}
            />
            {/* <Route path={AuthenticatedRoutes.RANK} element={<RankRewardPage />} /> */}
            <Route
              path={AuthenticatedUserRouters.INVEST}
              element={<InvestmentPage />}
            />
            <Route
              path={AuthenticatedUserRouters.MY_EARNING}
              element={<MyEarningsPage />}
            />
            <Route
              path={AuthenticatedUserRouters.INVESTMENT_HISTORY}
              element={<InvestmentHistoryPage />}
            />
            <Route
              path={AuthenticatedUserRouters.AI_AGENT_PURCHASE_HISTORY}
              element={<AiAgentPurchaseHistoryPage />}
            />
            <Route
              path={AuthenticatedUserRouters.TRADING_INCOME_HISTORY}
              element={<TradingIncomeHistory />}
            />
            <Route
              path={AuthenticatedUserRouters.RANK_REWARD_HISTORY}
              element={<UserRankRewardHistory />}
            />
            <Route
              path={AuthenticatedUserRouters.BUY_AI_AGENT}
              element={<BuyAiAgent />}
            />
            <Route
              path={AuthenticatedUserRouters.MY_AI_AGENTS}
              element={<MyAiAgents />}
            />
            <Route
              path={AuthenticatedUserRouters.LEVEL_INCOME_HISTORY}
              element={<LevelIncomeHistoryPage />}
            />
            <Route
              path={AuthenticatedUserRouters.REFERRAL_INCOME_HISTORY}
              element={<UserReferralIncomeHistory />}
            />
            <Route
              path={AuthenticatedUserRouters.OVERRIDE_INCOME_HISTORY}
              element={<UserOverrideIncomeHistory />}
            />
            <Route
              path={AuthenticatedUserRouters.TEAM_BONUS_HISTORY}
              element={<UserTeamBonusHistory />}
            />
            <Route
              path={AuthenticatedUserRouters.SALARY_INCOME_HISTORY}
              element={<UserSalaryIncomeHistory />}
            />
            <Route
              path={AuthenticatedUserRouters.BDF_HISTORY}
              element={<UserBDFHistory />}
            />
            <Route
              path={AuthenticatedUserRouters.ROYALTY_INCOME_HISTORY}
              element={<UserRoyaltyIncomeHistory />}
            />
            <Route
              path={AuthenticatedUserRouters.TRANSACTIONS}
              element={<UserTransactions />}
            />
            <Route
              path={AuthenticatedUserRouters.WITHDRAWAL_HISTORY}
              element={<WithdrawalHistory />}
            />
            <Route
              path={AuthenticatedUserRouters.INCOME_HISTORY}
              element={<UserIncomeHistory />}
            />
            <Route
              path={AuthenticatedUserRouters.ROI_HISTORY}
              element={<UserRoiHistory />}
            />
            <Route
              path={AuthenticatedUserRouters.GENERATION_ROI_HISTORY}
              element={<GenerationRoiHistory />}
            />
            <Route
              path={AuthenticatedUserRouters.REQUEST_DEPOSIT}
              element={<WalletDepositPage />}
            />
            <Route
              path={AuthenticatedUserRouters.DEPOSIT_WALLET_HISTORY}
              element={<DepositWalletHistory />}
            />
            <Route
              path={AuthenticatedUserRouters.AI_TRADE}
              element={<AiTrade />}
            />
            <Route
              path={AuthenticatedUserRouters.INVESTMENT_REPORT}
              element={<InvestmentReport />}
            />
            <Route
              path={AuthenticatedUserRouters.RAISE_TICKET}
              element={<RaiseTicket />}
            />
            <Route
              path={AuthenticatedUserRouters.RAISE_TICKET_HISTORY}
              element={<RaiseTicketHistory />}
            />
            <Route
              path={AuthenticatedUserRouters.USER_FUND_TRANSFER}
              element={<UserFundTransfer />}
            />
            <Route
              path={AuthenticatedUserRouters.USER_FUND_TRANSFER_HISTORY}
              element={<UserFundTransferHistory />}
            />
            {/* <Route
              path={AuthenticatedUserRouters.DOLLAR_BANK}
              element={<DollarBankPage />}
            />
            <Route
              path={AuthenticatedUserRouters.DOLLAR_BANK_INVESTMENTS}
              element={<DollarBankInvestments />}
            /> */}
          </Route>

          <Route
            path="*"
            element={
              <Navigate replace to={AuthenticatedUserRouters.DASHBOARD} />
            }
          />
          {/* <Route path={AuthRoutes.HOME} element={<LandingPage />} /> */}
        </Routes>
      ) : (
        <Routes>
          <Route
            path={AuthenticatedAdminRouters.ADMIN_DASHBOARD}
            element={<DashboardLayout2 />}
          >
            <Route index element={<Dashboard1 />} />
            <Route
              path={AuthenticatedAdminRouters.ALL_USERS}
              element={<AllUsers />}
            />
            <Route
              path={AuthenticatedAdminRouters.ACTIVE_USERS}
              element={<ActiveUsers />}
            />
            <Route
              path={AuthenticatedAdminRouters.INACTIVE_USERS}
              element={<InactiveUsers />}
            />
            <Route
              path={AuthenticatedAdminRouters.WITHDRAWAL_REQUEST}
              element={<WithdrawalRequest />}
            />
            <Route
              path={AuthenticatedAdminRouters.APPROVED_WITHDRAWAL_REQUEST}
              element={<ApprovedWithdrawal />}
            />
            <Route
              path={AuthenticatedAdminRouters.REJECTED_WITHDRAWAL_REQUEST}
              element={<RejectedWithdrawal />}
            />
            <Route
              path={AuthenticatedAdminRouters.TOTAL_TRANSACTIONS}
              element={<TotalTransactions />}
            />
            <Route
              path={AuthenticatedAdminRouters.TRADING_LIST}
              element={<TradingList />}
            />
            <Route
              path={AuthenticatedAdminRouters.INCOME_HISTORY}
              element={<IncomeHistory />}
            />
            <Route
              path={AuthenticatedAdminRouters.REFERRAL_INCOME_HISTORY}
              element={<ReferralIncomeHistory />}
            />
            <Route
              path={AuthenticatedAdminRouters.LEVEL_INCOME_HISTORY}
              element={<LevelIncomeHistory />}
            />
            <Route
              path={AuthenticatedAdminRouters.RANK_REWARD_HISTORY}
              element={<RankRewardHistory />}
            />
            <Route
              path={AuthenticatedAdminRouters.TRADING_PROFIT_HISTORY}
              element={<TradingProfitHistory />}
            />
            <Route
              path={AuthenticatedAdminRouters.OVERRIDE_INCOME_HISTORY}
              element={<OverrideIncomeHistory />}
            />
            <Route
              path={AuthenticatedAdminRouters.TEAM_BONUS_HISTORY}
              element={<TeamBonusHistory />}
            />
            <Route
              path={AuthenticatedAdminRouters.SALARY_INCOME_HISTORY}
              element={<SalaryIncomeHistory />}
            />
            <Route
              path={AuthenticatedAdminRouters.BDF_HISTORY}
              element={<BDFHistory />}
            />
            <Route
              path={AuthenticatedAdminRouters.ROYALTY_INCOME_HISTORY}
              element={<RoyaltyIncomeHistory />}
            />
            
            <Route
              path={AuthenticatedAdminRouters.MANAGE_PACKAGES}
              element={<ManagePackage />}
            />
            <Route
              path={AuthenticatedAdminRouters.ADD_FUND}
              element={<AddFund />}
            />
            <Route
              path={AuthenticatedAdminRouters.ADD_FUND_HISTORY}
              element={<AddFundHistory />}
            />
            <Route
              path={AuthenticatedAdminRouters.USER_ADD_FUND_REQUEST}
              element={<UserFundRequest />}
            />
            <Route
              path={AuthenticatedAdminRouters.USER_FUND_ACCEPTED}
              element={<UserFundAccepted />}
            />
            <Route
              path={AuthenticatedAdminRouters.USER_FUND_REJECTED}
              element={<UserFundRejected />}
            />
            <Route
              path={AuthenticatedAdminRouters.MANAGE_RANK_AND_REWARD}
              element={<ManageRankAndReward />}
            />
            <Route
              path={AuthenticatedAdminRouters.PENDING_TICKETS}
              element={<PendingTickets />}
            />
            <Route
              path={AuthenticatedAdminRouters.CLOSED_TICKETS}
              element={<ClosedTickets />}
            />
            <Route
              path={AuthenticatedAdminRouters.CHANGE_PASSWORD}
              element={<ChangePassword />}
            />
            {/* <Route
              path={AuthenticatedAdminRouters.DOLLAR_BANK}
              element={<DollarBank />}
            />
            <Route
              path={AuthenticatedAdminRouters.DOLLAR_BANK_WITHDRAWAL_REQUESTS}
              element={<DollarBankWithdrawalRequests />}
            /> */}
          </Route>

          <Route
            path="*"
            element={
              <Navigate replace to={AuthenticatedAdminRouters.ADMIN_DASHBOARD} />
            }
          />
          {/* <Route path={AuthRoutes.HOME} element={<LandingPage />} /> */}
        </Routes>
      )}
    </>
  );
};

export default Authenticated;

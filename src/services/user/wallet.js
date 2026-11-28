import { APIClient } from "../../helpers/apiHelper";

const api = new APIClient();

async function getUserWallets() {
  try {
    const response = await api.get("/wallet");

    return response.data || [];
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to fetch user wallet. Try again later.";

    throw new Error(message);
  }
}

async function getWalletAnalytics() {
  try {
    const response = await api.get("/wallet/analytics");
    // console.log(response.data);
    return response.data || null;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to fetch user wallet analytics. Try again later.";

    throw new Error(message);
  }
}
async function getWalletInvestData() {
  try {
    const response = await api.get("/wallet/invest-data");
    // console.log(response.data);
    return response.data || null;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to fetch invest data. Try again later.";

    throw new Error(message);
  }
}

async function getPortfolioAccounts() {
  try {
    const response = await api.get("/wallet/portfolio-accounts");
    // console.log(response.data);
    return response.data || null;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to fetch portfolio accounts. Try again later.";

    throw new Error(message);
  }
}

async function getTradingAccounts() {
  try {
    const response = await api.get("/wallet/trading-accounts");
    // console.log(response.data);
    return response.data || null;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to fetch trading accounts. Try again later.";

    throw new Error(message);
  }
}

async function getTotalNetworth() {
  try {
    const response = await api.get("/wallet/networth");
    // console.log(response.data);
    return response.data || null;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to fetch total networth. Try again later.";

    throw new Error(message);
  }
}

export {
  getUserWallets,
  getWalletAnalytics,
  getWalletInvestData,
  getPortfolioAccounts,
  getTradingAccounts,
  getTotalNetworth,
};

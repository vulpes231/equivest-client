import { APIClient } from "../../helpers/apiHelper";

const api = new APIClient();

async function getTransactions() {
  try {
    const response = await api.get("/transaction");
    return response.data;
  } catch (error) {
    const errMsg = error.response?.data?.message;
    throw new Error(errMsg);
  }
}

async function getTransactionAnalytics() {
  try {
    const response = await api.get("/transaction/analytics");
    return response.data;
  } catch (error) {
    const errMsg = error.response?.data?.message;
    throw new Error(errMsg);
  }
}

async function depositFunds(formData) {
  console.log("Service", formData);
  try {
    if (formData.method === "bank") {
      const formDataToSend = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formDataToSend.append(key, value);
        }
      });

      const response = await api.upload("/transaction/deposit", formDataToSend);

      return response.data;
    }

    const response = await api.create("/transaction/deposit", formData);
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Deposit failed. Try again later.";

    throw new Error(message);
  }
}

async function withdrawFund(formData) {
  try {
    const response = await api.create("/transaction/withdraw", formData);
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Withdrawal failed. Try again later.";

    throw new Error(message);
  }
}

async function transferFund(formData) {
  try {
    const response = await api.create("/transaction/transfer", formData);
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Transfer failed. Try again later.";

    throw new Error(message);
  }
}
async function cancelTransaction(formData) {
  try {
    const response = await api.update("/transaction/cancel", formData);
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to cancel transaction. Try again later.";

    throw new Error(message);
  }
}

async function connectWallet(formData) {
  try {
    const response = await api.update("/user/connect-wallet", formData);
    return response.data;
  } catch (error) {
    // console.log(error);
    const message =
      error.response?.data?.message ||
      error.message ||
      "Wallet connection failed. Try again later.";

    throw new Error(message);
  }
}
async function disconnectWallet(formData) {
  try {
    const response = await api.update("/user/disconnect-wallet", formData);
    return response.data;
  } catch (error) {
    // console.log(error);
    const message =
      error.response?.data?.message ||
      error.message ||
      "Error disconnecting wallet. Try again later.";

    throw new Error(message);
  }
}

export {
  getTransactions,
  getTransactionAnalytics,
  depositFunds,
  withdrawFund,
  transferFund,
  connectWallet,
  disconnectWallet,
  cancelTransaction,
};

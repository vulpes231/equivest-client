import { APIClient } from "../../helpers/apiHelper";

const api = new APIClient();

async function getUserInfo() {
  try {
    const response = await api.get("/user");
    return response.data || null;
  } catch (error) {
    const errMsg = error;
    throw new Error(errMsg);
  }
}

async function getUserSettings() {
  try {
    const response = await api.get("/user/settings");
    return response.data;
  } catch (error) {
    const errMsg = error;
    throw new Error(errMsg);
  }
}

async function updateUserInfo(formData) {
  try {
    const response = await api.update("/user", formData);
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to submit data. Try again later.";

    throw new Error(message);
  }
}

async function updateTrustedContact(formData) {
  try {
    const response = await api.update("/user/beneficiary", formData);
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to submit data. Try again later.";

    throw new Error(message);
  }
}

async function updatePassword(formData) {
  try {
    const response = await api.create("/user/change-password", formData);
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Password update failed. Try again later.";

    throw new Error(message);
  }
}

async function updateTwoFactor(formData) {
  try {
    const response = await api.create("/user/twofactor", formData);
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to submit data. Try again later.";

    throw new Error(message);
  }
}

export {
  getUserInfo,
  updateUserInfo,
  updatePassword,
  updateTwoFactor,
  getUserSettings,
  updateTrustedContact,
};

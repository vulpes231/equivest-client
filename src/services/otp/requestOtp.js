//

import { APIClient } from "../../helpers/apiHelper";

const api = new APIClient();

async function sendAuthCode(formData) {
  try {
    const response = await api.create("/mail/loginotp", formData);
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to send code. Try again later.";

    throw new Error(message);
  }
}

async function sendEmailVerificationCode(formData) {
  try {
    const response = await api.create("/mail/emailotp", formData);
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to send code. Try again later.";

    throw new Error(message);
  }
}

export { sendEmailVerificationCode, sendAuthCode };

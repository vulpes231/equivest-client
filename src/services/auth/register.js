import { APIClient } from "../../helpers/apiHelper";

const api = new APIClient();

async function registerUser(formData) {
  try {
    const response = await api.create("/signup", formData);
    return { token: response.token };
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Registration failed. Try again later.";

    throw new Error(message);
  }
}

async function completeRegister(formData) {
  try {
    const response = await api.update("/user/complete-account", formData);
    console.log(response.data);
    return { user: response.data };
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Unable to complete registration. Try again later.";

    throw new Error(message);
  }
}

export { registerUser, completeRegister };

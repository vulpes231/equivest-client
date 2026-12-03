import { APIClient } from "../../helpers/apiHelper";

const api = new APIClient();

async function loginUser(formData) {
  try {
    const response = await api.create("/signin", formData);

    return {
      user: response.data || response,
      token: response.token,
    };
  } catch (error) {
    console.log("service", error);

    const message =
      error.response?.data?.message ||
      error.message ||
      "Unable to login. Please try again.";

    throw new Error(message);
  }
}

export { loginUser };

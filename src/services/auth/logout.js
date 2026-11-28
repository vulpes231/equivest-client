import { APIClient } from "../../helpers/apiHelper";

const api = new APIClient();

async function logoutUser() {
  try {
    const response = await api.create("/signout", {});

    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Unable to logout. Please try again.";

    throw new Error(message);
  }
}

export { logoutUser };

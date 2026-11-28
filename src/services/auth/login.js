import { APIClient } from "../../helpers/apiHelper";

const api = new APIClient();

async function loginUser(formData) {
  try {
    const response = await api.create("/signin", formData);

    // console.log(response);

    return { user: response.data || response, token: response.token };
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Unable to login. Please try again.";

    throw new Error(message);
  }
}

export { loginUser };

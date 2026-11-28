import { APIClient } from "../../helpers/apiHelper";

const api = new APIClient();

export const sendCOMCode = async (formData) => {
  try {
    const response = await api.create(`/com/send`, formData);

    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to send code. Try again later.";

    throw new Error(message);
  }
};

export const verifyCOMCode = async (formData) => {
  try {
    const response = await api.create(`/com/verify`, formData);

    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to verify code. Try again later.";

    throw new Error(message);
  }
};

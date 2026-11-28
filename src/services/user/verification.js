import { APIClient } from "../../helpers/apiHelper";

const api = new APIClient();

async function verifyEmail(formData) {
  try {
    const response = await api.create("/code/mail", formData);
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to submit code. Try again later.";

    throw new Error(message);
  }
}

async function verifyTwoFa(formData) {
  try {
    const response = await api.create("/code/auth", formData);

    console.log(response);

    sessionStorage.setItem("token", response.token);
    sessionStorage.setItem("user", response.user);

    return { user: response.data, token: response.token };
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Authentication failed. Try again later.";

    throw new Error(message);
  }
}

const submitVericationRequest = async (formData, files) => {
  try {
    const formDataToSend = new FormData();

    Object.keys(formData).forEach((key) => {
      formDataToSend.append(key, formData[key]);
    });

    if (files.mainFile) {
      formDataToSend.append("idImages", files.mainFile);
    }

    if (files.backFile) {
      formDataToSend.append("idImages", files.backFile);
    }

    const response = await api.upload("/kyc", formDataToSend);
    return response;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to submit data. Try again later.";

    throw new Error(message);
  }
};

const submitAddressVericationRequest = async (formData, files) => {
  try {
    const formDataToSend = new FormData();

    Object.keys(formData).forEach((key) => {
      formDataToSend.append(key, formData[key]);
    });

    if (files.addressFile) {
      formDataToSend.append("proof", files.addressFile);
    }

    const response = await api.upload("/kyc/address-proof", formDataToSend);
    return response;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to submit data. Try again later.";

    throw new Error(message);
  }
};

export {
  verifyEmail,
  verifyTwoFa,
  submitVericationRequest,
  submitAddressVericationRequest,
};

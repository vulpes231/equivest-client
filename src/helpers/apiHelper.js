import axios from "axios";
import { devUrl, getAccessToken, liveUrl } from "../constants";
import loggerService from "../services/loggerService";

axios.defaults.baseURL = liveUrl;

const token = getAccessToken();
if (token) axios.defaults.headers.common["Authorization"] = "Bearer " + token;

axios.interceptors.request.use(
  (config) => {
    const token = getAccessToken();

    if (token) {
      config.headers["Authorization"] = "Bearer " + token;
    } else {
      delete config.headers["Authorization"];
    }

    return config;
  },
  (error) => Promise.reject(error),
);

axios.interceptors.response.use(
  function (response) {
    return response.data ? response.data : response;
  },

  function (error) {
    const status = error.response?.status;

    let message =
      error.response?.data?.message ||
      error.message ||
      "An unexpected error occurred";

    switch (status) {
      case 500:
        message = error.response?.data?.message || "Internal server error";
        break;

      case 401: {
        const url = error.config?.url || "";

        const isAuthRoute =
          url.includes("/login") || url.includes("/code/auth");

        if (!isAuthRoute) {
          sessionStorage.clear();
          window.location.href = "/login";
        }

        message = error.response?.data?.message || "Unauthorized";
        break;
      }

      case 403:
        message = error.response?.data?.message || "Forbidden";

        sessionStorage.clear();
        window.location.href = "/login";
        break;

      case 404:
        message = error.response?.data?.message || "Resource not found";
        break;

      default:
        if (!error.response) {
          if (error.code === "ECONNABORTED") {
            message = "Request timed out. Please try again.";
          } else if (error.code === "ERR_NETWORK") {
            message =
              "Unable to connect to the server. Check your internet connection and try again.";
          } else {
            message = "Unable to complete your request. Please try again.";
          }
        }
    }

    // Preserve the original Axios error.
    error.userMessage = message;

    if (error.code !== "ERR_CANCELED") {
      loggerService.logError(error, {
        page: window.location.pathname,
      });
    }

    return Promise.reject(error);
  },
);

/**
 * Sets the default authorization
 * @param {*} token
 */
const setAuthorization = (token) => {
  axios.defaults.headers.common["Authorization"] = "Bearer " + token;
};

class APIClient {
  /**
   * Fetches data from given url
   */
  get = (url, params, config = {}) => {
    let queryString = "";

    if (params) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(key, value);
        }
      });
      queryString = searchParams.toString();
    }

    const finalUrl = queryString ? `${url}?${queryString}` : url;
    return axios.get(finalUrl, config);
  };

  /**
   * POST request for JSON data
   */
  create = (url, data, config = {}) => {
    return axios.post(url, data, {
      headers: {
        "Content-Type": "application/json",
        ...config.headers,
      },
      ...config,
    });
  };

  /**
   * POST request for file upload (multipart/form-data)
   */
  upload = (url, data, config = {}) => {
    const formData = data instanceof FormData ? data : new FormData();
    if (!(data instanceof FormData)) {
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value);
        }
      });
    }

    return axios.post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        ...config.headers,
      },
      ...config,
    });
  };

  /**
   * Updates data with PATCH
   */
  update = (url, data, config = {}) => {
    return axios.patch(url, data, config);
  };

  /**
   * Updates data with PUT
   */
  put = (url, data, config = {}) => {
    return axios.put(url, data, config);
  };

  /**
   * Delete
   */
  delete = (url, config = {}) => {
    return axios.delete(url, config);
  };
}

const getLoggedinUser = () => {
  const user = sessionStorage.getItem("user");
  return JSON.parse(user);
};

export { APIClient, setAuthorization, getLoggedinUser };

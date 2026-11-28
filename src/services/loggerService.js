import axios from "axios";

const loggerClient = axios.create({
  baseURL: import.meta.env.VITE_LOGGER_API_URL,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

class LoggerService {
  async logError(error, metadata = {}) {
    try {
      const config = error?.config;

      const payload = {
        type: "client_error",

        url: config?.url?.split("?")[0] || null,
        method: config?.method?.toUpperCase() || null,

        code: error?.code || null,
        message:
          error.response?.data?.message ||
          error.message ||
          "Unknown client error",

        status: error?.response?.status || null,
        statusText: error?.response?.statusText || null,

        timestamp: new Date().toISOString(),

        userAgent: navigator.userAgent,
        online: navigator.onLine,

        ...metadata,
      };

      // Fire-and-forget: never interrupt the original request.
      await loggerClient.post("/api/logs/client-errors", payload);
    } catch (loggingError) {
      console.warn("Unable to send error log:", loggingError.message);
    }
  }
}

export default new LoggerService();

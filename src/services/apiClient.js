import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://dev.natureland.hipster-virtual.com/api/v1",
  timeout: 10000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");

    if (token && typeof token === "string" && token !== "[object Object]") {
      config.headers.Authorization = `Bearer ${token}`;
    }

    console.log("REQUEST URL:", config.url);
    console.log("REQUEST METHOD:", config.method);
    console.log("REQUEST TOKEN:", token);
    console.log("REQUEST AUTH HEADER:", config.headers.Authorization);

    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => {
    console.log("RESPONSE:", response.config.url, response.status, response.data);
    return response;
  },
  (error) => {
    console.error(
      "API ERROR:",
      error?.config?.url,
      error?.response?.status,
      error?.response?.data || error.message
    );
    return Promise.reject(error);
  }
);

export default apiClient;
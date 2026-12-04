import axios from "axios";

const baseURL = (
  import.meta.env.VITE_APP_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  "http://localhost:5001"
).replace(/\/$/, "");

const instance = axios.create({
  baseURL,
  timeout: 50000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

const responseBody = (response) => response.data;

const requests = {
  get: (url, config = {}) => instance.get(url, config).then(responseBody),
  post: (url, body, config = {}) =>
    instance.post(url, body, config).then(responseBody),
  put: (url, body, config = {}) =>
    instance.put(url, body, config).then(responseBody),
  patch: (url, body, config = {}) =>
    instance.patch(url, body, config).then(responseBody),
  delete: (url, body, config = {}) =>
    instance.delete(url, body, config).then(responseBody),
};

export default requests;

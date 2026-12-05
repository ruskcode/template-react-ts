import axios from "axios";

export function requestTest(baseURL?: string) {
  return axios.get("/api/test", {
    baseURL,
    headers: { Accept: "text/plain, application/json" },
    timeout: 10000,
  });
}

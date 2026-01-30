// import api from "./api";

// export const login = (email, password) => {
//   return api.post("/login", {
//     national_id,
//     password,
//   });
// };
import { API_BASE_URL } from "./config";

export const authFetch = async (url, options = {}) => {
  const token = localStorage.getItem("token");
  console.log("Sending Request to:", `${API_BASE_URL}${url}`);
  console.log("With Token:", token);

  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  return response;
};


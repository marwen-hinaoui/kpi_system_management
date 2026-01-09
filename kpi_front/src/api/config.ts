import axios from "axios";

const url: string = process.env.SERVER_API || "localhost:3034";

export const configApi = axios.create({
  baseURL: url,
  headers: {
    "Content-Type": "application/json",
  },
  // withCredentials:true,
});

export const setToken = (token: string) => {
  if (token) {
    axios.defaults.headers.common["Authorization"] = token;
  } else {
    delete axios.defaults.headers.common["Authorization"];
  }
};

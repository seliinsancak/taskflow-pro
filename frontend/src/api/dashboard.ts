import axios from "axios";

const API_URL = "http://localhost:5001/api/dashboard";

export const getUsers = async (token: string) => {
  const res = await axios.get(`${API_URL}/users`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.data;
};

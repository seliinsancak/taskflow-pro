import axios from "axios";

const API_URL = "http://localhost:5001"; // Backend portunu buraya yaz

interface LoginResponse {
  user: {
    id: string;
    name: string;
    email: string;
  };
  token: string;
}

export const loginUser = async (email: string, password: string): Promise<LoginResponse> => {
  const response = await axios.post(`${API_URL}/auth/login`, { email, password });
  return response.data;
};

export const registerUser = async (name: string, email: string, password: string): Promise<LoginResponse> => {
  const response = await axios.post(`${API_URL}/auth/register`, { name, email, password });
  return response.data;
};

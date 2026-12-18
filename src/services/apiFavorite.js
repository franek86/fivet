import apiClient from "./axiosConfig.js";

export const getFavoritesApi = async (params) => {
  try {
    const res = await apiClient.get("/favorite", { params });
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

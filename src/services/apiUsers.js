import apiClient from "./axiosConfig.js";

export const getUserApi = async (filters) => {
  const params = {
    plan: filters.plan.length > 0 ? filters.plan.join(",") : undefined,
    role: filters.role.length > 0 ? filters.role.join(",") : undefined,
    isActive: filters.isActive ?? undefined,
    createdFrom: filters.createdFrom || undefined,
    createdTo: filters.createdTo || undefined,
    search: filters.search || undefined,
    page: filters.page,
    limit: filters.limit,
    sortBy: filters.sortBy,
    order: filters.order,
  };

  try {
    const res = await apiClient.get("/users", { params });
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

export const getSingleUserProfileApi = async (id) => {
  try {
    const res = await apiClient.get(`/users/${id}`);
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

export const getOwnerLists = async (filters) => {
  const params = {
    search: filters.search,
    page: filters.page,
    limit: filters.limit,
    sortBy: filters.sortBy,
    order: filters.order,
  };
  try {
    const res = await apiClient.get("/users/verify-owners", { params });
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

/* Get verified broker list */
export const getVerifedBrokerLists = async (filters) => {
  const params = {
    search: filters.search,
    page: filters.page,
    limit: filters.limit,
    sortBy: filters.sortBy,
    order: filters.order,
  };

  try {
    const res = await apiClient.get("/users/verified-brokers", { params });
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

/* Verify profile */
export const updateUserProfileVerification = async ({ userId, verificationStatus }) => {
  try {
    const res = await apiClient.patch("/users/verify-user-account", { userId, verificationStatus });
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

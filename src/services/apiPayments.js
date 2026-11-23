import apiClient from "./axiosConfig.js";

/* Get app payments with pagination,sort and filter */
export const getPayments = async (filters) => {
  const params = {
    status: filters.status || undefined,
    search: filters.search || undefined,
    dateFrom: filters.dateFrom,
    dateTo: filters.dateTo,
    page: filters.page,
    limit: filters.limit,
    sortBy: filters.sortBy,
    order: filters.order,
  };

  try {
    const response = await apiClient.get("/payments", { params });
    const data = response.data;
    return data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

/* Get single payment */
export const fetchPaymentDetailsApi = async (sessionId) => {
  console.log(sessionId);
  try {
    const response = await apiClient.get(`/payments/${sessionId}`);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

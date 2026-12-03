import apiClient from "./axiosConfig.js";

export const getNotifications = async () => {
  try {
    const res = await apiClient.get("/notification");
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

export const updateReadNotification = async ({ id, data }) => {
  try {
    const response = await apiClient.put(`/notification/${id}/read`, { isRead: data });
    return response;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

export const markAllNotificationsAsRead = async () => {
  try {
    const response = await apiClient.patch("/notification/read-all");
    return response;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

export const deleteNotificationApi = async (id) => {
  try {
    const response = await apiClient.delete(`/notification/${id}`);
    return response;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

export const deleteAllNotificationsApi = async () => {
  try {
    const { data } = await apiClient.delete("/notification");
    return data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

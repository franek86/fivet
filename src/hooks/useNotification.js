import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
  deleteAllNotificationsApi,
  deleteNotificationApi,
  getNotifications,
  markAllNotificationsAsRead,
  updateReadNotification,
} from "../services/apiNotification.js";

export const useNotificationList = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["notifications"],
    queryFn: getNotifications,
  });

  return { data, isLoading, isError };
};

export const useMarkAllNotificationsAsRead = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: markAllNotificationsAsRead,

    onSuccess: () => {
      queryClient.setQueryData(["notifications"], (old) => {
        if (!old) return old;

        return {
          ...old,
          unreadCount: 0,
          notifications: old.notifications.map((n) => ({
            ...n,
            isRead: true,
          })),
        };
      });
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  return { mutate, isPending };
};

export const useUpdateReadNotification = () => {
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: ({ id, data }) => updateReadNotification({ id, data }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
  return { mutate, isPending };
};

export const useDeleteNotification = () => {
  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: (id) => deleteNotificationApi(id),
    onSuccess: () => {
      toast.success("Notification successfully deleted.");
      queryClient.invalidateQueries(["unread-notification", "notifications"]);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
  return { mutate };
};

export const useDeleteAllNotifications = () => {
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: deleteAllNotificationsApi,
    onSuccess: () => {
      toast.success("Notification successfully deleted.");
      queryClient.invalidateQueries(["notifications"]);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
  return { mutate, isPending };
};

import { useQueryClient } from "@tanstack/react-query";
import { useUser } from "./useAuth.js";
import { useEffect } from "react";
import apiClient from "../services/axiosConfig.js";
import socket, { connectSocket, disconnectSocket } from "../shared/socket.js";

// notifications.keys.ts
const KEY = ["notifications"];

function useSocketNotifications() {
  const { data } = useUser();
  const userId = data?.id;
  const role = data?.role;
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!userId || !role) return;

    const onChatNotification = ({ conversationId, content }) => {
      // odmah povećaj brojač (odaziv bez čekanja mreže)
      queryClient.setQueriesData({ queryKey: ["conversations"] }, (old) =>
        old
          ? {
              ...old,
              conversations: old.conversations.map((c) => (c.id === conversationId ? { ...c, unreadCount: (c.unreadCount ?? 0) + 1 } : c)),
            }
          : old,
      );

      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    };

    const setCount = (count) => queryClient.setQueryData(KEY, (old) => (old ? { ...old, unreadCount: count } : old));
    const refreshList = () => queryClient.invalidateQueries({ queryKey: KEY });

    const onUserNew = ({ notification, unreadCount }) => {
      console.log(notification);
      setCount(unreadCount);
      refreshList();
    };
    const onUserCount = ({ count }) => setCount(count);

    const onAdminNew = (n) => {
      console.log(n.message);
      refreshList();
    };
    const onAdminCount = ({ count }) => setCount(count);
    const onAccountVerified = () => queryClient.invalidateQueries({ queryKey: ["me"] });
    const onShipReviewed = () => queryClient.invalidateQueries({ queryKey: ["ships"] });
    const onConnect = () => {
      queryClient.invalidateQueries({});
    };

    let refreshing = false;
    const onConnectError = async (err) => {
      if (err.message === "Unauthorized" && !refreshing) {
        refreshing = true;
        try {
          await apiClient.post("/auth/refresh-token");
          socket.connect();
        } catch {
          console.log("Sesija istekla");
        } finally {
          refreshing = false;
        }
      }
    };

    socket.on("connect", onConnect);
    socket.on("connect_error", onConnectError);
    socket.on("account:verified", onAccountVerified);

    if (role === "ADMIN") {
      socket.on("admin:notification:new", onAdminNew);
      socket.on("admin:notification:count", onAdminCount);
    } else {
      socket.on("user:notification:new", onUserNew);
      socket.on("user:notification:count", onUserCount);
      socket.on("message:notification", onChatNotification);
      socket.on("ship:reviewed", onShipReviewed);
    }

    connectSocket();

    return () => {
      socket.off("connect", onConnect);
      socket.off("connect_error", onConnectError);
      socket.off("account:verified", onAccountVerified);
      socket.off("admin:notification:new", onAdminNew);
      socket.off("admin:notification:count", onAdminCount);
      socket.off("user:notification:new", onUserNew);
      socket.off("user:notification:count", onUserCount);
      socket.off("message:notification", onChatNotification);
      socket.off("ship:reviewed", onShipReviewed);
      disconnectSocket();
    };
  }, [userId, role, queryClient]);
}

export default useSocketNotifications;

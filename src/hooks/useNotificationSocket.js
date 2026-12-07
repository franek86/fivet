import { useQueryClient } from "@tanstack/react-query";
import { useUser } from "./useAuth.js";
import { useEffect } from "react";

export function useNotificationSocket() {
  const queryClient = useQueryClient();
  const { data } = useUser();

  console.log(data);

  useEffect(() => {}, [data, queryClient]);
}

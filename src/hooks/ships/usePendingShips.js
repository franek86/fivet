import { useQuery } from "@tanstack/react-query";
import { getPendingShips } from "../../services/apiShips.js";

export const usePendingShips = (filters) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["pending-ship", filters],
    queryFn: () => getPendingShips(filters),
  });

  return { data, isLoading, isError };
};

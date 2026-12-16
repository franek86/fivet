import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getShips, shipsMinMaxPrice } from "../../services/apiShips.js";

export const useShips = (params) => {
  const { data, isLoading, isError, isFetching } = useQuery({
    queryKey: ["ships", params],
    queryFn: () => getShips(params),
    placeholderData: keepPreviousData,
    staleTime: 0,
    gcTime: 5 * 60 * 1000,
  });

  return { data, isLoading, isFetching, isError };
};

export const useShipMinMaxPrice = () => {
  const { data } = useQuery({
    queryKey: ["vessel-price-bounds"],
    queryFn: shipsMinMaxPrice,
    staleTime: 5 * 60 * 1000,
  });

  return { data };
};

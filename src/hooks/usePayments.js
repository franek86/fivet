import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getPayments } from "../services/apiPayments.js";

export const useGetPayments = (params) => {
  const { data, isLoading, isError, isFetching } = useQuery({
    queryKey: ["payments", params],
    queryFn: () => getPayments(params),
    placeholderData: keepPreviousData,
  });

  return { data, isLoading, isError, isFetching };
};

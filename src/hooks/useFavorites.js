import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getFavoritesApi } from "../services/apiFavorite.js";

export const useFavorites = (params) => {
  const { data, isLoading, isFetching, isError, error, refetch } = useQuery({
    queryKey: ["favorites", params],
    queryFn: () => getFavoritesApi(params),
    placeholderData: keepPreviousData,
  });

  return { data, isLoading, isFetching, isError, error, refetch };
};

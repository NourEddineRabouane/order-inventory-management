import { useQuery } from "@tanstack/react-query";
import { filterApi } from "../api/filter.api";

export const useFilters = () => {
  return useQuery({
    queryKey: ["filters"],
    queryFn: filterApi.getAll,
  });
};

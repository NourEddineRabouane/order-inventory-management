import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export default function useClients({ filter, page }) {
  return useQuery({
    queryKey: ["clients", filter, page],
    queryFn: () =>
      api
        .get("/admin/client", { params: { status: filter, page } })
        .then((r) => r.data),
  });
}

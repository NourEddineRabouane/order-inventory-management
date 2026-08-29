import { api } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export default function useClient({ id }) {
  return useQuery({
    queryKey: ["clients", id],
    queryFn: () => api.get(`/admin/client/${id}`).then((r) => r.data),
    enabled: Boolean(id)
  });
}

import { useQuery } from "@tanstack/react-query";
import { ceremoniesApi } from "../lib/api/ceremonies";

export const useGetCeremonyById = (id: string) => {
  return useQuery({
    queryKey: ["ceremony", id],
    queryFn: () => ceremoniesApi.findOne(Number(id)),
    enabled: !!id,
  });
};

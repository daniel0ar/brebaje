"use client";

import { useQuery } from "@tanstack/react-query";
import { Ceremony } from "../types";
import { ceremoniesApi } from "../lib/api/ceremonies";

export const useGetOpenCeremonies = () => {
  return useQuery<Ceremony[]>({
    queryKey: ["ceremonies", "open"],
    queryFn: () => ceremoniesApi.findAll("OPENED"),
  });
};

export const useGetClosedCeremonies = () => {
  return useQuery<Ceremony[]>({
    queryKey: ["ceremonies", "closed"],
    queryFn: () => ceremoniesApi.findAll("CLOSED"),
  });
};

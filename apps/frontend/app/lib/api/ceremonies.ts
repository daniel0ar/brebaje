import { Ceremony } from "@/app/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8067";

export const ceremoniesApi = {
  async findAll(state?: string): Promise<Ceremony[]> {
    const url = new URL(`${API_URL}/ceremonies`);
    if (state) {
      url.searchParams.set("state", state);
    }
    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error("Failed to fetch ceremonies");
    }
    return response.json();
  },

  async findOne(id: number): Promise<Ceremony> {
    const response = await fetch(`${API_URL}/ceremonies/${id}`);
    if (!response.ok) {
      throw new Error("Failed to fetch ceremony");
    }
    return response.json();
  },
};

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { PlaylistDesc } from "../../../shared/types";

export function usePlaylists() {
  return useQuery<PlaylistDesc[]>({
    queryKey: ["playlists"],
    queryFn: async () => {
      const response = await axios.get("/api/playlists");
      return response.data;
    },
  });
}

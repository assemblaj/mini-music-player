import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { Track } from "../../../shared/types";



export function useTracks() {
  return useQuery<Track[]>({
    queryKey: ["tracks"],
    queryFn: async () => {
      const response = await axios.get("/api/tracks");
      return response.data;
    },
  });
}

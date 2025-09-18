import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { Track } from "../../../shared/types";



export function useTracksInPlaylist(id?: number) {
  if (!id) id = 0; 
  
  return useQuery<Track[]>({    
    queryKey: ["playlist"],
    queryFn: async () => {
      const response = await axios.get(`/api/playlists/${id}`);
      return response.data.tracks;
    },
  });
}

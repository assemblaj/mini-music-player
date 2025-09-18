/* eslint-disable @typescript-eslint/no-unused-vars */
import { createContext, useContext  } from "react";
import type { Track } from "../../../shared/types";


export const PlayerContext = createContext<PlayerContextType | undefined>({
  currentTrack: null, 
  setTrack:  (track: Track | null) => {}
});

interface PlayerContextType {
  currentTrack: Track | null;
  setTrack: (track: Track | null) => void;
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error("usePlayer must be used within a PlayerProvider");
  }
  return context;
};

import { useState, type ReactNode } from "react";
import { PlayerContext } from './PlayerContext.ts'; 
import type { Track } from '../../../shared/types.ts';


export function PlayerProvider({ children }: { children: ReactNode }) {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);

  return (
    <PlayerContext.Provider value={{ currentTrack, setTrack: setCurrentTrack }}>
      {children}
    </PlayerContext.Provider>
  );
}



import { useEffect, useRef, useState } from "react";
import { usePlayer } from "../../context/PlayerContext";
import AudioPlayer, { RHAP_UI } from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";
import '../../styles/main.scss';

import NoTrackFooter from "./NoTrackFooter";
import { AddToPlaylistControl } from "./AddToPlaylistControl";
import  { PlaylistSelectDialog }  from "../Playlist/PlaylistSelectDialog";

export default function GlobalAudioPlayer() {
    const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };


  const audioRef = useRef<AudioPlayer>(null);
  const { currentTrack } = usePlayer();

  useEffect(() => {
    if (currentTrack && audioRef.current) {
      audioRef.current.audio.current?.play();
    }
  }, [currentTrack]);

  if (!currentTrack) return (<NoTrackFooter/>);

  return (
    <div style={{ position: "fixed", bottom: 0, left:0, right: 0, width: "100%", zIndex: 999 }}>
      <AudioPlayer
        ref={audioRef}
        src={`/audio/${currentTrack.filepath}`}
        autoPlay
        showSkipControls={false}
        showJumpControls={false}
        customAdditionalControls={[
          RHAP_UI.LOOP,
          <AddToPlaylistControl onClick={handleClickOpen} /> 
        ]}
        style = {{
          width: "100%",
          height: "95px",
          paddingLeft: "37%",
          paddingRight: "37%", 
          alignItems: "inherit"
        }}
      />
      <PlaylistSelectDialog open = {open} setOpen = {setOpen} /> 
    </div>
  );
}

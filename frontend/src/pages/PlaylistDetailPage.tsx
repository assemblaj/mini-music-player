/* eslint-disable @typescript-eslint/no-unused-vars */
import { useTracksInPlaylist } from '../api/useTracksInPlaylist';
import {TrackList} from '../components/TrackList/TrackList';
import { useParams } from 'react-router-dom';
import { useLayout } from '../context/LayoutContext';
import {  useEffect } from "react";

export default function PlaylistDetailPage() {
    const { id } = useParams(); 
    const { currentValue, setValue }  = useLayout(); 
    
    useEffect(() => {
          setValue(`/playlists/${id}`)
    }, [setValue, id]); 

    return (
        <>
            <TrackList useTracks={useTracksInPlaylist} playlist_id={Number(id)}/> 
        </>
    )
}
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import * as React from 'react';
import { Link } from 'react-router-dom';

import QueueMusicIcon from '@mui/icons-material/QueueMusic';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import PlaylistPlayIcon from '@mui/icons-material/PlaylistPlay';
import { useParams } from 'react-router-dom';
import { useLayout } from '../context/LayoutContext';


export default function MusicPlayerTabs() {
    const { id } = useParams(); 
    const { currentValue }  = useLayout(); 

    const trackview_disabled = id === undefined; 
    const cur_id = id ? `/${id}` : "/disabled";


    return (
        <Tabs value={currentValue}>
            <Tab sx={{
                color: "rgba(255, 255, 255, 0.7)",
                "&:hover": { cursor: "pointer", color: 'rgb(197, 73, 73)'} 
            }} value="/" icon={<MusicNoteIcon />} label="TRACKS" component={Link} to="/"  />
            <Tab sx={{
                color: "rgba(255, 255, 255, 0.7)",
                "&:hover": { cursor: "pointer", color: 'rgb(197, 73, 73)'} 
            }} value="/playlists" icon={<QueueMusicIcon />} label="PLAYLISTS" component={Link} to="/playlists"  />
            <Tab sx={{
                color: "rgba(255, 255, 255, 0.7)", 
                "&:hover": { cursor: "pointer", color: 'rgb(197, 73, 73)'} 
            }} value={`/playlists${cur_id}`} icon={<PlaylistPlayIcon />} label="NOW PLAYING" disabled={trackview_disabled} component={Link} to="/playlists/:id"  />
        </Tabs>
    );
}
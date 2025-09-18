import * as React from 'react';
import type { PlaylistDesc, PlaylistAddTrackRequest } from '../../../../shared/types';
import QueueMusicIcon from '@mui/icons-material/QueueMusic';
import {usePlayer} from "../../context/PlayerContext.ts";
import { Tooltip, ListItem, ListItemIcon, ListItemText, ListItemButton  } from '@mui/material';
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";

interface PlaylistItemProps {
    playlist: PlaylistDesc 
    onSuccess: () => void; 

}

export const PlaylistItem: React.FC<PlaylistItemProps> = ({ playlist, onSuccess }) => { 
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const mutation = useMutation({
        mutationFn: async (data: PlaylistAddTrackRequest) =>
            await axios.post(`/api/playlists/${playlist.id}/tracks`, data
        ),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['playlists'] });
            onSuccess(); 
        },
        onError: (error) => {
            console.error('Error adding track to playlist:', error);
        },
    });
      
    const { currentTrack } = usePlayer();

    const [selectedIndex, setSelectedIndex] = React.useState<number | null> (null);

    const iconColor = selectedIndex && selectedIndex === playlist.id ? 'success' : 'primary';
    const handleListItemClick = (event: React.MouseEvent<HTMLLIElement, MouseEvent>, index:number | null) => {
        setSelectedIndex(index);
        if (currentTrack) {
            mutation.mutate({track_id: currentTrack.id});
            console.log("current track not null")
        } else {
            console.log("current track null");
        }
        console.log(playlist.id)
        navigate(`/playlists/${playlist.id}`);
    };

    return (
        <ListItem
            key={playlist.id} 
            onClick={(event) => handleListItemClick(event, playlist.id)}
            sx={{ "&:hover": { cursor: "pointer", background: '#2e2d2d'} }}   
            disablePadding
        > 
            <ListItemButton
            >
                <Tooltip title="Playlist" placement="top-end">
                <ListItemIcon>
                    <QueueMusicIcon fontSize='large'
                    color = {iconColor}
                />
                </ListItemIcon>
                </Tooltip>
                <ListItemText
                primary={playlist.name}
                secondary = {null}
                />

            </ListItemButton>    
        </ListItem>
    )
}
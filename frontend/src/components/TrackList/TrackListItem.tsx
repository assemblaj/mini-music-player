import * as React from 'react';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Typography from '@mui/material/Typography';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import type { Track } from '../../../../shared/types';
import {usePlayer} from "../../context/PlayerContext.ts";
import Tooltip from '@mui/material/Tooltip';
import ListItemButton from '@mui/material/ListItemButton';
import IconButton from '@mui/material/IconButton';
import PlaylistRemoveIcon from '@mui/icons-material/PlaylistRemove';

interface TrackListItemProps {
    track: Track 
    isDetail?: boolean
    handleDeleteClick?: (track_id: number) => void; 
}

export const TrackListItem: React.FC<TrackListItemProps> = ({ track, isDetail, handleDeleteClick }) => { 
    const { currentTrack, setTrack }  = usePlayer(); 

    const iconColor = currentTrack && currentTrack.id === track.id ? 'success' : 'primary';
    const handleClick = () => {
      setTrack(track);
    };

    const handleDeleteOnClick = () => {
      if (isDetail && handleDeleteClick){ 
        handleDeleteClick(track.id)
      }
    }

    return (
      <ListItem 
        alignItems="flex-start"
        onClick = {handleClick}
        key={track.id}
        sx={{ "&:hover": { cursor: "pointer", background: '#2e2d2d' } }}
        secondaryAction = { isDetail &&
            <Tooltip title="Remove" placement="top-end">  
                  <IconButton edge="end" aria-label="fingerprint"
                  sx = {{
                  "&:hover": { cursor: "pointer", color:"#b71c1c",  background: '#212121'}
                  }}
                  onClick = {handleDeleteOnClick}
                  >
                    <PlaylistRemoveIcon fontSize='large'
                    color="primary" />
                  </IconButton>
            </Tooltip>
        }
      >
        <Tooltip title="Play" placement="top-end">
          <ListItemIcon>
              <MusicNoteIcon fontSize='large'
              color = {iconColor}
          />
          </ListItemIcon>
        </Tooltip>
        <ListItemText
          primary={track.title}
          secondary={
            <React.Fragment>
              <Typography
                component="span"
                variant="body2"
                sx={{ color: 'text.primary', display: 'inline' }}
              >
                { track.artist}
              </Typography>
            </React.Fragment>
          }
        />
      </ListItem>        
    )
}
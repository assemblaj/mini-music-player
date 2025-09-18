import * as React from 'react';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import type { Track } from '../../../../shared/types';
import { TrackListItem } from './TrackListItem';
import CircularProgress from '@mui/material/CircularProgress';
import  { Typography } from '@mui/material'; 
import type { UseQueryResult } from '@tanstack/react-query';
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface TrackListProps {
    useTracks: (id?:number) => UseQueryResult<Track[], Error> 
    playlist_id?: number
}

export const TrackList: React.FC<TrackListProps> = ({ useTracks, playlist_id }) => { 
    const queryClient = useQueryClient();
    
    const { data, isLoading, isError, error } = useTracks(playlist_id); 
    const tracks = data; 

    const deleteMutation = useMutation({
        mutationFn: (track_id: number) => 
            axios.delete(`/api/playlists/${playlist_id}/tracks/${track_id}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['playlist'] });
        }
    });

    const handleDelete = (track_id: number) => {
      deleteMutation.mutate(track_id);
    };

    return (
        <>
        { (!isLoading && !isError) &&
            <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
                {tracks && tracks.map((track: Track, index:number) => (
                    <React.Fragment key={track.id}>
                        <TrackListItem 
                        track= {track} isDetail= {playlist_id !== undefined}
                            handleDeleteClick ={handleDelete}
                        /> 
                        {((index + 1) < tracks.length) &&
                            <Divider /> 
                        }
                    </React.Fragment>
                ))}
            </List>
        }

        { isError && 
            <>
                <Typography variant="h2"> Error: {error.name} </Typography>
                <Typography variant="body2"> {error.message} </Typography>
 
            </> 
        }

        { isLoading && 
                  <CircularProgress color="primary" size="150px" />
        }
        </>
    );
}
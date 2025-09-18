import * as React from 'react';
import { usePlaylists } from '../../api/usePlaylists';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import CircularProgress from '@mui/material/CircularProgress';
import  { Typography } from '@mui/material'; 
import type { PlaylistDesc } from '../../../../shared/types';
import { PlaylistItem } from './PlaylistItem';

interface PlaylistListProps {
    onSuccess: () => void; 

}

export const PlaylistList: React.FC<PlaylistListProps> = ({ onSuccess }) => { 
    const { data, isLoading, isError, error } = usePlaylists(); 
    return (
        <>
        { (!isLoading && !isError) &&
            <List sx={{ width: '100%', maxWidth: 360, height:300, bgcolor: 'background.paper' }}>
                {data && data.map((playlist: PlaylistDesc, index:number) => (
                    <React.Fragment key={playlist.id}>
                        <PlaylistItem onSuccess={onSuccess} playlist={playlist} /> 
                        {((index + 1) < data.length) &&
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
    )
}
import IconButton from '@mui/material/IconButton';
import PlaylistAddIcon from '@mui/icons-material/PlaylistAdd';

interface AddToPlaylistControlProps {
  onClick: () => void;
}

export const AddToPlaylistControl: React.FC<AddToPlaylistControlProps> = ({ onClick  }) => { 
    return (
        <IconButton onClick={onClick} color="primary">
            <PlaylistAddIcon /> 
        </IconButton>
    )
}
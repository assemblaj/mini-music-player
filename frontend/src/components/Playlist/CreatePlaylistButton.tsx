import Button from '@mui/material/Button';

interface CreatePlaylistButtonProps {
  onClick: () => void; 
}

export const CreatePlaylistButton: React.FC<CreatePlaylistButtonProps> = ({ onClick  }) => { 
    return (
        <Button onClick={onClick} variant="contained">Create New Playlist</Button>

    )
}
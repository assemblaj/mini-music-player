import DialogTitle from '@mui/material/DialogTitle';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import { PlaylistList } from "./PlaylistList.tsx";
import Divider from '@mui/material/Divider';
import {CreatePlaylistButton} from './CreatePlaylistButton.tsx';
import { useState } from "react";
import { PlaylistFormDialog } from '../../forms/PlaylistFormDialog.tsx';
import  { Typography } from '@mui/material'; 
import Button from '@mui/material/Button';

interface PlaylistFormDialogProps {
  open: boolean; 
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

export const PlaylistSelectDialog: React.FC<PlaylistFormDialogProps> = ({ open, setOpen  }) => { 
    // 'initial', 'form', 'success'
    const [dialogContent, setDialogContent] = useState('initial'); 
    
    const handleClose = () => {
        setOpen(false);
        setDialogContent('initial'); // Reset content when closing
    };
    const handleNextStep = () => setDialogContent('form');
    const handleSubmitSuccess = () => setDialogContent('success');

    const renderContent = () => {
        switch (dialogContent) {
          case 'initial':
            return (
              <>
                <CreatePlaylistButton onClick={handleNextStep} /> 
                <PlaylistList onSuccess={handleSubmitSuccess} /> 
              </>
            );
          case 'form':
            return (
                <PlaylistFormDialog onSuccess={handleSubmitSuccess} />
            );
          case 'success':
            return (
              <>
                <Typography>Operation successful!</Typography>
                <Button onClick={handleClose}>Close</Button>
              </>
            );
          default:
            return null;
        }
      };

    return (
        <Dialog onClose={handleClose} open={open}>
            <DialogTitle
                aria-labelledby="responsive-dialog-title">{ `Select Playlist`} </DialogTitle>
            <Divider /> 
            <DialogContent>
                {renderContent()}
            </DialogContent>
        </Dialog>
    )
}
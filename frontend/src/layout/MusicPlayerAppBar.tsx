import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box'; 


export default function MusicPlayerAppBar() {

    return (
        <AppBar>
            <Toolbar
                sx={{
                    justifyContent: 'center',
                }}        
            >
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                    }}>

       
                    <Typography
                        variant="h6"
                        component="div"
                    >
                        Mini Music Player 
                    </Typography>
                </Box>
        </Toolbar>
        </AppBar>
    ); 
}



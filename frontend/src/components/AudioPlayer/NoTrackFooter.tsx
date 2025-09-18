
import Paper from '@mui/material/Paper';
import BottomNavigation from '@mui/material/BottomNavigation';
import logo from '../../assets/images/player.svg';
import Box from '@mui/material/Box'; 


export default function NoTrackFooter() {
    return (
      <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3}>
            <BottomNavigation>
                    <Box
                    component="img"
                    sx={{ height: 45, pt:.5  }} 
                    alt="Mini Music Player"
                        src={logo}
                    />    
            </BottomNavigation>
      </Paper>
    );
}
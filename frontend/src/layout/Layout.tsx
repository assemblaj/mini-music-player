import { Outlet } from "react-router-dom";
import MusicPlayerAppBar from "./MusicPlayerAppBar";
import GlobalAudioPlayer from '../components/AudioPlayer/AudioPlayer'
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import MusicPlayerTabs from "./MustPlayerTabs";
import { LayoutProvider } from '../context/LayoutProvider';

export default function Layout() {
    return (
        <>
            <LayoutProvider>
                <Container maxWidth="md" >
                    <Paper elevation={3} sx={{ p: 3, mt: 2, minHeight: "500px" }}>
                                <MusicPlayerAppBar />
                                <MusicPlayerTabs /> 
                                <Outlet />        
                                <GlobalAudioPlayer /> 
                    </Paper>
                </Container>
            </LayoutProvider>
        </>
    );
}

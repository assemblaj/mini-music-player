import { Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import Layout from './layout/Layout'

import './App.css'
import TrackListPage from "./pages/TrackListPage";
import PlaylistListPage from "./pages/PlaylistListPage";
import PlaylistDetailPage from "./pages/PlaylistDetailPage";

const queryClient = new QueryClient()

function App() {
    return (
        <QueryClientProvider client={queryClient}>
                <Routes>
                    <Route element={<Layout />}>
                        <Route index element={<TrackListPage/>} />
                        <Route path="/playlists" element={<PlaylistListPage />} /> 
                        <Route path="/playlists/:id" element={<PlaylistDetailPage />} /> 
                    </Route>
                </Routes>
        </QueryClientProvider>
    )
}

export default App;

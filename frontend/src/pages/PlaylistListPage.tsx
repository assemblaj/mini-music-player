/* eslint-disable @typescript-eslint/no-unused-vars */
import { PlaylistList } from "../components/Playlist/PlaylistList";
import { useLayout } from '../context/LayoutContext';
import {  useEffect } from "react";



export default function PlaylistListPage() {
    const { currentValue, setValue }  = useLayout(); 

    useEffect(() => {
         setValue("/playlists")
    }, [setValue]); 

    const dummyFunction = () => {};

    return (
        <PlaylistList onSuccess={dummyFunction} /> 
    )
}
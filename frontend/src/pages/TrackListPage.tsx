/* eslint-disable @typescript-eslint/no-unused-vars */
import { useTracks } from '../api/useTracks';
import {TrackList} from '../components/TrackList/TrackList';
import { useLayout } from '../context/LayoutContext';
import {  useEffect } from "react";

export default function TrackListPage() {
    const { currentValue, setValue }  = useLayout(); 
    useEffect(() => {
         setValue("/")
    }, [setValue]); 

    return (
        <>
            <TrackList useTracks={useTracks} /> 
        </>
    )
}
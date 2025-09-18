import type { Track } from "../../../shared/types";

export interface TrackListState {
    tracks: Track[]; 
    loading: boolean; 
    error: ApiError | null
}

export type TrackListAction =
    | { type: "GET_TRACKS_REQUEST" } 
    | { type: "GET_TRACKS_SUCCESS"; payload: Track[]}
    | { type: "GET_TRACKS_FAILURE"; payload: ApiError}


interface ApiError {
    status: number, 
    message: string, 
}
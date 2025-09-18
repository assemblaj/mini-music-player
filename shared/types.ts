export interface Track {
    id:               number; 
    title:            string;
    artist:           string; 
    filepath:         string; 
    duration_seconds: number; 
};

export interface PlaylistInTrackResponse {
    track_found: boolean;
}

export interface Playlist {
    id:     number; 
    name:   string;
    tracks: Track[]; 
}; 

export interface PlaylistDesc {
    id:     number; 
    name:   string;
}

export interface PlaylistFormData {
    name: string; 
}

export interface PlaylistAddTrackRequest {
    track_id: number; 
}

export interface EmptyPlaylistRequest {
    playlist_title: string; 
}

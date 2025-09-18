import { Router, Request, Response } from 'express';

import { 
    AddPlaylist, 
    DeleteTrackFromPlaylist, 
    GetPlaylistById, 
    GetPlaylists, 
    InsertTrackIntoPlayilst,
    PlaylistHasTrack
} from '../utils/db.js';


import { 
    Track, 
    Playlist, 
    PlaylistFormData, 
    PlaylistAddTrackRequest, 
    EmptyPlaylistRequest,
    PlaylistDesc,
    PlaylistInTrackResponse
 } from '../../shared/types.js';

const playlists = Router(); 
const ROOT = '/api';

const PLAYLISTS_ROUTE = "/playlists";
playlists.get(ROOT + PLAYLISTS_ROUTE, (req: Request, res: Response) => {
    const playlists: PlaylistDesc[] = GetPlaylists(); 
    res.json(playlists);
}); 


const PLAYLIST_ROUTE = "/playlists/:id";
playlists.get(ROOT + PLAYLIST_ROUTE, (req: Request, res: Response) => {
    const playlist_id = Number(req.params.id); 
  
    try {
        const result:Playlist = GetPlaylistById(playlist_id); 
        res.json(result);
    } catch (error: any) {
        res.status(404).send({error: error.message}); 
    }
}); 

playlists.post(ROOT + PLAYLISTS_ROUTE, (req: Request, res: Response) => {
    const playlistFormData = req.body as PlaylistFormData; 
    const result = AddPlaylist(playlistFormData.name)
    res.json(result);
}); 

const ADD_PLAYLIST_TRACK_ROUTE = "/playlists/:id/tracks";
playlists.post(ROOT + ADD_PLAYLIST_TRACK_ROUTE, (req: Request, res: Response) => {
    const playlist_id = Number(req.params.id); 
    const add_track_request = req.body as PlaylistAddTrackRequest; 
    
    try {
        if (!PlaylistHasTrack(playlist_id, add_track_request.track_id)) 
            InsertTrackIntoPlayilst(playlist_id, add_track_request.track_id);
        res.send(); 
    } catch (error: any) {
        res.status(404).send({error: error.message}); 
    }
}); 

const PLAYLIST_TRACK_ROUTE = "/playlists/:id/tracks/:track_id";
playlists.get(ROOT + PLAYLIST_TRACK_ROUTE,(req: Request, res: Response) => {
    const playlist_id = Number(req.params.id);
    const track_id = Number(req.params.track_id);

    try {
        const track_found = PlaylistHasTrack(playlist_id, track_id);
        const response:PlaylistInTrackResponse = {
            track_found
        }
        res.json(response);
    } catch (error: any) {
        res.status(404).send({error: error.message}); 
    }
});

const DELETE_PLAYLIST_TRACK_ROUTE = "/playlists/:id/tracks/:track_id";
playlists.delete(ROOT + DELETE_PLAYLIST_TRACK_ROUTE,(req: Request, res: Response) => {
    const playlist_id = Number(req.params.id);
    const track_id = Number(req.params.track_id);

    try {
        DeleteTrackFromPlaylist(playlist_id, track_id);
        res.status(204).send(); 
    } catch (error: any) {
        res.status(404).send({error: error.message}); 
    }
});

export default playlists; 
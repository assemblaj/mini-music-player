import { Router } from 'express';
import { AddPlaylist, DeleteTrackFromPlaylist, GetPlaylistById, GetPlaylists, InsertTrackIntoPlayilst, PlaylistHasTrack } from '../utils/db.js';
const playlists = Router();
const ROOT = '/api';
const PLAYLISTS_ROUTE = "/playlists";
playlists.get(ROOT + PLAYLISTS_ROUTE, (req, res) => {
    const playlists = GetPlaylists();
    res.json(playlists);
});
const PLAYLIST_ROUTE = "/playlists/:id";
playlists.get(ROOT + PLAYLIST_ROUTE, (req, res) => {
    const playlist_id = Number(req.params.id);
    try {
        const result = GetPlaylistById(playlist_id);
        res.json(result);
    }
    catch (error) {
        res.status(404).send({ error: error.message });
    }
});
playlists.post(ROOT + PLAYLISTS_ROUTE, (req, res) => {
    const playlistFormData = req.body;
    const result = AddPlaylist(playlistFormData.name);
    res.json(result);
});
const ADD_PLAYLIST_TRACK_ROUTE = "/playlists/:id/tracks";
playlists.post(ROOT + ADD_PLAYLIST_TRACK_ROUTE, (req, res) => {
    const playlist_id = Number(req.params.id);
    const add_track_request = req.body;
    try {
        if (!PlaylistHasTrack(playlist_id, add_track_request.track_id))
            InsertTrackIntoPlayilst(playlist_id, add_track_request.track_id);
        res.send();
    }
    catch (error) {
        res.status(404).send({ error: error.message });
    }
});
const PLAYLIST_TRACK_ROUTE = "/playlists/:id/tracks/:track_id";
playlists.get(ROOT + PLAYLIST_TRACK_ROUTE, (req, res) => {
    const playlist_id = Number(req.params.id);
    const track_id = Number(req.params.track_id);
    try {
        const track_found = PlaylistHasTrack(playlist_id, track_id);
        const response = {
            track_found
        };
        res.json(response);
    }
    catch (error) {
        res.status(404).send({ error: error.message });
    }
});
const DELETE_PLAYLIST_TRACK_ROUTE = "/playlists/:id/tracks/:track_id";
playlists.delete(ROOT + DELETE_PLAYLIST_TRACK_ROUTE, (req, res) => {
    const playlist_id = Number(req.params.id);
    const track_id = Number(req.params.track_id);
    try {
        DeleteTrackFromPlaylist(playlist_id, track_id);
        res.status(204).send();
    }
    catch (error) {
        res.status(404).send({ error: error.message });
    }
});
export default playlists;

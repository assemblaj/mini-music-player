import { Router } from 'express';
import { GetTracks } from '../utils/db.js';
const tracks = Router();
const ROOT = '/api';
const TRACKS_ROUTE = "/tracks";
tracks.get(ROOT + TRACKS_ROUTE, (req, res) => {
    const tracks = GetTracks();
    res.json(tracks);
});
export default tracks;

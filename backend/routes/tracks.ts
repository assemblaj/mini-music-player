import { Router, Request, Response } from 'express';
import { Track } from '../../shared/types.js';
import { GetTracks } from '../utils/db.js';

const tracks = Router(); 

const ROOT = '/api';

const TRACKS_ROUTE = "/tracks"
tracks.get(ROOT + TRACKS_ROUTE, (req: Request, res: Response) => {
    const tracks: Track[] = GetTracks(); 
    res.json(tracks);
}); 

export default tracks; 



import express, { Router, Request, Response } from 'express';
import tracks from './routes/tracks.js';
import playlists from './routes/playlists.js';

const app = express();
const port = process.env.PORT || 5000;

app.use(express.static('public')); 
app.use(express.json()); 
app.use(tracks);
app.use(playlists);

// Start the server 
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});



CREATE TABLE IF NOT EXISTS tracks (
    id INTEGER PRIMARY KEY, 
    title TEXT NOT NULL, 
    artist TEXT NOT NULL, 
    filepath TEXT NOT NULL, 
    duration_seconds INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS playlists (
    id INTEGER PRIMARY KEY, 
    name TEXT NOT NULL 
);
  
CREATE TABLE IF NOT EXISTS playlist_tracks (
    playlist_id INTEGER REFERENCES playlists(id), 
    track_id INTEGER REFERENCES tracks(id), 
    order_in_playlist INTEGER NOT NULL
);    
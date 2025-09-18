import Database from 'better-sqlite3';
import { 
    PlaylistTracksRow, 
} from '../types/index.js';

import { 
    Track, 
    Playlist, 
    PlaylistFormData, 
    PlaylistAddTrackRequest, 
    EmptyPlaylistRequest,
    PlaylistDesc
 } from '../../shared/types.js';

const DB_DIR = process.env.DB_DR || './db/music_library.db';

const db = new Database(DB_DIR);
db.pragma('foreign_keys = ON');
db.pragma('journal_mod = VAL'); 

const getTracks = db.prepare(
  `SELECT * FROM tracks;`
);

const getPlaylistById = db.prepare(
  `
    SELECT
        p.id                 AS playlist_id, 
        p.name               AS playlist_name, 
        t.id                 AS track_id, 
        t.title              AS track_title, 
        t.artist             AS track_artist, 
        t.filepath           AS track_filepath, 
        t.duration_seconds   AS track_duration_seconds, 
        pt.order_in_playlist AS playlist_track_number
    FROM
        playlists AS p
    JOIN
        playlist_tracks AS pt ON ? = pt.playlist_id
    JOIN
        tracks AS t ON pt.track_id = t.id
    ORDER BY
        p.id, pt.order_in_playlist;
  `
);

const getPlaylistDecs = db.prepare(
    `SELECT * FROM playlists;`    
);

const getPlaylistNameById = db.prepare(
    `SELECT name FROM playlists WHERE id = ?;`
);

const addPlaylist = db.prepare(
`
    INSERT INTO playlists (name)
    VALUES (?)
`    
);

const addTrack = db.prepare(
`
    INSERT INTO tracks (title, artist, filepath, duration_seconds)
    VALUES (?, ?, ?, ?)
`    
);

const insertTrackIntoPlaylist = db.prepare(
`
    INSERT INTO playlist_tracks (playlist_id, track_id, order_in_playlist)
    VALUES (?, ?, 
            COALESCE ( 
              ( SELECT MAX(order_in_playlist)
                FROM playlist_tracks 
                WHERE playlist_id = ?), - 1) + 1)
`    
);

const deleteTrackFromPlaylist = db.prepare(
`
    DELETE FROM playlist_tracks 
    WHERE playlist_id = ? AND track_id = ?;
`
);

const playlistExists = db.prepare(
`
    SELECT 1 
    FROM playlists 
    WHERE id = ?
`    
);

// For the case where we only want to return an 
// empty playlist, we want to get the name without
// doing another query
const existingEmptyPlaylist = db.prepare(
`
    SELECT
        p.name AS playlist_title
    FROM
        playlists AS p
    LEFT JOIN
        playlist_tracks AS pt ON p.id = pt.playlist_id
    WHERE
        p.id = ? AND pt.track_id IS NULL;
`    
);

const trackExists = db.prepare(
`
    SELECT 1 
    FROM tracks 
    WHERE id = ?
`    
);

const playlistHasTrack = db.prepare(
`
    SELECT 1 FROM playlist_tracks 
    WHERE playlist_id = ? AND track_id = ?; 
`
)

export function GetTracks(): Track[] {
    const result = getTracks.all() as Track[];
    return result; 
}

// List of descriptions of playlists intended for main view 
export function GetPlaylists(): PlaylistDesc[] {
    const rows = getPlaylistDecs.all() as PlaylistDesc[];
    return rows; 
}

// Playlist and its tracks intended for detail 
export function GetPlaylistById(playlist_id: number): Playlist {
    let result = ExistingEmptyPlaylist(playlist_id);
    if  (result) {
        let name = result; 
        const playlist: Playlist = { id: playlist_id,  name: name,  tracks: [] };
        return playlist; 
    }

    const playlist_rows = getPlaylistById.all(playlist_id) as PlaylistTracksRow[]; 
    if (playlist_rows.length > 0) {
        const playlists = assemblePlaylists(playlist_rows);
        if (playlists.length > 0) {
            return playlists[0];
        }
    }
            
    throw new Error("Playilst not found");

}

function assemblePlaylists(playlist_track_rows: PlaylistTracksRow[]) {
    const playlists: Playlist[] = []; 
    const playlistMap = new Map<number, Playlist>(); 
    
    for (const row of playlist_track_rows) {
        let playlist = playlistMap.get(row.playlist_id);
        if (!playlist) {
            playlist = {
                id:     row.playlist_id, 
                name:   row.playlist_name,
                tracks: [], 
            };
            playlistMap.set(row.playlist_id, playlist);
            playlists.push(playlist);
        }

        const track: Track = {
            id:               row.track_id, 
            title:            row.track_title, 
            artist:           row.track_artist, 
            filepath:         row.track_filepath, 
            duration_seconds: row.track_duration_seconds
        };
        playlist.tracks.push(track);
    }
    return playlists; 
}

export function AddPlaylist(name: string) {
    const result = addPlaylist.run(name);
    return {new_playlist_id: result.lastInsertRowid};
}

export function DeleteTrackFromPlaylist(playlist_id: number, track_id: number) {
    if (!PlaylistExists(playlist_id)) {   
        throw new Error("Playilst not found");
    } else if (!TrackExists(track_id)) {
        throw new Error("Track not found"); 
    } 

    deleteTrackFromPlaylist.run(playlist_id, track_id ); 
    return { success: true }; 
}

export const InsertTrackIntoPlayilst = db.transaction((playlist_id: number, track_id:number) => {
    if (!PlaylistExists(playlist_id)) {   
        throw new Error("Playilst not found");
    } else if (!TrackExists(track_id)) {
        throw new Error("Track not found"); 
    } 

    insertTrackIntoPlaylist.run(playlist_id, track_id, playlist_id);
});

function PlaylistExists(playlist_id: number): boolean {
    const rows = playlistExists.all(playlist_id);
    return rows.length > 0; 
}

function ExistingEmptyPlaylist(playlist_id: number): string | null {
    const rows =  existingEmptyPlaylist.all(playlist_id) as EmptyPlaylistRequest[];
    if (rows.length === 0) return null; 
    return rows[0].playlist_title;
}

export function PlaylistHasTrack(playlist_id:number, track_id: number):boolean {
    if (!PlaylistExists(playlist_id)) {   
        throw new Error("Playilst not found");
    } else if (!TrackExists(track_id)) {
        throw new Error("Track not found"); 
    } 
        
    const rows = playlistHasTrack.all(playlist_id, track_id);
    return rows.length > 0; 
}

function TrackExists(track_id: number): boolean {
    const rows = trackExists.all(track_id);
    return rows.length > 0; 
}


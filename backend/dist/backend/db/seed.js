import * as mm from 'music-metadata';
import * as fs from 'fs';
import * as path from 'path';
import Database from 'better-sqlite3';
const muusicDir = process.cwd() + "/public/audio/";
const sqlFilePath = "./db/schema.sql";
const db = new Database("./db/music_library.db");
db.pragma('foreign_keys = ON');
db.pragma('journal_mod = VAL');
initDatabase();
const addTrackPrepared = db.prepare(`
    INSERT INTO tracks (title, artist, filepath, duration_seconds)
    VALUES (?, ?, ?, ?)
`);
async function getMetadata(filepath, relativePath) {
    try {
        const metadata = await mm.parseFile(filepath);
        const neededMetadata = {
            title: metadata.common.title ?? "Title",
            artist: metadata.common.artist ?? "Artist",
            filepath: relativePath,
            duration_seconds: metadata.format.duration ?? 0,
        };
        return neededMetadata;
    }
    catch (error) {
        console.error(error.message);
        process.exit();
    }
}
function seed() {
    fs.readdir(muusicDir, (err, entries) => {
        if (err) {
            console.error('Error reading directory:', err);
            return;
        }
        entries.forEach(async (entry) => {
            const currentPath = path.join(muusicDir, entry);
            const metadata = await getMetadata(currentPath, entry);
            const result = addTrackPrepared.run(metadata?.title, metadata?.artist, metadata?.filepath, metadata?.duration_seconds);
        });
    });
}
function initDatabase() {
    try {
        const sql = fs.readFileSync(sqlFilePath, 'utf-8');
        db.exec(sql);
    }
    catch (error) {
        console.error("Error executing SQL file: ", error.message);
        process.exit();
    }
}
function viewResults() {
    const viewSeedResultsPrepared = db.prepare(`SELECT * FROM tracks`);
    const rows = viewSeedResultsPrepared.all();
    console.log(rows);
}
seed();
viewResults();

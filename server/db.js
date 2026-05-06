const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbPath = process.env.DB_PATH || path.join(__dirname, 'data.db');

// Ensure the directory exists before creating the database
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new Database(dbPath);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT DEFAULT '',
    company TEXT DEFAULT '',
    interest TEXT DEFAULT '',
    message TEXT DEFAULT '',
    plot_id TEXT DEFAULT NULL,
    plot_area TEXT DEFAULT '',
    plot_sector TEXT DEFAULT '',
    source TEXT NOT NULL CHECK(source IN ('contact_form', 'plot_inquiry', 'brochure_download')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS plot_statuses (
    plot_id TEXT PRIMARY KEY,
    status TEXT CHECK(status IN ('Available', 'Reserved', 'Sold')) DEFAULT 'Available',
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS visitors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ip_address TEXT DEFAULT '',
    page_visited TEXT DEFAULT '/',
    device_type TEXT DEFAULT 'unknown',
    user_agent TEXT DEFAULT '',
    screen_width INTEGER DEFAULT 0,
    referrer TEXT DEFAULT '',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

module.exports = db;

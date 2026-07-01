import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const DB_PATH = path.join(process.cwd(), 'data', 'beauty.db');

function getDb(): Database.Database {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  const db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  initSchema(db);
  return db;
}

function initSchema(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT NOT NULL DEFAULT 'Admin',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT,
      image_url TEXT,
      category TEXT DEFAULT 'general',
      published INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS videos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      video_url TEXT,
      thumbnail_url TEXT,
      youtube_url TEXT,
      published INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS gallery (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      image_url TEXT NOT NULL,
      category TEXT DEFAULT 'general',
      published INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      price TEXT,
      duration TEXT,
      image_url TEXT,
      sort_order INTEGER DEFAULT 0,
      published INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      service TEXT,
      message TEXT,
      status TEXT DEFAULT 'new',
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);

  const adminExists = db.prepare('SELECT id FROM admins LIMIT 1').get();
  if (!adminExists) {
    const bcrypt = require('bcryptjs');
    const hash = bcrypt.hashSync('admin123', 10);
    db.prepare('INSERT INTO admins (email, password_hash, name) VALUES (?, ?, ?)').run(
      'admin@beauty.uz', hash, 'Salon Admin'
    );
  }

  const defaultSettings: Record<string, string> = {
    salon_name: 'Beauty Salon',
    salon_tagline: "Go'zallik va nafosatning markazi",
    salon_phone: '+998 90 123 45 67',
    salon_address: 'Toshkent sh., Chilonzor tumani',
    salon_instagram: '',
    salon_telegram: '',
    salon_facebook: '',
    hero_title: "Go'zalligingizni kashf eting",
    hero_subtitle: 'Professional xizmat, zamonaviy usullar va yuqori sifatli mahsulotlar bilan sizni yangi bosqichga olib chiqamiz',
    about_text: "Biz professional go'zallik saloni sifatida mijozlarimizga eng yaxshi xizmatlarni taqdim etamiz. Tajribali mutaxassislarimiz har bir mijozga individual yondashuv bilan xizmat ko'rsatadi.",
    working_hours: 'Du-Sh: 09:00 - 20:00',
  };

  const insertSetting = db.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)');
  for (const [key, value] of Object.entries(defaultSettings)) {
    insertSetting.run(key, value);
  }

  const servicesCount = db.prepare('SELECT COUNT(*) as c FROM services').get() as { c: number };
  if (servicesCount.c === 0) {
    const services = [
      ['Soch kesish', 'Har qanday uzunlik va turga mos professional soch kesish', '80,000 so\'m', '45-60 daqiqa', 1],
      ['Soch bo\'yash', 'Zamonaviy bo\'yash texnikalari bilan sochingizni yangilang', '200,000 so\'m', '2-3 soat', 2],
      ['Manikur', 'Professional manikur va nail art xizmatlari', '60,000 so\'m', '60 daqiqa', 3],
      ['Pedikur', 'Oyoq parvarishi va pedikur', '70,000 so\'m', '75 daqiqa', 4],
      ['Yuz parvarishi', 'Teri tipingizga mos chuqur tozalash va parvarish', '150,000 so\'m', '90 daqiqa', 5],
      ['Brovi dizayn', 'Qaravlar shakllantirish va bo\'yash', '50,000 so\'m', '45 daqiqa', 6],
    ];
    const insertService = db.prepare(
      'INSERT INTO services (name, description, price, duration, sort_order) VALUES (?, ?, ?, ?, ?)'
    );
    for (const s of services) insertService.run(...s);
  }
}

let _db: Database.Database | null = null;

export function db(): Database.Database {
  if (!_db) _db = getDb();
  return _db;
}

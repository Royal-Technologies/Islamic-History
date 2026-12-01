/**
 * Universal Seed JSON Importer for Islamic History
 * Usage: node scripts/import-seed-json.js <seed_file.json>
 */
'use strict';

const fs = require('fs');
const path = require('path');
const dbApi = require('./db');

const fileName = process.argv[2];
if (!fileName) {
  console.error('Usage: node scripts/import-seed-json.js <seed_file.json>');
  process.exit(1);
}

const filePath = path.isAbsolute(fileName) ? fileName : path.join(__dirname, '..', fileName);
if (!fs.existsSync(filePath)) {
  console.error('File not found:', filePath);
  process.exit(1);
}

dbApi.initDatabase();
const db = dbApi.getDb();

const raw = fs.readFileSync(filePath, 'utf8');
const events = JSON.parse(raw);

console.log(`[Import] Processing ${events.length} Islamic events from ${path.basename(filePath)}...`);

const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const bnMonths = [
  '', 'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
];
function toBn(n) {
  return String(n).replace(/[0-9]/g, d => bnDigits[parseInt(d, 10)]);
}

const stmt = db.prepare(`
  INSERT INTO islamic_history_items
  (uid, category, event_type, event_year, event_year_display, hijri_date, event_date, target_day, target_month, title, summary, description, significance, location, reference, tags, priority, is_active)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

let inserted = 0;
let skipped = 0;

db.exec('BEGIN TRANSACTION');
try {
  for (const ev of events) {
    const existing = db.prepare('SELECT id FROM islamic_history_items WHERE title = ?').get(ev.title);
    if (!existing) {
      const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
      const category = ['khilafah', 'scholars', 'ummah'].includes(ev.category) ? ev.category : 'khilafah';
      const prefix = category === 'khilafah' ? 'KH' : (category === 'scholars' ? 'SC' : 'UM');
      const monthPad = String(ev.target_month).padStart(2, '0');
      const dayPad = String(ev.target_day).padStart(2, '0');
      const uid = ev.uid || `IH-${prefix}-${monthPad}${dayPad}-${randomSuffix}`;

      const yearNum = parseInt(ev.event_year, 10);
      const yearDisplay = ev.event_year_display || `${toBn(yearNum)} খ্রিস্টাব্দ`;
      const eventDate = ev.event_date || `${toBn(ev.target_day)} ${bnMonths[ev.target_month] || ''}`.trim();

      stmt.run(
        uid,
        category,
        ev.event_type || 'event',
        yearNum,
        yearDisplay,
        ev.hijri_date || null,
        eventDate,
        parseInt(ev.target_day, 10),
        parseInt(ev.target_month, 10),
        ev.title,
        ev.summary || ev.description,
        ev.description || ev.summary,
        ev.significance || null,
        ev.location || null,
        ev.reference || 'ইসলামী ইতিহাস আর্কাইভ',
        ev.tags || '',
        parseInt(ev.priority, 10) || 1,
        1
      );
      inserted++;
    } else {
      skipped++;
    }
  }
  db.exec('COMMIT');
} catch (err) {
  db.exec('ROLLBACK');
  throw err;
}

console.log(`[Success] Inserted: ${inserted}, Skipped (Already existed): ${skipped}`);
dbApi.exportToJson();
console.log('[Success] Synced database to database/items.json');

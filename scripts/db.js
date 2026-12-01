/**
 * Islamic History — SQLite Database Engine
 * Brand: Islamic History — ইসলামী ইতিহাসের এই দিনে
 * Credits: Royal Technologies (https://www.royaltechbd.com/)
 */
'use strict';

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const dbDir = path.join(rootDir, 'database');
const dbPath = path.join(dbDir, 'islamic_history.sqlite');
const schemaPath = path.join(dbDir, 'schema.sql');
const seedPath = path.join(dbDir, 'seed-history.json');
const itemsJsonPath = path.join(dbDir, 'items.json');

const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const bnMonths = [
  '', 'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
];

function toBn(num) {
  return String(num).replace(/[0-9]/g, d => bnDigits[parseInt(d, 10)]);
}

let _dbInstance = null;

function getDb() {
  if (_dbInstance) return _dbInstance;

  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  // Use Node.js built-in DatabaseSync (Node 22+)
  try {
    const { DatabaseSync } = require('node:sqlite');
    _dbInstance = new DatabaseSync(dbPath);
  } catch (err) {
    try {
      const Database = require('better-sqlite3');
      _dbInstance = new Database(dbPath);
    } catch (e2) {
      throw new Error('SQLite engine not available. Please ensure Node.js 22+ is used.');
    }
  }

  return _dbInstance;
}

/**
 * Initialize database schema and seed data
 */
function initDatabase() {
  const db = getDb();
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');

  const statements = schemaSql
    .split(';')
    .map(s => s.trim())
    .filter(s => s.length > 0);

  for (const stmt of statements) {
    db.exec(stmt + ';');
  }

  const countRow = db.prepare('SELECT COUNT(*) as count FROM islamic_history_items').get();
  const count = Number(countRow.count || 0);

  if (count === 0 && fs.existsSync(seedPath)) {
    const seedData = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
    bulkInsertItems(seedData);
    console.log(`[Database] Initialized with ${seedData.length} curated Islamic history events.`);
  } else {
    console.log(`[Database] Database ready with ${count} existing Islamic history items.`);
  }

  exportToJson();
}

/**
 * Insert a single Islamic history item
 */
function insertItem(item, skipExport = false) {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO islamic_history_items
    (uid, category, event_type, event_year, event_year_display, hijri_date, event_date, target_day, target_month, title, summary, description, significance, location, reference, tags, priority, is_active)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const category = ['khilafah', 'scholars', 'ummah'].includes(item.category) ? item.category : 'khilafah';
  const categoryPrefix = category === 'khilafah' ? 'KH' : (category === 'scholars' ? 'SC' : 'UM');
  const monthNum = parseInt(item.target_month, 10) || 1;
  const dayNum = parseInt(item.target_day, 10) || 1;
  const monthPad = String(monthNum).padStart(2, '0');
  const dayPad = String(dayNum).padStart(2, '0');
  const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  const uid = item.uid || `IH-${categoryPrefix}-${monthPad}${dayPad}-${randomSuffix}`;

  const yearNum = parseInt(item.event_year, 10) || 622;
  const yearDisplay = item.event_year_display || `${toBn(yearNum)} খ্রিস্টাব্দ`;
  const eventDate = item.event_date || `${toBn(dayNum)} ${bnMonths[monthNum] || ''}`.trim();

  stmt.run(
    uid,
    category,
    item.event_type || 'event',
    yearNum,
    yearDisplay,
    item.hijri_date || null,
    eventDate,
    dayNum,
    monthNum,
    item.title,
    item.summary || item.description,
    item.description || item.summary,
    item.significance || null,
    item.location || null,
    item.reference || 'ইসলামী ইতিহাস আর্কাইভ',
    item.tags || '',
    parseInt(item.priority, 10) || 1,
    item.is_active !== undefined ? (item.is_active ? 1 : 0) : 1
  );

  if (!skipExport) {
    exportToJson();
  }
  return uid;
}

/**
 * Bulk insert items inside a single transaction
 */
function bulkInsertItems(items) {
  const db = getDb();
  db.exec('BEGIN TRANSACTION');
  try {
    for (const item of items) {
      insertItem(item, true);
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
  exportToJson();
}

/**
 * Get all active Islamic history items
 */
function getAllItems() {
  const db = getDb();
  return db.prepare('SELECT * FROM islamic_history_items WHERE is_active = 1 ORDER BY target_month ASC, target_day ASC, event_year ASC').all();
}

/**
 * Get item by UID
 */
function getItemByUid(uid) {
  const db = getDb();
  return db.prepare('SELECT * FROM islamic_history_items WHERE uid = ?').get(uid);
}

/**
 * Smart Selection for Today's Card with Multiple Events:
 * Returns up to `limit` events (default 4) for today's month & day.
 * Balances across Islamic categories (khilafah, scholars, ummah) and rotates by used_count ASC.
 */
function getTodayHistoryEvents(month, day, limit = 4, preferredCategory = null) {
  const db = getDb();

  let query = `
    SELECT * FROM islamic_history_items
    WHERE is_active = 1 AND target_month = ? AND target_day = ?
  `;
  const params = [month, day];

  if (preferredCategory) {
    query += ' AND category = ?';
    params.push(preferredCategory);
  }

  query += ' ORDER BY used_count ASC, last_used_at ASC, priority DESC';
  let events = db.prepare(query).all(...params);

  if ((!events || events.length === 0) && preferredCategory) {
    events = db.prepare(`
      SELECT * FROM islamic_history_items
      WHERE is_active = 1 AND target_month = ? AND target_day = ?
      ORDER BY used_count ASC, last_used_at ASC, priority DESC
    `).all(month, day);
  }

  if (events && events.length >= 2 && !preferredCategory) {
    const selected = [];
    const categories = ['khilafah', 'scholars', 'ummah'];

    // Pick at least 1 from each available Islamic category today
    for (const cat of categories) {
      if (selected.length >= limit) break;
      const found = events.find(e => e.category === cat && !selected.some(s => s.id === e.id));
      if (found) selected.push(found);
    }

    // Fill remaining slots from least-used events of today
    for (const e of events) {
      if (selected.length >= limit) break;
      if (!selected.some(s => s.id === e.id)) {
        selected.push(e);
      }
    }

    selected.sort((a, b) => (b.event_year || 0) - (a.event_year || 0));
    return selected;
  }

  const selected = events ? [...events] : [];
  selected.sort((a, b) => (b.event_year || 0) - (a.event_year || 0));
  return selected.slice(0, limit);
}

/**
 * Fetch ALL events for a specific date (for comprehensive caption)
 */
function getAllEventsForDate(month, day) {
  const db = getDb();
  const rows = db.prepare(`
    SELECT * FROM islamic_history_items
    WHERE is_active = 1 AND target_month = ? AND target_day = ?
    ORDER BY event_year DESC
  `).all(month, day);
  return rows || [];
}

/**
 * Smart Selection for Today's Card (Single fallback)
 */
function getTodayHistoryItem(month, day, preferredCategory = null) {
  const db = getDb();

  let query = 'SELECT * FROM islamic_history_items WHERE is_active = 1 AND target_month = ? AND target_day = ?';
  const params = [month, day];

  if (preferredCategory) {
    query += ' AND category = ?';
    params.push(preferredCategory);
  }

  query += ' ORDER BY used_count ASC, last_used_at ASC, priority DESC LIMIT 1';

  let item = db.prepare(query).get(...params);

  if (!item && preferredCategory) {
    item = db.prepare(`
      SELECT * FROM islamic_history_items
      WHERE is_active = 1 AND target_month = ? AND target_day = ?
      ORDER BY used_count ASC, last_used_at ASC, priority DESC LIMIT 1
    `).get(month, day);
  }

  if (!item) {
    item = db.prepare(`
      SELECT * FROM islamic_history_items
      WHERE is_active = 1
      ORDER BY used_count ASC, last_used_at ASC, priority DESC LIMIT 1
    `).get();
  }

  return item;
}

/**
 * Update usage tracking after card generation
 */
function markItemUsed(id) {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(`
    UPDATE islamic_history_items
    SET used_count = used_count + 1, last_used_at = ?, updated_at = ?
    WHERE id = ?
  `).run(now, now, id);

  exportToJson();
}

function markItemsUsed(ids) {
  if (!Array.isArray(ids)) ids = [ids];
  const db = getDb();
  const now = new Date().toISOString();
  const stmt = db.prepare(`
    UPDATE islamic_history_items
    SET used_count = used_count + 1, last_used_at = ?, updated_at = ?
    WHERE id = ?
  `);
  for (const id of ids) {
    if (id) stmt.run(now, now, id);
  }
  exportToJson();
}

/**
 * Record generation history
 */
function recordGeneration(data) {
  const db = getDb();
  db.prepare(`
    INSERT INTO generation_history
    (card_id, item_id, item_uid, category, event_year, title, theme, layout, image_path, json_path, caption)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    data.cardId,
    data.itemId,
    data.itemUid,
    data.category,
    data.eventYear,
    data.title,
    data.theme,
    data.layout,
    data.imagePath,
    data.jsonPath,
    data.caption
  );
}

/**
 * Delete item
 */
function deleteItem(id) {
  const db = getDb();
  db.prepare('DELETE FROM islamic_history_items WHERE id = ?').run(id);
  exportToJson();
}

/**
 * Export active items to database/items.json for static frontend
 */
function exportToJson() {
  const db = getDb();
  const items = db.prepare('SELECT * FROM islamic_history_items WHERE is_active = 1 ORDER BY event_year DESC, target_month DESC, target_day DESC').all();
  fs.writeFileSync(itemsJsonPath, JSON.stringify(items, null, 2), 'utf8');
}

module.exports = {
  getDb,
  initDatabase,
  insertItem,
  bulkInsertItems,
  getAllItems,
  getItemByUid,
  getTodayHistoryItem,
  getTodayHistoryEvents,
  getAllEventsForDate,
  markItemUsed,
  markItemsUsed,
  recordGeneration,
  deleteItem,
  exportToJson
};

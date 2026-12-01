/**
 * Islamic History — Master Seed Loader
 * Loads all JSON seed files from database/seeds/ into SQLite & exports items.json
 */
'use strict';

const fs = require('fs');
const path = require('path');
const dbApi = require('./db');

const rootDir = path.resolve(__dirname, '..');
const seedsDir = path.join(rootDir, 'database', 'seeds');
const seedHistoryPath = path.join(rootDir, 'database', 'seed-history.json');

dbApi.initDatabase();
const db = dbApi.getDb();

const seedFiles = fs.readdirSync(seedsDir)
  .filter(f => f.endsWith('.json'))
  .sort();

if (seedFiles.length === 0) {
  console.error('[Error] No JSON seed files found in database/seeds/');
  process.exit(1);
}

const allEvents = [];
const seenTitles = new Set();

for (const file of seedFiles) {
  const fullPath = path.join(seedsDir, file);
  const items = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  if (!Array.isArray(items)) {
    throw new Error(`${file} must contain a JSON array`);
  }
  for (const item of items) {
    if (!item.title || !item.category || !item.target_month || !item.target_day || item.event_year === undefined) {
      throw new Error(`Invalid item in ${file}: ${JSON.stringify(item)}`);
    }
    if (!['khilafah', 'scholars', 'ummah'].includes(item.category)) {
      throw new Error(`Invalid category "${item.category}" in ${file}: ${item.title}`);
    }
    const key = `${item.target_month}-${item.target_day}-${item.title.trim()}`;
    if (!seenTitles.has(key)) {
      seenTitles.add(key);
      allEvents.push(item);
    }
  }
  console.log(`[Seed] Loaded ${items.length} events from ${file}`);
}

// Clear and re-seed cleanly so SQLite matches curated seed files
console.log(`[Database] Resetting islamic_history_items and inserting ${allEvents.length} verified Islamic events...`);
db.exec('DELETE FROM islamic_history_items');
db.exec("DELETE FROM sqlite_sequence WHERE name = 'islamic_history_items'");

dbApi.bulkInsertItems(allEvents);

// Also write initial curated sample (top 40 high-priority events) to database/seed-history.json
const curatedSample = [...allEvents]
  .sort((a, b) => (b.priority || 1) - (a.priority || 1))
  .slice(0, 40);
fs.writeFileSync(seedHistoryPath, JSON.stringify(curatedSample, null, 2), 'utf8');

console.log(`[Success] Imported ${allEvents.length} Islamic history events into SQLite and synced items.json!`);

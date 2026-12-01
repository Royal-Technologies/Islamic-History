/**
 * Islamic History — Database Initialization Script
 */
'use strict';

const db = require('./db');

console.log('[Islamic History] Initializing database...');
try {
  db.initDatabase();
  console.log('[Islamic History] Database initialized successfully!');
} catch (error) {
  console.error('[Islamic History] Database initialization failed:', error);
  process.exit(1);
}

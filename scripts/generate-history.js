/**
 * Islamic History — Daily Generation & Publishing Engine
 * Generates Multi-Event 1080x1080 Card for the Day
 * Brand: Islamic History — ইসলামী ইতিহাসের এই দিনে
 * Credits: Royal Technologies (https://www.royaltechbd.com/)
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');

const rootDir = path.resolve(__dirname, '..');
const db = require('./db');

// ── 1. Register Embedded Fonts ──
const fontDir = path.join(rootDir, 'assets/fonts');
const fonts = [
  { file: 'HindSiliguri-Regular.ttf', family: 'Hind Siliguri' },
  { file: 'HindSiliguri-Bold.ttf', family: 'Hind Siliguri' },
  { file: 'Amiri-Regular.ttf', family: 'Amiri' },
  { file: 'Amiri-Bold.ttf', family: 'Amiri' }
];

fonts.forEach(f => {
  const fPath = path.join(fontDir, f.file);
  if (fs.existsSync(fPath)) {
    try {
      GlobalFonts.registerFromPath(fPath, f.family);
    } catch (e) {
      console.warn(`[Font] Could not load ${f.file}:`, e.message);
    }
  }
});

// Load Card Template Engine
const templatePath = path.join(rootDir, 'templates/history-card.js');
const HistoryCardTemplate = require(templatePath);

// ── 2. Parse CLI Arguments ──
const args = process.argv.slice(2);
function getArg(name, defaultValue = null) {
  const prefix = `--${name}=`;
  const match = args.find(a => a.startsWith(prefix));
  return match ? match.slice(prefix.length) : defaultValue;
}
const isPreview = args.includes('--preview');
const forcedCategory = getArg('category', process.env.HISTORY_CATEGORY || null) || null;
const forcedTheme = getArg('theme', process.env.HISTORY_THEME || null) || null;
const forcedLayout = getArg('layout', process.env.HISTORY_LAYOUT || null) || null;
const forcedUid = getArg('uid', null);
const forcedDate = getArg('date', null);

// Ensure database is ready
db.initDatabase();

// ── 3. Date & Islamic Calendar Intelligence (Asia/Dhaka) ──
let now = new Date();
if (forcedDate && /^\d{4}-\d{2}-\d{2}$/.test(forcedDate)) {
  now = new Date(`${forcedDate}T12:00:00+06:00`);
}

const dhakaFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Dhaka',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric'
});
const parts = dhakaFormatter.formatToParts(now);
const dateMap = {};
parts.forEach(p => dateMap[p.type] = p.value);
const currentYear = parseInt(dateMap.year, 10);
const currentMonth = parseInt(dateMap.month, 10);
const currentDay = parseInt(dateMap.day, 10);

const bnMonths = ['', 'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
const hijriMonthsBn = [
  '', 'মহররম', 'সফর', 'রবিউল আউয়াল', 'রবিউস সানি', 'জমাদিউল আউয়াল', 'জমাদিউস সানি',
  'রজব', 'শাবান', 'রমজান', 'শাওয়াল', 'জিলকদ', 'জিলহজ'
];
const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function toBn(num) {
  return String(num).replace(/[0-9]/g, d => bnDigits[parseInt(d, 10)]);
}

// Compute Hijri Date string
let hijriDateText = '';
try {
  const hijriParts = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', {
    timeZone: 'Asia/Dhaka',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  }).formatToParts(now);
  const hMap = {};
  hijriParts.forEach(p => hMap[p.type] = p.value);
  const hDay = parseInt(hMap.day, 10);
  const hMonth = parseInt(hMap.month, 10);
  const hYear = parseInt(hMap.year, 10);
  if (hDay && hMonth && hYear) {
    hijriDateText = `${toBn(hDay)} ${hijriMonthsBn[hMonth] || ''} ${toBn(hYear)} হিজরি`;
  }
} catch (e) {
  hijriDateText = '';
}

console.log(`[Islamic History] Running for date: ${currentDay}/${currentMonth}/${currentYear} (Asia/Dhaka)${hijriDateText ? ` | ${hijriDateText}` : ''}`);

// ── 4. Retrieve Islamic History Events (Multiple Events per Day) ──
let events = [];

if (forcedUid) {
  const single = db.getItemByUid(forcedUid);
  if (single) {
    events = [single];
    const companions = db.getTodayHistoryEvents(single.target_month, single.target_day, 3, forcedCategory);
    for (const comp of companions) {
      if (events.length >= 3) break;
      if (!events.some(e => e.id === comp.id)) {
        events.push(comp);
      }
    }
  }
}

if (events.length === 0) {
  events = db.getTodayHistoryEvents(currentMonth, currentDay, 4, forcedCategory);
}

if (!events || events.length === 0) {
  const fallback = db.getTodayHistoryItem(currentMonth, currentDay, forcedCategory);
  if (fallback) events = [fallback];
}

if (!events || events.length === 0) {
  console.error('[Error] No Islamic history events found in the database. Please run npm run init-db first.');
  process.exit(1);
}

// সাম্প্রতিক ঘটনা উপরে থাকবে (Descending Order by Year)
events.sort((a, b) => (b.event_year || 0) - (a.event_year || 0));

console.log(`[Islamic History] Selected ${events.length} Events for today's card:`);
events.forEach((ev, i) => {
  console.log(`  ${i + 1}. [${ev.event_year_display || ev.event_year}] ${ev.title} (${ev.category})`);
});

// ── 5. Smart Layout & Theme Selection (20 Layouts × 10 Themes) ──
let selectedLayout = forcedLayout;
if (!selectedLayout) {
  const allLayouts = HistoryCardTemplate.LAYOUT_KEYS;
  const idx = (currentDay + currentMonth * 3 + events[0].id) % allLayouts.length;
  selectedLayout = allLayouts[idx];
}

let selectedTheme = forcedTheme;
if (!selectedTheme) {
  const allThemes = HistoryCardTemplate.THEME_KEYS;
  const idx = (currentDay + currentMonth * 5 + events[0].id) % allThemes.length;
  selectedTheme = allThemes[idx];
}

console.log(`[Islamic History] Applied Layout: ${selectedLayout}`);
console.log(`[Islamic History] Applied Theme: ${selectedTheme}`);

// ── 6. Render Card Canvas (Multi-Event Layout - Top 4 Events) ──
const canvas = createCanvas(1080, 1080);
const dateText = `${toBn(currentDay)} ${bnMonths[currentMonth] || ''}`.trim();
HistoryCardTemplate.renderCard(canvas, { events, dateText, hijriDateText }, {
  layout: selectedLayout,
  theme: selectedTheme,
  dateText,
  hijriDateText
});

// ── 7. Generate Unique Card ID and Paths ──
const cardsDir = path.join(rootDir, 'cards');
if (!fs.existsSync(cardsDir)) {
  fs.mkdirSync(cardsDir, { recursive: true });
}

const yStr = String(currentYear);
const mStr = String(currentMonth).padStart(2, '0');
const dStr = String(currentDay).padStart(2, '0');
const dateIso = `${yStr}-${mStr}-${dStr}`;
const randStr = Math.random().toString(36).substring(2, 6).toUpperCase();
const cardId = `IH-${yStr}${mStr}${dStr}-${randStr}`;

const todayPngPath = path.join(cardsDir, 'today.png');
const todayJsonPath = path.join(cardsDir, 'today.json');
const todayJsPath = path.join(cardsDir, 'today-data.js');
const archivePngPath = path.join(cardsDir, `${cardId}.png`);

const buffer = canvas.toBuffer('image/png');

// ── 8. Build Formatted Social Media Caption with ALL Events of the Day ──
let allDayEvents = db.getAllEventsForDate(currentMonth, currentDay);
if (!allDayEvents || allDayEvents.length === 0) {
  allDayEvents = events;
}
allDayEvents.sort((a, b) => (b.event_year || 0) - (a.event_year || 0));

console.log(`[Islamic History] Caption includes ALL ${allDayEvents.length} events of today.`);

const categoryLabelMap = {
  khilafah: '🕌 সীরাত ও খেলাফত',
  scholars: '📚 মনীষী ও জ্ঞান-বিজ্ঞান',
  ummah: '🌍 বাংলার ইসলাম ও উম্মাহ'
};

let eventsCaptionText = '';
allDayEvents.forEach(ev => {
  const catBadge = categoryLabelMap[ev.category] || '🕌 ইসলামী ইতিহাস';
  const hijriMeta = ev.hijri_date ? ` • ${ev.hijri_date}` : '';

  eventsCaptionText += `🔹 ${ev.event_year_display || `${toBn(ev.event_year)} খ্রিস্টাব্দ`}${hijriMeta} [${catBadge}]:
⭐ ${ev.title}
“${ev.summary || ev.description}”
${ev.significance ? `✨ তাৎপর্য: ${ev.significance}\n` : ''}${ev.location ? `📍 স্থান: ${ev.location}\n` : ''}${ev.reference ? `📌 তথ্যসূত্র: ${ev.reference}\n` : ''}\n`;
});

const dateHeaderLine = hijriDateText
  ? `📅 ${dateText} (${hijriDateText}) — ইসলামী ইতিহাসের পাতায় আজকের স্মরণীয় ঘটনাবলী`
  : `📅 ${dateText} — ইসলামী ইতিহাসের পাতায় আজকের স্মরণীয় ঘটনাবলী`;

const caption = `🕌 Islamic History — ইসলামী ইতিহাসের এই দিনে
${dateHeaderLine}

${eventsCaptionText.trim()}

ওয়েবসাইট ও পূর্ণাঙ্গ আর্কাইভ: https://royal-technologies.github.io/Islamic-History/

#RoyalTechnologies #IslamicHistory #OnThisDay #Seerah #Khilafah #IslamicGoldenAge #BengalIslam #ইসলামীইতিহাস #ইতিহাসেরএইদিনে`;

const metadata = {
  date: dateIso,
  cardId: cardId,
  dateText: dateText,
  hijriDateText: hijriDateText,
  eventCount: events.length,
  events: events,
  // Primary event for backward-compatible viewers
  uid: events[0].uid,
  category: events[0].category,
  eventYear: events[0].event_year,
  eventYearDisplay: events[0].event_year_display,
  hijriDate: events[0].hijri_date || null,
  eventDate: dateText,
  title: events[0].title,
  summary: events[0].summary,
  layout: selectedLayout,
  theme: selectedTheme,
  caption: caption,
  imageUrl: 'https://royal-technologies.github.io/Islamic-History/cards/today.png',
  archiveUrl: `https://royal-technologies.github.io/Islamic-History/cards/${cardId}.png`,
  generatedAt: new Date().toISOString()
};

// ── 9. Write Output Files ──
fs.writeFileSync(todayPngPath, buffer);
fs.writeFileSync(todayJsonPath, JSON.stringify(metadata, null, 2), 'utf8');
fs.writeFileSync(todayJsPath, `window.ISLAMIC_TODAY_HISTORY = ${JSON.stringify(metadata, null, 2)};`, 'utf8');

if (!isPreview) {
  fs.writeFileSync(archivePngPath, buffer);
  db.markItemsUsed(events.map(e => e.id));
  db.recordGeneration({
    cardId: cardId,
    itemId: events[0].id,
    itemUid: events[0].uid,
    category: events[0].category,
    eventYear: events[0].event_year,
    title: `${events.length}টি ইসলামী ঘটনা (${dateText})`,
    theme: selectedTheme,
    layout: selectedLayout,
    imagePath: `cards/${cardId}.png`,
    jsonPath: 'cards/today.json',
    caption: caption
  });
}

console.log(`[Success] Multi-event Islamic History card generated successfully!`);
console.log(`  - PNG: ${todayPngPath}`);
console.log(`  - JSON: ${todayJsonPath}`);
if (!isPreview) console.log(`  - Archive: ${archivePngPath}`);

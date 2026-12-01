<div align="center">

# بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ

# 🕌 Islamic History — ইসলামী ইতিহাসের এই দিনে

**সীরাত, খেলাফত, মুসলিম মনীষী-বিজ্ঞানী এবং বাংলা ও বিশ্ব উম্মাহর গৌরবময় ইতিহাসের স্বয়ংক্রিয় ১০৮০×১০৮০ কার্ড ও ডিজিটাল আর্কাইভ প্ল্যাটফর্ম।**

[![Live Website](https://img.shields.io/badge/🌐_লাইভ_ওয়েবসাইট-GitHub_Pages-065f46?style=for-the-badge)](https://royal-technologies.github.io/Islamic-History/)
[![Royal Technologies](https://img.shields.io/badge/🏢_কারিগরি_সহায়তা-Royal_Technologies-D4AF37?style=for-the-badge)](https://www.royaltechbd.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-047857?style=for-the-badge)](LICENSE)

[![Events](https://img.shields.io/badge/Verified_Events-801%2B-10B981?style=flat-square)](database/items.json)
[![Coverage](https://img.shields.io/badge/Calendar_Coverage-366_Days_(0_Empty)-0284C7?style=flat-square)](scripts/audit-calendar.js)
[![Styles](https://img.shields.io/badge/Card_Designs-200_Styles_(20×10)-B45309?style=flat-square)](templates/history-card.js)
[![Node.js](https://img.shields.io/badge/Node.js-22%2B-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Database](https://img.shields.io/badge/Database-SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![GitHub Actions](https://img.shields.io/badge/Automation-GitHub_Actions-2088FF?style=flat-square&logo=github-actions&logoColor=white)](https://github.com/features/actions)

<br />

<a href="cards/today.png">
  <img src="cards/today.png" alt="Islamic History — আজকের ইসলামী ইতিহাস কার্ড" width="440" />
</a>

*চিত্র: প্রতিদিন স্বয়ংক্রিয়ভাবে প্রকাশিত আজকের ১০৮০×১০৮০ ইসলামী ইতিহাস কার্ড (`cards/today.png`)*

</div>

---

## 🌟 প্রজেক্ট পরিচিতি (Overview)

**Islamic History (ইসলামিক হিস্ট্রি)** একটি সম্পূর্ণ স্বয়ংক্রিয় ও শতভাগ **ইসলামী ইতিহাসে নিবেদিত** ডেইলি কার্ড জেনারেশন ও আর্কাইভ প্ল্যাটফর্ম। গ্রেগরিয়ান ক্যালেন্ডারের **৩৬৬ দিনের (২৯ ফেব্রুয়ারিসহ)** প্রতিটি দিনের জন্য প্রামাণ্য সন ও হিজরি তারিখসহ ইসলামী ইতিহাসের গুরুত্বপূর্ণ অধ্যায়সমূহ এতে সংরক্ষিত রয়েছে।

| ক্যাটাগরি | আইডি | বিষয়বস্তু ও পরিসর | সংরক্ষিত ইভেন্ট |
|:---|:---|:---|:---:|
| 🕌 **সীরাত ও খেলাফত** | `khilafah` | মহানবী (সা.)-এর সীরাত, খিলাফতে রাশেদা, উমাইয়া, আব্বাসীয়, সেলজুক, আইয়ুবি, মামলুক, উসমানীয় ও মুঘল যুগ | **৩৭৭+** |
| 📚 **মনীষী ও বিজ্ঞান** | `scholars` | সিহাহ সিত্তাহ ও চার মাজহাবের ইমাম, মুফাসসির, ইসলামী স্বর্ণযুগের মুসলিম বিজ্ঞানী ও দেওবন্দ-নদওয়া-আল আজহার ঐতিহ্য | **১৯৯+** |
| 🌍 **বাংলার ইসলাম ও উম্মাহ** | `ummah` | বাংলায় ইসলামের আগমন, মসজিদ স্থাপত্য, উপনিবেশবিরোধী মুসলিম সংগ্রাম ও বিশ্ব মুসলিম উম্মাহর ইতিহাস | **২২৫+** |

> [!NOTE]
> ৩৬৬ দিনের প্রতিটি দিনেই **কমপক্ষে ২ থেকে ৪টি** করে যাচাইকৃত ইসলামী ঐতিহাসিক ঘটনা রয়েছে (**০টি ফাঁকা দিন**)।

---

## 🎨 ইসলামী কার্ড আর্কিটেকচার (২০০টি প্রিমিয়াম স্টাইল)

প্রতিটি কার্ড **১০৮০×১০৮০ পিক্সেল** মাপে তৈরি হয় এবং **Amiri** (আরবি ক্যালিগ্রাফি) ও **Hind Siliguri** (বাংলা) ফন্টসহ খাঁটি ভেক্টর ইসলামী জ্যামিতিক নকশায় রেন্ডার করা হয়:

* ✍️ **আরবি ক্যালিগ্রাফি শীর্ষক:** প্রতি কার্ডের শীর্ষে `بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ`, রুবুল হিজব (`۞`), হিলাল অর্ধচন্দ্র (`☪`) ও হিজরি-খ্রিস্টাব্দ দ্বৈত ব্যানার।
* 🔷 **৮-কোণা গিরিহ জ্যামিতি:** ইসলামী ঐতিহ্যবাহী গিরিহ প্যাটার্ন, মেহরাব খিলান, মিনার ও গম্বুজের শৈল্পিক জলছাপ।
* 🔤 **জিরো গ্লিফ ত্রুটি:** কোনো ডিভাইস বা লিনাক্স/উইন্ডোজ সার্ভারে ফন্ট ভেঙে যাওয়ার ঝুঁকি নেই।

<details>
<summary>🖼️ <b>২০টি ইসলামিক লেআউট ও ১০টি রয়্যাল কালার থিমের পূর্ণ তালিকা দেখতে ক্লিক করুন</b></summary>

<br />

| স্থাপত্য ফ্রেম (১–১০) | সিনিক ইসলামিক ব্যাকগ্রাউন্ড (১১–২০) | ১০টি রয়্যাল কালার থিম |
|:---|:---|:---|
| `mihrab-arch` (মেহরাব আর্চ) | `scenic-mountain-twilight` (গোধূলি পাহাড়) | `royal-emerald` (পান্না সবুজ) |
| `royal-minimal` (রুবুল হিজব ফ্রেম) | `scenic-kaaba-parchment` (কাবা পাণ্ডুলিপি) | `midnight-navy` (গভীর নীলকান্ত) |
| `geometric-mandala` (গিরিহ রোজেট) | `scenic-rehal-quran` (রেহাল ও কিতাব) | `imperial-black` (কাবার গিলাফ ব্ল্যাক) |
| `illuminated-manuscript` (মদিনা পাণ্ডুলিপি) | `scenic-desert-stars` (মরুভূমি ও হিলাল) | `warm-parchment` (ভিন্টেজ পাণ্ডুলিপি) |
| `iznik-tiles` (অটোমান ইজনিক) | `scenic-golden-clouds` (সোনালী প্রভাত) | `royal-maroon` (দামেস্ক মেরুন) |
| `architectural-pillars` (স্তম্ভ ও তোরণ) | `scenic-mosque-dusk` (গোধূলি মসজিদ) | `ottoman-turquoise` (তোপকাপি ফিরোজা) |
| `celestial-crescent` (হিলাল নক্ষত্র) | `scenic-medina-sanctuary` (মদিনা রওজা আভা) | `desert-amber` (জাফরান স্বর্ণ) |
| `alhambra-palace` (আন্দালুসীয় আলহামব্রা) | `scenic-alabaster-gold` (শুভ্র মার্বেল ও সোনা) | `amethyst-violet` (প্রশান্ত বেগুনি) |
| `octagram-medallion` (আটকোণা সিল) | `scenic-crimson-horizon` (আন্দালুসীয় দিগন্ত) | `andalusian-mihrab` (কর্ডোবা স্থাপত্য) |
| `kiswah-gold-ribbon` (গিলাফ হিজাম) | `scenic-kiswah-night` (কাবার কালো রেশম) | `classic-ivory` (শুভ্র আইভরি) |

</details>

---

## 📁 প্রজেক্ট স্ট্রাকচার

```text
Islamic History/
├── index.html                   # ওয়েব আর্কাইভ ও লাইভ কার্ড প্রিভিউয়ার (Read-Only)
├── admin.html                   # লোকালহোস্ট অ্যাডমিন ড্যাশবোর্ড (Strict Localhost Only)
├── api/admin.php                # Laragon PHP লোকাল অ্যাডমিন এপিআই
├── assets/
│   ├── css/style.css            # ডার্ক/লাইট মোড রেসপনসিভ ডিজাইন
│   ├── js/app.js                # লাইভ সার্চ, ফিল্টার ও ক্যানভাস এক্সপোর্ট
│   └── fonts/                   # অফলাইন Hind Siliguri ও Amiri ফন্ট
├── database/
│   ├── seeds/                   # ০১–১২ মাসের ৩৬৬ দিনের ইসলামী ঐতিহাসিক JSON সিড
│   ├── islamic_history.sqlite   # মূল SQLite ডেটাবেজ (৮০১+ ইভেন্ট)
│   ├── items.json               # ওয়েব ফ্রন্টএন্ডের জন্য সিঙ্ককৃত JSON
│   └── schema.sql               # ডেটাবেজ টেবিল ও ইনডেক্স
├── templates/history-card.js    # ১০৮০×১০৮০ ইসলামিক কার্ড রেন্ডারিং ইঞ্জিন
├── scripts/
│   ├── admin-server.js          # লোকাল অ্যাডমিন সার্ভার (127.0.0.1:3401)
│   ├── generate-history.js      # দৈনিক কার্ড ও সোশ্যাল ক্যাপশন জেনারেটর
│   ├── import-all-seeds.js      # ১২ মাসের সব সিড ইম্পোর্টার
│   ├── audit-calendar.js        # ৩৬৬ দিনের পূর্ণাঙ্গ কভারেজ অডিটর
│   └── setup-scheduler.ps1      # Windows Task Scheduler সেটআপ স্ক্রিপ্ট
└── cards/
    ├── today.png                # আজকের পোস্ট-রেডি ১০৮০×১০৮০ কার্ড
    ├── today.json               # ক্যাপশন, হিজরি ও ইভেন্ট মেটাডাটা
    └── IH-YYYYMMDD-XXXX.png     # দৈনিক আর্কাইভ কার্ড
```

---

## 🚀 লোকাল ব্যবহার ও কমান্ডসমূহ

```bash
# ১. ডিপেন্ডেন্সি ইনস্টল
npm install

# ২. লোকাল অ্যাডমিন ড্যাশবোর্ড চালু করা (http://127.0.0.1:3401/admin.html)
npm run admin

# ৩. আজকের কার্ড জেনারেট করা
npm run generate

# ৪. নির্দিষ্ট ক্যাটাগরি / থিম / লেআউট বা তারিখে টেস্ট করা
node scripts/generate-history.js --category=khilafah --layout=mihrab-arch --theme=royal-emerald
node scripts/generate-history.js --date=2026-05-29

# ৫. ৩৬৬ দিনের ডেটাবেজ কভারেজ অডিট
npm run audit
```

---

## 🤖 সোশ্যাল অটোমেশন ও লাইভ ফিড

* 🖼️ **আজকের ইমেজ (Raw PNG):** [`cards/today.png`](https://raw.githubusercontent.com/Royal-Technologies/Islamic-History/main/cards/today.png)
* 📋 **আজকের ক্যাপশন ও ডেটা (Raw JSON):** [`cards/today.json`](https://raw.githubusercontent.com/Royal-Technologies/Islamic-History/main/cards/today.json)

| অটোমেশন স্লট | বাংলাদেশ সময় (BST) | আন্তর্জাতিক সময় (UTC) | ওয়ার্কফ্লো |
|:---|:---|:---|:---|
| **দৈনিক মূল আপডেট** | রাত **১২:০৫** | `18:05 UTC` | [`.github/workflows/daily-history.yml`](.github/workflows/daily-history.yml) |
| **ব্যাকআপ ভেরিফিকেশন** | ভোর **০৫:০০** | `23:00 UTC` | [`.github/workflows/daily-history.yml`](.github/workflows/daily-history.yml) |

---

## 🏢 নির্মাতা ও কারিগরি সহায়তা (Developer & Support)

<div align="center">

### **Royal Technologies**
*আধুনিক ওয়েব অ্যাপ্লিকেশন, অটোমেশন ইঞ্জিন ও এন্টারপ্রাইজ সফটওয়্যার সমাধান*

| বিবরণ | তথ্য |
|:---|:---|
| 🏛️ **প্রতিষ্ঠান** | **Royal Technologies** |
| 📍 **ঠিকানা** | D - 408, Housing Estate, Kushtia -7000 |
| 📧 **ইমেইল** | [info@royaltechbd.com](mailto:info@royaltechbd.com) |
| 🌐 **ওয়েবসাইট** | [https://www.royaltechbd.com](https://www.royaltechbd.com) |
| 📞 **মোবাইল / হটলাইন** | [`01552333272`](tel:+8801552333272) |

[![Website](https://img.shields.io/badge/🌐_Visit_Website-www.royaltechbd.com-065f46?style=for-the-badge)](https://www.royaltechbd.com)
[![Email](https://img.shields.io/badge/📧_Email-info@royaltechbd.com-D4AF37?style=for-the-badge)](mailto:info@royaltechbd.com)
[![Call](https://img.shields.io/badge/📞_Phone-01552333272-0F172A?style=for-the-badge)](tel:+8801552333272)

</div>

---

<div align="center">

📜 **লাইসেন্স:** [MIT License](LICENSE) &nbsp;•&nbsp; © **Royal Technologies** — *D - 408, Housing Estate, Kushtia -7000*

</div>

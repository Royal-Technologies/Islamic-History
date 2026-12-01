/**
 * Islamic History — 1080x1080 Historical Multi-Event Card Engine
 * 10 Islamic Architectural Frames + 10 Scenic Islamic Backgrounds = 20 Layouts × 10 Royal Themes = 200 Unique Styles
 * Brand: Islamic History — ইসলামী ইতিহাসের এই দিনে
 * Credits: Royal Technologies (https://www.royaltechbd.com/)
 */
'use strict';

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.HistoryCardTemplate = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {

  const W = 1080;
  const H = 1080;

  // ═════════════════════════════════════════════════════════════════
  // 1. TEN ROYAL COLOR THEMES (১০টি প্রিমিয়াম ইসলামী রয়্যাল কালার থিম)
  // ═════════════════════════════════════════════════════════════════
  const THEMES = {
    'royal-emerald': {
      key: 'royal-emerald',
      name: '১. পান্না সবুজ (Royal Emerald)',
      bgGrad: ['#011710', '#05291E', '#093E2F'],
      cardBg: '#042118',
      primaryGold: '#E5C383',
      secondaryGold: '#BF9546',
      accentGold: '#F9ECCE',
      titleColor: '#FFFFFF',
      bodyColor: '#FAF6EE',
      metaColor: '#D8BF89',
      yearColor: '#F9ECCE',
      borderColor: 'rgba(229, 195, 131, 0.48)',
      subtleLine: 'rgba(229, 195, 131, 0.22)',
      badgeBg: 'rgba(229, 195, 131, 0.14)',
      badgeBorder: 'rgba(229, 195, 131, 0.40)',
      badgeText: '#F9ECCE',
      patternAlpha: 0.055,
      isDark: true
    },
    'midnight-navy': {
      key: 'midnight-navy',
      name: '২. গভীর নীলকান্ত (Midnight Navy)',
      bgGrad: ['#030C1A', '#081A36', '#0E2850'],
      cardBg: '#071830',
      primaryGold: '#EAC875',
      secondaryGold: '#C59E3F',
      accentGold: '#FDF2D4',
      titleColor: '#FFFFFF',
      bodyColor: '#F1F5F9',
      metaColor: '#D4B365',
      yearColor: '#FDF2D4',
      borderColor: 'rgba(234, 200, 117, 0.48)',
      subtleLine: 'rgba(234, 200, 117, 0.20)',
      badgeBg: 'rgba(234, 200, 117, 0.14)',
      badgeBorder: 'rgba(234, 200, 117, 0.38)',
      badgeText: '#FDF2D4',
      patternAlpha: 0.055,
      isDark: true
    },
    'imperial-black': {
      key: 'imperial-black',
      name: '৩. কাবার গিলাফ ক্ল্যাসিক ব্ল্যাক (Imperial Black)',
      bgGrad: ['#08090B', '#121318', '#1C1D24'],
      cardBg: '#0E0F14',
      primaryGold: '#F0D18A',
      secondaryGold: '#C99E3A',
      accentGold: '#FFF0C7',
      titleColor: '#FFFFFF',
      bodyColor: '#F3F4F6',
      metaColor: '#D8B868',
      yearColor: '#FFF0C7',
      borderColor: 'rgba(240, 209, 138, 0.52)',
      subtleLine: 'rgba(240, 209, 138, 0.20)',
      badgeBg: 'rgba(240, 209, 138, 0.14)',
      badgeBorder: 'rgba(240, 209, 138, 0.38)',
      badgeText: '#FFF0C7',
      patternAlpha: 0.05,
      isDark: true
    },
    'warm-parchment': {
      key: 'warm-parchment',
      name: '৪. ভিন্টেজ মদিনা পাণ্ডুলিপি (Warm Parchment)',
      bgGrad: ['#F5E6CA', '#EBD5B3', '#DEC19B'],
      cardBg: '#FAF1DC',
      primaryGold: '#8B5A2B',
      secondaryGold: '#B8860B',
      accentGold: '#663B14',
      titleColor: '#2B1705',
      bodyColor: '#3A200B',
      metaColor: '#6B421E',
      yearColor: '#7C3F00',
      borderColor: 'rgba(139, 90, 43, 0.48)',
      subtleLine: 'rgba(139, 90, 43, 0.22)',
      badgeBg: 'rgba(139, 90, 43, 0.12)',
      badgeBorder: 'rgba(139, 90, 43, 0.38)',
      badgeText: '#4A2800',
      patternAlpha: 0.05,
      isDark: false
    },
    'royal-maroon': {
      key: 'royal-maroon',
      name: '৫. দামেস্ক ভেলভেট লাল (Royal Maroon)',
      bgGrad: ['#20030A', '#380714', '#500C1F'],
      cardBg: '#28060F',
      primaryGold: '#E6BC77',
      secondaryGold: '#BF9243',
      accentGold: '#FBE4B5',
      titleColor: '#FFFFFF',
      bodyColor: '#FFF1F2',
      metaColor: '#E6BC77',
      yearColor: '#FBE4B5',
      borderColor: 'rgba(230, 188, 119, 0.48)',
      subtleLine: 'rgba(230, 188, 119, 0.20)',
      badgeBg: 'rgba(230, 188, 119, 0.14)',
      badgeBorder: 'rgba(230, 188, 119, 0.38)',
      badgeText: '#FBE4B5',
      patternAlpha: 0.05,
      isDark: true
    },
    'ottoman-turquoise': {
      key: 'ottoman-turquoise',
      name: '৬. তোপকাপি রাজকীয় ফিরোজা (Ottoman Turquoise)',
      bgGrad: ['#011B1E', '#042D33', '#07434C'],
      cardBg: '#032328',
      primaryGold: '#DFC07B',
      secondaryGold: '#B89745',
      accentGold: '#F8ECC9',
      titleColor: '#FFFFFF',
      bodyColor: '#ECFEFF',
      metaColor: '#DFC07B',
      yearColor: '#F8ECC9',
      borderColor: 'rgba(223, 192, 123, 0.48)',
      subtleLine: 'rgba(223, 192, 123, 0.20)',
      badgeBg: 'rgba(223, 192, 123, 0.14)',
      badgeBorder: 'rgba(223, 192, 123, 0.38)',
      badgeText: '#F8ECC9',
      patternAlpha: 0.055,
      isDark: true
    },
    'desert-amber': {
      key: 'desert-amber',
      name: '৭. আরব্য মরুভূমি সূর্যাস্ত ও জাফরান স্বর্ণ (Desert Amber)',
      bgGrad: ['#1F1003', '#351C06', '#4C2809'],
      cardBg: '#281504',
      primaryGold: '#EDB568',
      secondaryGold: '#C58C36',
      accentGold: '#FDE1A9',
      titleColor: '#FFFFFF',
      bodyColor: '#FEF9EF',
      metaColor: '#EDB568',
      yearColor: '#FDE1A9',
      borderColor: 'rgba(237, 181, 104, 0.48)',
      subtleLine: 'rgba(237, 181, 104, 0.20)',
      badgeBg: 'rgba(237, 181, 104, 0.14)',
      badgeBorder: 'rgba(237, 181, 104, 0.38)',
      badgeText: '#FDE1A9',
      patternAlpha: 0.05,
      isDark: true
    },
    'amethyst-violet': {
      key: 'amethyst-violet',
      name: '৮. আত্মিক প্রশান্তিময় বেগুনি (Amethyst Violet)',
      bgGrad: ['#14071F', '#230E36', '#361752'],
      cardBg: '#1B092A',
      primaryGold: '#E4BD77',
      secondaryGold: '#BC9444',
      accentGold: '#FCE7B8',
      titleColor: '#FFFFFF',
      bodyColor: '#FAF5FF',
      metaColor: '#E4BD77',
      yearColor: '#FCE7B8',
      borderColor: 'rgba(228, 189, 119, 0.48)',
      subtleLine: 'rgba(228, 189, 119, 0.20)',
      badgeBg: 'rgba(228, 189, 119, 0.14)',
      badgeBorder: 'rgba(228, 189, 119, 0.38)',
      badgeText: '#FCE7B8',
      patternAlpha: 0.05,
      isDark: true
    },
    'andalusian-mihrab': {
      key: 'andalusian-mihrab',
      name: '৯. আন্দালুসীয় কর্ডোবা স্থাপত্য (Andalusian Mihrab)',
      bgGrad: ['#160D05', '#29180A', '#3E2410'],
      cardBg: '#211307',
      primaryGold: '#E8BF73',
      secondaryGold: '#BF953F',
      accentGold: '#FCEAB2',
      titleColor: '#FFFFFF',
      bodyColor: '#FBF5EE',
      metaColor: '#E8BF73',
      yearColor: '#FCEAB2',
      borderColor: 'rgba(232, 191, 115, 0.48)',
      subtleLine: 'rgba(232, 191, 115, 0.20)',
      badgeBg: 'rgba(232, 191, 115, 0.14)',
      badgeBorder: 'rgba(232, 191, 115, 0.38)',
      badgeText: '#FCEAB2',
      patternAlpha: 0.055,
      isDark: true
    },
    'classic-ivory': {
      key: 'classic-ivory',
      name: '১০. শুভ্র আইভরি পেপার ও পিতল সোনা (Classic Ivory)',
      bgGrad: ['#F8F7F2', '#EFECE2', '#E5DFCE'],
      cardBg: '#FFFDF7',
      primaryGold: '#92671D',
      secondaryGold: '#6D4C12',
      accentGold: '#065F46',
      titleColor: '#0F172A',
      bodyColor: '#1E293B',
      metaColor: '#047857',
      yearColor: '#78350F',
      borderColor: 'rgba(146, 103, 29, 0.42)',
      subtleLine: 'rgba(146, 103, 29, 0.18)',
      badgeBg: 'rgba(146, 103, 29, 0.10)',
      badgeBorder: 'rgba(146, 103, 29, 0.32)',
      badgeText: '#78350F',
      patternAlpha: 0.04,
      isDark: false
    }
  };

  // ═════════════════════════════════════════════════════════════════
  // 2. TWENTY DISTINCT ISLAMIC ARCHITECTURES & SCENIC BACKGROUNDS
  // ═════════════════════════════════════════════════════════════════
  const LAYOUTS = {
    'mihrab-arch': {
      key: 'mihrab-arch',
      name: '১. মেহরাব আর্চ তোরণ (Mihrab Sanctuary Arch)',
      desc: 'মসজিদের মেহরাব খিলান, মিনার ও শীর্ষে হিলাল খচিত ইসলামী স্থাপত্য ফ্রেম'
    },
    'royal-minimal': {
      key: 'royal-minimal',
      name: '২. রুবুল হিজব রাজকীয় ফ্রেম (Royal Rub-el-Hizb)',
      desc: 'কেন্দ্রীয় জলছাপ নকশা, সূক্ষ্ম স্বর্ণালী লাইন ও রুচিশীল ইসলামী মিনিমালিজম'
    },
    'geometric-mandala': {
      key: 'geometric-mandala',
      name: '৩. জ্যামিতিক গিরিহ রোজেট (Islamic Geometric Girih)',
      desc: '১৬-কোণা ইসলামী গিরিহ নক্ষত্র, জ্যামিতিক বুনন ও শীর্ষ মেডেলিয়ন'
    },
    'illuminated-manuscript': {
      key: 'illuminated-manuscript',
      name: '৪. মদিনা পাণ্ডুলিপি ও তাজ (Illuminated Mushaf)',
      desc: 'প্রাচীন মদিনা পাণ্ডুলিপির স্বর্ণালী উনওয়ান তাজ ও দ্বিস্তর কারতুশ ফ্রেম'
    },
    'iznik-tiles': {
      key: 'iznik-tiles',
      name: '৫. অটোমান ইজনিক টাইলস (Ottoman Iznik Tiles)',
      desc: 'অটোমান মসজিদের হীরা-তারকা নকশার ঐতিহ্যবাহী জ্যামিতিক বর্ডার'
    },
    'architectural-pillars': {
      key: 'architectural-pillars',
      name: '৬. মসজিদে নববীর স্তম্ভ ও খিলান (Sanctuary Twin Pillars)',
      desc: 'দুই পাশের খোদাইকৃত স্বর্ণস্তম্ভ ও মুকারনাস তোরণ'
    },
    'celestial-crescent': {
      key: 'celestial-crescent',
      name: '৭. হিলাল ও তারকাজ্যোতি (Celestial Hilal)',
      desc: 'স্বর্ণালী অর্ধচন্দ্র ও নক্ষত্রখচিত রাত্রিকালীন ইসলামী আবহ'
    },
    'alhambra-palace': {
      key: 'alhambra-palace',
      name: '৮. আন্দালুসীয় আলহামব্রা (Alhambra Arabesque)',
      desc: 'কর্ডোবা ও আলহামব্রা প্রাসাদের বহু-খাঁজ খিলান ও আরবীয় লতাপাতা'
    },
    'octagram-medallion': {
      key: 'octagram-medallion',
      name: '৯. আটকোণা রুবুল হিজব সিল (Octagram Seal)',
      desc: 'চার কোণে রুবুল হিজব তারকা ও খাঁজকাটা জ্যামিতিক তোরণ'
    },
    'kiswah-gold-ribbon': {
      key: 'kiswah-gold-ribbon',
      name: '১০. কাবার গিলাফ স্বর্ণসূত্র ফিতা (Kiswah Hizam Ribbon)',
      desc: 'কাবার গিলাফের অনুকরণে জ্যামিতিক স্বর্ণলতা ফিতা ও হিজাম ফ্রেম'
    },
    'scenic-mountain-twilight': {
      key: 'scenic-mountain-twilight',
      name: '১১. হেরা-তূর পাহাড়ে গোধূলি (Mountain Twilight)',
      desc: 'মক্কার গিরিমালার মতো গোধূলি আকাশে দূর পাহাড় ও মসজিদের মিনার ছায়া'
    },
    'scenic-kaaba-parchment': {
      key: 'scenic-kaaba-parchment',
      name: '১২. ভিন্টেজ কাবা পাণ্ডুলিপি (Kaaba Vintage Sketch)',
      desc: 'প্রাচীন পাণ্ডুলিপিতে পবিত্র কাবা শরীফ ও মিনারের শৈল্পিক জলছাপ'
    },
    'scenic-rehal-quran': {
      key: 'scenic-rehal-quran',
      name: '১৩. রেহাল ও প্রাচীন কিতাব স্টুডিও (Rehal Studio)',
      desc: 'স্বর্ণালী রেহালে উন্মুক্ত কিতাব ও সূক্ষ্ম ইসলামী বুনন'
    },
    'scenic-desert-stars': {
      key: 'scenic-desert-stars',
      name: '১৪. মদিনার রাতের মরুভূমি ও চাঁদ (Desert Night & Crescent)',
      desc: 'নীরব মরুভূমির বালিয়াড়ি, উজ্জ্বল হিলাল ও তারকাখচিত আকাশ'
    },
    'scenic-golden-clouds': {
      key: 'scenic-golden-clouds',
      name: '১৫. সোনালী ফজর ও দামেস্ক আকাশ (Golden Dawn Horizon)',
      desc: 'ইসলামী ইতিহাসের সোনালী প্রভাতের আলোকচ্ছটা ও জ্যামিতিক ফ্রেম'
    },
    'scenic-mosque-dusk': {
      key: 'scenic-mosque-dusk',
      name: '১৬. গোধূলি মসজিদ ও মিনার (Mosque Silhouette at Dusk)',
      desc: 'গোধূলি আকাশে গম্বুজ-মিনার, অর্ধচন্দ্র ও নক্ষত্ররাজির শৈল্পিক সিলুয়েট'
    },
    'scenic-medina-sanctuary': {
      key: 'scenic-medina-sanctuary',
      name: '১৭. মদিনা শ্যামলিম রওজা আবহ (Medina Green Dome Halo)',
      desc: 'মদিনা মুনাওয়ারার সবুজ নূর, রওজা জ্যামিতি ও স্বর্ণালী জ্যোতি'
    },
    'scenic-alabaster-gold': {
      key: 'scenic-alabaster-gold',
      name: '১৮. শুভ্র মার্বেল ও স্বর্ণখচিত জালি (Alabaster Marble & Gold)',
      desc: 'মসজিদে নববীর শ্বেত মার্বেল ও স্বর্ণালী গিরিহ বর্ডারের সমন্বয়'
    },
    'scenic-crimson-horizon': {
      key: 'scenic-crimson-horizon',
      name: '১৯. আন্দালুসীয় রক্তিম দিগন্ত (Andalusian Crimson Dusk)',
      desc: 'গোধূলির রক্তিম আভায় প্রাচীন ইসলামী দুর্গ ও গম্বুজ দিগন্তরেখা'
    },
    'scenic-kiswah-night': {
      key: 'scenic-kiswah-night',
      name: '২০. কাবার কালো রেশম ও হিজাম (Kiswah Midnight Silk)',
      desc: 'পবিত্র কাবার গিলাফের কালো রেশমি জমিন ও সোনালী জ্যামিতিক বুনন'
    }
  };

  const THEME_KEYS = Object.keys(THEMES);
  const LAYOUT_KEYS = Object.keys(LAYOUTS);

  function toBengaliDigits(num) {
    if (num === null || num === undefined) return '';
    const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return String(num).replace(/[0-9]/g, d => bnDigits[parseInt(d, 10)]);
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function drawIslamicStar(ctx, cx, cy, spikes, outerRadius, innerRadius, color, strokeColor) {
    ctx.save();
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(cx + Math.cos(rot) * outerRadius, cy + Math.sin(rot) * outerRadius);
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * innerRadius, cy + Math.sin(rot) * innerRadius);
      rot += step;
    }
    ctx.closePath();
    if (color) {
      ctx.fillStyle = color;
      ctx.fill();
    }
    if (strokeColor) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Authentic Rub el Hizb (۞): Two overlapping rotated squares + subtle center dot
  function drawRubElHizb(ctx, cx, cy, r, fillColor, strokeColor, lineWidth) {
    ctx.save();
    const s = r * 1.414; // diagonal / sqrt(2) so corner hits radius r
    const half = s / 2;

    if (fillColor) {
      ctx.fillStyle = fillColor;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillRect(-half, -half, s, s);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-half, -half, s, s);
      ctx.restore();
    }
    if (strokeColor) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = lineWidth || 1.3;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeRect(-half, -half, s, s);
      ctx.rotate(Math.PI / 4);
      ctx.strokeRect(-half, -half, s, s);
      ctx.restore();

      ctx.fillStyle = strokeColor;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(1.5, r * 0.16), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawCrescentMoon(ctx, cx, cy, radius, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.32); // Slight regal tilt like a traditional Islamic Hilal
    const R = radius;
    const r = radius * 0.85;
    const d = radius * 0.42;
    const xInt = (R * R - r * r + d * d) / (2 * d);
    const thetaOuter = Math.acos(xInt / R);
    const thetaInner = Math.acos((xInt - d) / r);

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, R, thetaOuter, Math.PI * 2 - thetaOuter, false);
    ctx.arc(d, 0, r, Math.PI * 2 - thetaInner, thetaInner, true);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawDiamond(ctx, cx, cy, rx, ry, fillColor, strokeColor) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy - ry);
    ctx.lineTo(cx + rx, cy);
    ctx.lineTo(cx, cy + ry);
    ctx.lineTo(cx - rx, cy);
    ctx.closePath();
    if (fillColor) {
      ctx.fillStyle = fillColor;
      ctx.fill();
    }
    if (strokeColor) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawCornerBrackets(ctx, x, y, w, h, size, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    const inset = 7;

    // Top-left Islamic stepped corner + mini diamond
    ctx.beginPath(); ctx.moveTo(x, y + size); ctx.lineTo(x, y); ctx.lineTo(x + size, y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + inset, y + size * 0.65); ctx.lineTo(x + inset, y + inset); ctx.lineTo(x + size * 0.65, y + inset); ctx.stroke();
    drawDiamond(ctx, x + inset + 6, y + inset + 6, 3.5, 3.5, color);

    // Top-right
    ctx.beginPath(); ctx.moveTo(x + w - size, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + size); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + w - size * 0.65, y + inset); ctx.lineTo(x + w - inset, y + inset); ctx.lineTo(x + w - inset, y + size * 0.65); ctx.stroke();
    drawDiamond(ctx, x + w - inset - 6, y + inset + 6, 3.5, 3.5, color);

    // Bottom-left
    ctx.beginPath(); ctx.moveTo(x, y + h - size); ctx.lineTo(x, y + h); ctx.lineTo(x + size, y + h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + inset, y + h - size * 0.65); ctx.lineTo(x + inset, y + h - inset); ctx.lineTo(x + size * 0.65, y + h - inset); ctx.stroke();
    drawDiamond(ctx, x + inset + 6, y + h - inset - 6, 3.5, 3.5, color);

    // Bottom-right
    ctx.beginPath(); ctx.moveTo(x + w - size, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - size); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + w - size * 0.65, y + h - inset); ctx.lineTo(x + w - inset, y + h - inset); ctx.lineTo(x + w - inset, y + h - size * 0.65); ctx.stroke();
    drawDiamond(ctx, x + w - inset - 6, y + h - inset - 6, 3.5, 3.5, color);

    ctx.restore();
  }

  // Subtle repeating Islamic geometric Girih / Rub-el-Hizb lattice texture
  function drawIslamicGeometricPattern(ctx, cardX, cardY, cardW, cardH, color, alpha) {
    ctx.save();
    drawRoundRect(ctx, cardX + 20, cardY + 20, cardW - 40, cardH - 40, 14);
    ctx.clip();

    ctx.globalAlpha = alpha || 0.045;
    const cell = 110;
    for (let y = cardY + 30; y < cardY + cardH; y += cell) {
      for (let x = cardX + 30; x < cardX + cardW; x += cell) {
        drawRubElHizb(ctx, x, y, 22, null, color, 1.1);
        // Connecting octagonal lattice hairlines
        ctx.strokeStyle = color;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(x + 22, y);
        ctx.lineTo(x + cell - 22, y);
        ctx.moveTo(x, y + 22);
        ctx.lineTo(x, y + cell - 22);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Draw graceful Mosque Dome + Twin Minaret silhouette with crescents
  function drawMosqueSilhouette(ctx, cx, baseY, scale, fillColor, strokeColor, accentColor) {
    ctx.save();
    ctx.translate(cx, baseY);
    ctx.scale(scale, scale);

    ctx.fillStyle = fillColor;
    if (strokeColor) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.6 / scale;
    }

    // Main Masjid Base & Wall
    ctx.beginPath();
    ctx.rect(-190, -45, 380, 45);
    ctx.fill();
    if (strokeColor) ctx.stroke();

    // Left & Right Side Half-Domes
    [-95, 95].forEach(dx => {
      ctx.beginPath();
      ctx.arc(dx, -45, 38, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      if (strokeColor) ctx.stroke();
    });

    // Central Pointed Grand Dome (Gumbad)
    ctx.beginPath();
    ctx.moveTo(-64, -45);
    ctx.bezierCurveTo(-64, -108, -18, -135, 0, -148);
    ctx.bezierCurveTo(18, -135, 64, -108, 64, -45);
    ctx.closePath();
    ctx.fill();
    if (strokeColor) ctx.stroke();

    // Grand Dome Finial & Crescent
    ctx.strokeStyle = accentColor || strokeColor || fillColor;
    ctx.lineWidth = 2.2 / scale;
    ctx.beginPath();
    ctx.moveTo(0, -148);
    ctx.lineTo(0, -172);
    ctx.stroke();
    drawCrescentMoon(ctx, 0, -176, 8, accentColor || fillColor);

    // Twin Flanking Minarets
    [-165, 165].forEach(mx => {
      ctx.fillStyle = fillColor;
      ctx.beginPath();
      ctx.moveTo(mx - 10, -45);
      ctx.lineTo(mx - 7, -195);
      ctx.lineTo(mx + 7, -195);
      ctx.lineTo(mx + 10, -45);
      ctx.closePath();
      ctx.fill();
      if (strokeColor) ctx.stroke();

      // Sherefe (Minaret Balcony)
      ctx.fillRect(mx - 12, -162, 24, 6);
      ctx.fillRect(mx - 11, -197, 22, 6);

      // Conical Ottoman Spire
      ctx.beginPath();
      ctx.moveTo(mx - 7, -197);
      ctx.lineTo(0 + mx, -225);
      ctx.lineTo(mx + 7, -197);
      ctx.closePath();
      ctx.fill();
      drawCrescentMoon(ctx, mx, -234, 5.5, accentColor || fillColor);
    });

    ctx.restore();
  }

  function wrapText(ctx, text, maxWidth) {
    if (!text) return [];
    const words = text.trim().split(/\s+/);
    const lines = [];
    let currentLine = '';

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const testLine = currentLine ? currentLine + ' ' + word : word;
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);
    return lines;
  }

  // ═════════════════════════════════════════════════════════════════
  // 3. SCENIC ISLAMIC BACKGROUNDS RENDERER (১০টি ইসলামী ক্যানভাস আর্ট)
  // ═════════════════════════════════════════════════════════════════
  function renderScenicBackground(ctx, layoutKey, cardX, cardY, cardW, cardH) {
    ctx.save();
    drawRoundRect(ctx, cardX, cardY, cardW, cardH, 20);
    ctx.clip();

    switch (layoutKey) {
      case 'scenic-mountain-twilight': {
        const sky = ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
        sky.addColorStop(0, '#4A1D42');
        sky.addColorStop(0.28, '#7A285B');
        sky.addColorStop(0.58, '#2C235A');
        sky.addColorStop(0.88, '#131338');
        sky.addColorStop(1, '#09091E');
        ctx.fillStyle = sky;
        ctx.fillRect(cardX, cardY, cardW, cardH);

        drawCrescentMoon(ctx, cardX + cardW - 110, cardY + 115, 19, 'rgba(253, 224, 132, 0.85)');

        ctx.fillStyle = 'rgba(32, 18, 60, 0.55)';
        ctx.beginPath();
        ctx.moveTo(cardX, cardY + cardH - 130);
        ctx.bezierCurveTo(cardX + 200, cardY + cardH - 250, cardX + 450, cardY + cardH - 150, cardX + 650, cardY + cardH - 230);
        ctx.bezierCurveTo(cardX + 800, cardY + cardH - 280, cardX + 900, cardY + cardH - 170, cardX + cardW, cardY + cardH - 200);
        ctx.lineTo(cardX + cardW, cardY + cardH);
        ctx.lineTo(cardX, cardY + cardH);
        ctx.fill();

        drawMosqueSilhouette(ctx, W / 2, cardY + cardH - 12, 0.72, 'rgba(10, 8, 28, 0.55)', null, 'rgba(253, 224, 132, 0.45)');

        const vig = ctx.createRadialGradient(W / 2, H / 2, 110, W / 2, H / 2, 500);
        vig.addColorStop(0, 'rgba(10, 8, 26, 0.30)');
        vig.addColorStop(1, 'rgba(10, 8, 26, 0.72)');
        ctx.fillStyle = vig;
        ctx.fillRect(cardX, cardY, cardW, cardH);
        break;
      }

      case 'scenic-kaaba-parchment': {
        const bg = ctx.createRadialGradient(W / 2, H / 2, 120, W / 2, H / 2, 540);
        bg.addColorStop(0, '#FBF6ED');
        bg.addColorStop(0.6, '#F2E7D3');
        bg.addColorStop(1, '#DFCCAE');
        ctx.fillStyle = bg;
        ctx.fillRect(cardX, cardY, cardW, cardH);

        drawIslamicGeometricPattern(ctx, cardX, cardY, cardW, cardH, '#7C4D1E', 0.045);

        // Subtle Sacred Kaaba + Kiswah Hizam watermark at lower center
        ctx.save();
        const kX = W / 2;
        const kY = cardY + cardH - 132;
        ctx.strokeStyle = 'rgba(109, 76, 39, 0.24)';
        ctx.fillStyle = 'rgba(109, 76, 39, 0.10)';
        ctx.lineWidth = 1.6;
        // Left face
        ctx.beginPath();
        ctx.moveTo(kX, kY + 42); ctx.lineTo(kX - 48, kY + 18); ctx.lineTo(kX - 48, kY - 46); ctx.lineTo(kX, kY - 22);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Right face
        ctx.beginPath();
        ctx.moveTo(kX, kY + 42); ctx.lineTo(kX + 48, kY + 18); ctx.lineTo(kX + 48, kY - 46); ctx.lineTo(kX, kY - 22);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Top diamond roof
        ctx.beginPath();
        ctx.moveTo(kX, kY - 22); ctx.lineTo(kX - 48, kY - 46); ctx.lineTo(kX, kY - 68); ctx.lineTo(kX + 48, kY - 46);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Hizam gold belt band + Bab al-Kaaba outline
        ctx.strokeStyle = 'rgba(184, 134, 11, 0.48)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(kX - 48, kY - 27); ctx.lineTo(kX, kY - 3); ctx.lineTo(kX + 48, kY - 27);
        ctx.stroke();
        ctx.lineWidth = 1.2;
        ctx.strokeRect(kX + 14, kY - 2, 12, 22);
        ctx.restore();
        break;
      }

      case 'scenic-rehal-quran': {
        const bg = ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
        bg.addColorStop(0, '#2A221D');
        bg.addColorStop(0.5, '#1D1714');
        bg.addColorStop(1, '#120E0C');
        ctx.fillStyle = bg;
        ctx.fillRect(cardX, cardY, cardW, cardH);

        drawIslamicGeometricPattern(ctx, cardX, cardY, cardW, cardH, '#E5C383', 0.05);

        // Open Mushaf on golden Rehal emblem at top watermark
        ctx.save();
        const rX = W / 2;
        const rY = cardY + cardH - 125;
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.25)';
        ctx.fillStyle = 'rgba(212, 175, 55, 0.08)';
        ctx.lineWidth = 2;
        [-1, 1].forEach(dir => {
          ctx.beginPath();
          ctx.moveTo(rX, rY + 14);
          ctx.bezierCurveTo(rX + dir * 35, rY - 12, rX + dir * 70, rY - 4, rX + dir * 82, rY - 24);
          ctx.lineTo(rX + dir * 82, rY - 56);
          ctx.bezierCurveTo(rX + dir * 70, rY - 38, rX + dir * 35, rY - 42, rX, rY - 18);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        });
        ctx.restore();
        break;
      }

      case 'scenic-desert-stars': {
        const sky = ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
        sky.addColorStop(0, '#040816');
        sky.addColorStop(0.45, '#0B1636');
        sky.addColorStop(0.78, '#19224E');
        sky.addColorStop(1, '#090916');
        ctx.fillStyle = sky;
        ctx.fillRect(cardX, cardY, cardW, cardH);

        ctx.save();
        const stars = [
          [110, 95, 2.0], [235, 130, 1.3], [365, 78, 2.4], [710, 88, 2.1], [855, 118, 1.6],
          [165, 235, 1.5], [895, 210, 1.9], [140, 480, 1.3], [880, 520, 1.6]
        ];
        stars.forEach(([sx, sy, sr]) => {
          ctx.fillStyle = 'rgba(255, 248, 220, 0.78)';
          ctx.beginPath();
          ctx.arc(cardX + sx * (cardW / 1000), cardY + sy * (cardH / 1000), sr, 0, Math.PI * 2);
          ctx.fill();
        });
        drawCrescentMoon(ctx, cardX + cardW - 105, cardY + 105, 22, '#F6D77B');
        drawIslamicStar(ctx, cardX + cardW - 76, cardY + 95, 8, 7, 3.2, '#F6D77B');
        ctx.restore();

        // Warm desert dune curve
        ctx.fillStyle = 'rgba(212, 175, 55, 0.16)';
        ctx.beginPath();
        ctx.moveTo(cardX, cardY + cardH);
        ctx.bezierCurveTo(cardX + 260, cardY + cardH - 105, cardX + 610, cardY + cardH - 35, cardX + cardW, cardY + cardH - 85);
        ctx.lineTo(cardX + cardW, cardY + cardH);
        ctx.fill();
        break;
      }

      case 'scenic-golden-clouds': {
        const sky = ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
        sky.addColorStop(0, '#5E1520');
        sky.addColorStop(0.32, '#8F3329');
        sky.addColorStop(0.62, '#A1550B');
        sky.addColorStop(0.88, '#3B1605');
        sky.addColorStop(1, '#1A0803');
        ctx.fillStyle = sky;
        ctx.fillRect(cardX, cardY, cardW, cardH);

        drawIslamicGeometricPattern(ctx, cardX, cardY, cardW, cardH, '#FDE68A', 0.045);

        const vig = ctx.createRadialGradient(W / 2, H / 2, 90, W / 2, H / 2, 500);
        vig.addColorStop(0, 'rgba(20, 8, 10, 0.32)');
        vig.addColorStop(1, 'rgba(20, 8, 10, 0.78)');
        ctx.fillStyle = vig;
        ctx.fillRect(cardX, cardY, cardW, cardH);
        break;
      }

      case 'scenic-mosque-dusk': {
        const sky = ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
        sky.addColorStop(0, '#070E24');
        sky.addColorStop(0.45, '#132245');
        sky.addColorStop(0.75, '#253C63');
        sky.addColorStop(1, '#081026');
        ctx.fillStyle = sky;
        ctx.fillRect(cardX, cardY, cardW, cardH);

        drawMosqueSilhouette(ctx, W / 2, cardY + cardH - 16, 0.85, 'rgba(5, 9, 20, 0.55)', 'rgba(245, 215, 127, 0.16)', 'rgba(245, 215, 127, 0.55)');
        drawCrescentMoon(ctx, cardX + 108, cardY + 115, 20, '#F5D77F');
        drawIslamicStar(ctx, cardX + 135, cardY + 106, 8, 6.5, 3, '#F5D77F');
        break;
      }

      case 'scenic-medina-sanctuary': {
        const bg = ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
        bg.addColorStop(0, '#011C13');
        bg.addColorStop(0.5, '#053B29');
        bg.addColorStop(1, '#01150E');
        ctx.fillStyle = bg;
        ctx.fillRect(cardX, cardY, cardW, cardH);

        drawIslamicGeometricPattern(ctx, cardX, cardY, cardW, cardH, '#E5C383', 0.06);

        // Soft Green Dome radiant halo + silhouette
        const halo = ctx.createRadialGradient(W / 2, cardY + cardH - 100, 30, W / 2, cardY + cardH - 100, 360);
        halo.addColorStop(0, 'rgba(52, 211, 153, 0.16)');
        halo.addColorStop(0.5, 'rgba(212, 175, 55, 0.07)');
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = halo;
        ctx.fillRect(cardX, cardY, cardW, cardH);

        drawMosqueSilhouette(ctx, W / 2, cardY + cardH - 14, 0.72, 'rgba(2, 22, 16, 0.50)', 'rgba(229, 195, 131, 0.18)', 'rgba(229, 195, 131, 0.50)');
        break;
      }

      case 'scenic-alabaster-gold': {
        const bg = ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
        bg.addColorStop(0, '#FFFDF9');
        bg.addColorStop(0.5, '#F9F6EE');
        bg.addColorStop(1, '#F1EBDD');
        ctx.fillStyle = bg;
        ctx.fillRect(cardX, cardY, cardW, cardH);

        drawIslamicGeometricPattern(ctx, cardX, cardY, cardW, cardH, '#B45309', 0.045);
        break;
      }

      case 'scenic-crimson-horizon': {
        const bg = ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
        bg.addColorStop(0, '#2B040A');
        bg.addColorStop(0.45, '#5E1118');
        bg.addColorStop(0.75, '#73161D');
        bg.addColorStop(1, '#1A0306');
        ctx.fillStyle = bg;
        ctx.fillRect(cardX, cardY, cardW, cardH);

        drawIslamicGeometricPattern(ctx, cardX, cardY, cardW, cardH, '#FDE68A', 0.045);
        drawMosqueSilhouette(ctx, W / 2, cardY + cardH - 14, 0.72, 'rgba(24, 3, 6, 0.45)', null, 'rgba(253, 230, 138, 0.40)');
        break;
      }

      case 'scenic-kiswah-night': {
        const bg = ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
        bg.addColorStop(0, '#060709');
        bg.addColorStop(0.5, '#0F1117');
        bg.addColorStop(1, '#07080B');
        ctx.fillStyle = bg;
        ctx.fillRect(cardX, cardY, cardW, cardH);

        // Jacquard weave chevron lines resembling Kiswah silk
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
        ctx.lineWidth = 1;
        for (let y = cardY; y < cardY + cardH; y += 28) {
          ctx.beginPath();
          for (let x = cardX; x <= cardX + cardW; x += 28) {
            ctx.lineTo(x, y + ((Math.round((x - cardX) / 28) % 2 === 0) ? 0 : 12));
          }
          ctx.stroke();
        }
        ctx.restore();

        // Golden Hizam embroidery band across upper border
        ctx.save();
        const bandY = cardY + 114;
        const bandH = 14;
        ctx.fillStyle = 'rgba(212, 175, 55, 0.14)';
        ctx.fillRect(cardX + 36, bandY, cardW - 72, bandH);
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.50)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(cardX + 36, bandY, cardW - 72, bandH);
        ctx.restore();

        drawIslamicGeometricPattern(ctx, cardX, cardY, cardW, cardH, '#F0D18A', 0.045);
        break;
      }
    }

    ctx.restore();
  }

  // ═════════════════════════════════════════════════════════════════
  // 4. ARCHITECTURAL ISLAMIC FRAMES RENDERER (১০টি জ্যামিতিক আর্কিটেকচার)
  // ═════════════════════════════════════════════════════════════════
  function renderLayoutFrame(ctx, layoutKey, theme, cardX, cardY, cardW, cardH) {
    ctx.save();

    if (layoutKey.startsWith('scenic-')) {
      const borderCol = (layoutKey === 'scenic-kaaba-parchment' || layoutKey === 'scenic-alabaster-gold')
        ? (layoutKey === 'scenic-alabaster-gold' ? 'rgba(180, 120, 24, 0.55)' : 'rgba(109, 76, 39, 0.45)')
        : 'rgba(240, 209, 138, 0.48)';
      const cornerCol = (layoutKey === 'scenic-kaaba-parchment' || layoutKey === 'scenic-alabaster-gold')
        ? '#B8860B'
        : '#F0D18A';

      ctx.strokeStyle = borderCol;
      ctx.lineWidth = 1.8;
      drawRoundRect(ctx, cardX + 16, cardY + 16, cardW - 32, cardH - 32, 16);
      ctx.stroke();
      ctx.lineWidth = 0.9;
      drawRoundRect(ctx, cardX + 24, cardY + 24, cardW - 48, cardH - 48, 12);
      ctx.stroke();
      drawCornerBrackets(ctx, cardX + 28, cardY + 28, cardW - 56, cardH - 56, 28, cornerCol);

      // Subtle central Rub el Hizb watermark inside scenic frames too
      ctx.save();
      ctx.globalAlpha = layoutKey === 'scenic-kaaba-parchment' || layoutKey === 'scenic-alabaster-gold' ? 0.04 : 0.035;
      drawRubElHizb(ctx, W / 2, H / 2 + 40, 175, null, cornerCol, 2.2);
      ctx.restore();

      ctx.restore();
      return;
    }

    // Apply subtle Islamic geometric Girih tile pattern behind ALL architectural layouts
    drawIslamicGeometricPattern(ctx, cardX, cardY, cardW, cardH, theme.primaryGold, theme.patternAlpha || 0.05);

    // Subtle large centered Rub el Hizb watermark
    ctx.save();
    ctx.globalAlpha = 0.045;
    drawRubElHizb(ctx, W / 2, H / 2 + 45, 190, null, theme.primaryGold, 2.5);
    ctx.restore();

    switch (layoutKey) {
      case 'mihrab-arch': {
        ctx.strokeStyle = theme.borderColor;
        ctx.lineWidth = 2;
        drawRoundRect(ctx, cardX + 16, cardY + 16, cardW - 32, cardH - 32, 16);
        ctx.stroke();

        // Pointed Islamic Mihrab Sanctuary Arch framing top & upper sides
        const archL = cardX + 46;
        const archR = cardX + cardW - 46;
        const archBase = cardY + cardH - 72;
        const archShoulder = cardY + 185;
        const archApex = cardY + 28;

        ctx.strokeStyle = theme.borderColor;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(archL, archBase);
        ctx.lineTo(archL, archShoulder);
        ctx.bezierCurveTo(archL - 4, cardY + 75, W / 2 - 90, archApex + 8, W / 2, archApex);
        ctx.bezierCurveTo(W / 2 + 90, archApex + 8, archR + 4, cardY + 75, archR, archShoulder);
        ctx.lineTo(archR, archBase);
        ctx.stroke();

        // Inner parallel Mihrab trim
        ctx.strokeStyle = theme.subtleLine;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(archL + 10, archBase - 6);
        ctx.lineTo(archL + 10, archShoulder + 4);
        ctx.bezierCurveTo(archL + 6, cardY + 86, W / 2 - 80, archApex + 18, W / 2, archApex + 10);
        ctx.bezierCurveTo(W / 2 + 80, archApex + 18, archR - 6, cardY + 86, archR - 10, archShoulder + 4);
        ctx.lineTo(archR - 10, archBase - 6);
        ctx.stroke();

        drawRubElHizb(ctx, W / 2, archApex + 5, 12, theme.cardBg, theme.primaryGold, 1.5);
        drawCornerBrackets(ctx, cardX + 26, cardY + 26, cardW - 52, cardH - 52, 30, theme.primaryGold);
        break;
      }

      case 'royal-minimal': {
        ctx.strokeStyle = theme.borderColor;
        ctx.lineWidth = 2;
        drawRoundRect(ctx, cardX + 18, cardY + 18, cardW - 36, cardH - 36, 12);
        ctx.stroke();

        ctx.strokeStyle = theme.subtleLine;
        ctx.lineWidth = 1;
        drawRoundRect(ctx, cardX + 26, cardY + 26, cardW - 52, cardH - 52, 8);
        ctx.stroke();

        // Gilded side Rub el Hizb clasps
        [cardX + 18, cardX + cardW - 18].forEach(sx => {
          drawRubElHizb(ctx, sx, H / 2, 10, theme.cardBg, theme.primaryGold, 1.5);
        });
        drawCornerBrackets(ctx, cardX + 30, cardY + 30, cardW - 60, cardH - 60, 26, theme.primaryGold);
        break;
      }

      case 'geometric-mandala': {
        ctx.strokeStyle = theme.borderColor;
        ctx.lineWidth = 2;
        drawRoundRect(ctx, cardX + 16, cardY + 16, cardW - 32, cardH - 32, 16);
        ctx.stroke();

        // Glowing 16-petal Shamsa / Mandala rosette watermark behind center
        ctx.save();
        ctx.globalAlpha = 0.08;
        ctx.strokeStyle = theme.primaryGold;
        ctx.lineWidth = 1.4;
        for (let angle = 0; angle < Math.PI; angle += Math.PI / 8) {
          ctx.beginPath();
          ctx.ellipse(W / 2, H / 2 + 40, 230, 62, angle, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();

        // Top mini Shamseh
        ctx.save();
        ctx.strokeStyle = theme.subtleLine;
        ctx.lineWidth = 1;
        for (let angle = 0; angle < Math.PI; angle += Math.PI / 6) {
          ctx.beginPath();
          ctx.ellipse(W / 2, cardY + 46, 42, 13, angle, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
        drawCornerBrackets(ctx, cardX + 28, cardY + 28, cardW - 56, cardH - 56, 34, theme.primaryGold);
        break;
      }

      case 'illuminated-manuscript': {
        ctx.strokeStyle = theme.primaryGold;
        ctx.lineWidth = 2.6;
        drawRoundRect(ctx, cardX + 14, cardY + 14, cardW - 28, cardH - 28, 14);
        ctx.stroke();

        ctx.strokeStyle = theme.borderColor;
        ctx.lineWidth = 1.2;
        drawRoundRect(ctx, cardX + 24, cardY + 24, cardW - 48, cardH - 48, 10);
        ctx.stroke();

        ctx.strokeStyle = theme.subtleLine;
        ctx.lineWidth = 0.9;
        drawRoundRect(ctx, cardX + 30, cardY + 30, cardW - 60, cardH - 60, 8);
        ctx.stroke();

        // Illuminated Ottoman Taj/Unwan Dome Crown at Top
        ctx.save();
        ctx.fillStyle = theme.badgeBg;
        ctx.strokeStyle = theme.primaryGold;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(W / 2 - 110, cardY + 30);
        ctx.bezierCurveTo(W / 2 - 60, cardY + 10, W / 2 - 20, cardY + 8, W / 2, cardY + 2);
        ctx.bezierCurveTo(W / 2 + 20, cardY + 8, W / 2 + 60, cardY + 10, W / 2 + 110, cardY + 30);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        drawCornerBrackets(ctx, cardX + 32, cardY + 32, cardW - 64, cardH - 64, 30, theme.primaryGold);
        break;
      }

      case 'iznik-tiles': {
        ctx.strokeStyle = theme.borderColor;
        ctx.lineWidth = 2;
        ctx.strokeRect(cardX + 18, cardY + 18, cardW - 36, cardH - 36);
        ctx.strokeStyle = theme.subtleLine;
        ctx.lineWidth = 1.2;
        ctx.strokeRect(cardX + 32, cardY + 32, cardW - 64, cardH - 64);

        // Diamond-and-star Iznik ceramic border along all four edges
        const step = 44;
        for (let x = cardX + 44; x <= cardX + cardW - 44; x += step) {
          drawDiamond(ctx, x, cardY + 25, 5, 5, theme.badgeBg, theme.primaryGold);
          drawDiamond(ctx, x, cardY + cardH - 25, 5, 5, theme.badgeBg, theme.primaryGold);
        }
        for (let y = cardY + 64; y <= cardY + cardH - 64; y += step) {
          drawDiamond(ctx, cardX + 25, y, 5, 5, theme.badgeBg, theme.primaryGold);
          drawDiamond(ctx, cardX + cardW - 25, y, 5, 5, theme.badgeBg, theme.primaryGold);
        }
        break;
      }

      case 'architectural-pillars': {
        ctx.strokeStyle = theme.borderColor;
        ctx.lineWidth = 2;
        drawRoundRect(ctx, cardX + 16, cardY + 16, cardW - 32, cardH - 32, 16);
        ctx.stroke();

        // Fluted twin Mosque columns with base & capital arches
        [cardX + 30, cardX + cardW - 44].forEach(px => {
          ctx.fillStyle = theme.badgeBg;
          ctx.strokeStyle = theme.borderColor;
          ctx.lineWidth = 1.2;
          ctx.fillRect(px, cardY + 95, 14, cardH - 190);
          ctx.strokeRect(px, cardY + 95, 14, cardH - 190);
          // Column capital & pedestal
          ctx.fillStyle = theme.primaryGold;
          ctx.fillRect(px - 4, cardY + 86, 22, 9);
          ctx.fillRect(px - 4, cardY + cardH - 95, 22, 9);
        });
        drawCornerBrackets(ctx, cardX + 24, cardY + 24, cardW - 48, cardH - 48, 28, theme.primaryGold);
        break;
      }

      case 'celestial-crescent': {
        ctx.strokeStyle = theme.borderColor;
        ctx.lineWidth = 2;
        drawRoundRect(ctx, cardX + 16, cardY + 16, cardW - 32, cardH - 32, 16);
        ctx.stroke();

        drawCrescentMoon(ctx, cardX + cardW - 86, cardY + 76, 20, theme.primaryGold);
        drawIslamicStar(ctx, cardX + cardW - 58, cardY + 68, 8, 7, 3, theme.primaryGold);
        drawCrescentMoon(ctx, cardX + 86, cardY + 76, 14, theme.subtleLine);
        drawCornerBrackets(ctx, cardX + 26, cardY + 26, cardW - 52, cardH - 52, 28, theme.primaryGold);
        break;
      }

      case 'alhambra-palace': {
        ctx.strokeStyle = theme.borderColor;
        ctx.lineWidth = 2.2;
        drawRoundRect(ctx, cardX + 16, cardY + 16, cardW - 32, cardH - 32, 16);
        ctx.stroke();

        // Scalloped Multifoil Andalusian Arch across the top
        ctx.save();
        ctx.strokeStyle = theme.borderColor;
        ctx.lineWidth = 1.5;
        const lobes = 12;
        const spanL = cardX + 76;
        const spanR = cardX + cardW - 76;
        const segW = (spanR - spanL) / lobes;
        ctx.beginPath();
        for (let i = 0; i < lobes; i++) {
          const sx = spanL + i * segW;
          const distFromCenter = Math.abs(i + 0.5 - lobes / 2) / (lobes / 2);
          const archDrop = 26 + distFromCenter * 34;
          ctx.arc(sx + segW / 2, cardY + archDrop, segW / 2, Math.PI, 0, false);
        }
        ctx.stroke();
        ctx.restore();

        drawCornerBrackets(ctx, cardX + 26, cardY + 26, cardW - 52, cardH - 52, 36, theme.primaryGold);
        break;
      }

      case 'octagram-medallion': {
        ctx.strokeStyle = theme.primaryGold;
        ctx.lineWidth = 2;
        const chamf = 42;
        ctx.beginPath();
        ctx.moveTo(cardX + chamf, cardY + 16);
        ctx.lineTo(cardX + cardW - chamf, cardY + 16);
        ctx.lineTo(cardX + cardW - 16, cardY + chamf);
        ctx.lineTo(cardX + cardW - 16, cardY + cardH - chamf);
        ctx.lineTo(cardX + cardW - chamf, cardY + cardH - 16);
        ctx.lineTo(cardX + chamf, cardY + cardH - 16);
        ctx.lineTo(cardX + 16, cardY + cardH - chamf);
        ctx.lineTo(cardX + 16, cardY + chamf);
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = theme.subtleLine;
        ctx.lineWidth = 1;
        drawRoundRect(ctx, cardX + 30, cardY + 30, cardW - 60, cardH - 60, 8);
        ctx.stroke();

        // Four Corner Rub-el-Hizb Medallions
        [
          [cardX + 42, cardY + 42],
          [cardX + cardW - 42, cardY + 42],
          [cardX + 42, cardY + cardH - 42],
          [cardX + cardW - 42, cardY + cardH - 42]
        ].forEach(([mx, my]) => {
          drawRubElHizb(ctx, mx, my, 11, theme.cardBg, theme.primaryGold, 1.4);
        });
        break;
      }

      case 'kiswah-gold-ribbon':
      default: {
        ctx.strokeStyle = theme.primaryGold;
        ctx.lineWidth = 2.4;
        drawRoundRect(ctx, cardX + 16, cardY + 16, cardW - 32, cardH - 32, 16);
        ctx.stroke();

        ctx.strokeStyle = theme.borderColor;
        ctx.lineWidth = 1.1;
        drawRoundRect(ctx, cardX + 26, cardY + 26, cardW - 52, cardH - 52, 11);
        ctx.stroke();

        // Horizontal Kiswah-inspired Hizam accent bar under header
        ctx.save();
        ctx.fillStyle = theme.badgeBg;
        ctx.fillRect(cardX + 40, cardY + 32, cardW - 80, 7);
        ctx.fillRect(cardX + 40, cardY + cardH - 39, cardW - 80, 7);
        ctx.restore();

        drawCornerBrackets(ctx, cardX + 32, cardY + 42, cardW - 64, cardH - 84, 30, theme.primaryGold);
        break;
      }
    }

    ctx.restore();
  }

  // ═════════════════════════════════════════════════════════════════
  // 5. MAIN CARD RENDERING FUNCTION (20 LAYOUTS × 10 THEMES)
  // ═════════════════════════════════════════════════════════════════
  function renderCard(canvas, data, options) {
    options = options || {};
    const layoutKey = options.layout || (data && data.layout) || 'kiswah-gold-ribbon';
    const themeKey = options.theme || (data && data.theme) || 'royal-emerald';

    let theme = THEMES[themeKey] || THEMES['royal-emerald'];

    if (layoutKey === 'scenic-kaaba-parchment') {
      theme = Object.assign({}, theme, {
        primaryGold: '#8B5A2B',
        secondaryGold: '#B8860B',
        titleColor: '#2B1705',
        bodyColor: '#3A200B',
        metaColor: '#6B421E',
        yearColor: '#7C3F00',
        subtleLine: 'rgba(139, 90, 43, 0.25)',
        badgeBg: 'rgba(109, 76, 39, 0.12)',
        badgeBorder: 'rgba(109, 76, 39, 0.38)',
        badgeText: '#4A2800',
        isDark: false
      });
    } else if (layoutKey === 'scenic-alabaster-gold') {
      theme = Object.assign({}, theme, {
        primaryGold: '#92671D',
        secondaryGold: '#047857',
        titleColor: '#0F172A',
        bodyColor: '#1E293B',
        metaColor: '#047857',
        yearColor: '#92400E',
        subtleLine: 'rgba(146, 103, 29, 0.20)',
        badgeBg: 'rgba(217, 119, 6, 0.10)',
        badgeBorder: 'rgba(217, 119, 6, 0.35)',
        badgeText: '#92400E',
        isDark: false
      });
    } else if (layoutKey.startsWith('scenic-')) {
      theme = Object.assign({}, theme, {
        primaryGold: '#F0D18A',
        secondaryGold: '#C99E3A',
        titleColor: '#FFFFFF',
        bodyColor: '#F8FAFC',
        metaColor: '#FDE68A',
        yearColor: '#FFFBEB',
        subtleLine: 'rgba(240, 209, 138, 0.24)',
        badgeBg: 'rgba(255, 255, 255, 0.14)',
        badgeBorder: 'rgba(240, 209, 138, 0.42)',
        badgeText: '#FFFBEB',
        isDark: true
      });
    }

    const ctx = canvas.getContext('2d');

    let events = [];
    if (Array.isArray(data)) {
      events = data;
    } else if (data && Array.isArray(data.events)) {
      events = data.events;
    } else if (data) {
      events = [data];
    }
    events = events.slice(0, 4).sort((a, b) => (b.event_year || 0) - (a.event_year || 0));

    let dateTitle = 'ইসলামী ইতিহাসের এই দিনে';
    if (options.dateText) dateTitle = options.dateText;
    else if (data && data.dateText) dateTitle = data.dateText;
    else if (events.length > 0 && events[0].event_date) dateTitle = events[0].event_date;

    dateTitle = dateTitle.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '').trim();

    const hijriDateText = String(options.hijriDateText || (data && data.hijriDateText) || (events[0] && events[0].hijri_date) || '').trim();

    // 1. Canvas Outer Background
    ctx.clearRect(0, 0, W, H);
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, theme.bgGrad[0]);
    bgGrad.addColorStop(0.5, theme.bgGrad[1]);
    bgGrad.addColorStop(1, theme.bgGrad[2]);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Main Card Bounds & Soft Drop Shadow
    const cardX = 44;
    const cardY = 44;
    const cardW = W - 88;
    const cardH = H - 88;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 35;
    ctx.shadowOffsetY = 15;
    ctx.fillStyle = theme.cardBg;
    drawRoundRect(ctx, cardX, cardY, cardW, cardH, 20);
    ctx.fill();
    ctx.restore();

    // 3. Render Scenic Islamic Background (if scenic layout 11-20)
    if (layoutKey.startsWith('scenic-')) {
      renderScenicBackground(ctx, layoutKey, cardX, cardY, cardW, cardH);
    }

    // 4. Render Islamic Architectural Frame & Geometric Texture (Layouts 1 to 20)
    renderLayoutFrame(ctx, layoutKey, theme, cardX, cardY, cardW, cardH);

    // ═════════════════════════════════════════════════════════════════
    // 5. TOP ISLAMIC CALLIGRAPHY CREST, BRANDING & DUAL DATE PLAQUE
    // ═════════════════════════════════════════════════════════════════
    const crestY = cardY + 58;

    // Arabic Bismillah Calligraphy + Flanking Rub el Hizb Stars & Filigree
    ctx.save();
    ctx.font = 'bold 22px "Amiri", serif';
    ctx.fillStyle = theme.primaryGold;
    ctx.shadowColor = theme.isDark ? 'rgba(229, 195, 131, 0.28)' : 'rgba(139, 90, 43, 0.15)';
    ctx.shadowBlur = 8;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const bismillah = 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ';
    ctx.fillText(bismillah, W / 2, crestY);
    ctx.shadowBlur = 0;

    // Delicate flanking lines + Rub el Hizb medallions on left/right of Bismillah
    const bWidth = Math.max(ctx.measureText(bismillah).width, 165);
    const wingInner = bWidth / 2 + 22;
    const wingOuter = bWidth / 2 + 125;

    ctx.strokeStyle = theme.subtleLine;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(W / 2 - wingOuter, crestY);
    ctx.lineTo(W / 2 - wingInner, crestY);
    ctx.moveTo(W / 2 + wingInner, crestY);
    ctx.lineTo(W / 2 + wingOuter, crestY);
    ctx.stroke();

    drawRubElHizb(ctx, W / 2 - wingInner - 4, crestY, 6, theme.cardBg, theme.primaryGold, 1.2);
    drawRubElHizb(ctx, W / 2 + wingInner + 4, crestY, 6, theme.cardBg, theme.primaryGold, 1.2);
    ctx.restore();

    // Brand Identity Row
    const brandY = crestY + 29;
    ctx.save();
    ctx.font = 'bold 16.5px "Hind Siliguri", sans-serif';
    ctx.fillStyle = theme.primaryGold;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const brandStr = 'ISLAMIC HISTORY  •  ইসলামী ইতিহাসের এই দিনে';
    ctx.fillText(brandStr, W / 2, brandY);

    const bw = ctx.measureText(brandStr).width;
    drawCrescentMoon(ctx, W / 2 - bw / 2 - 18, brandY - 1, 6.5, theme.primaryGold);
    drawIslamicStar(ctx, W / 2 + bw / 2 + 18, brandY - 1, 8, 6.5, 3, theme.primaryGold);
    ctx.restore();

    // Date Hero Plaque Banner (Gregorian + Hijri Dual Banner)
    const cleanHijri = hijriDateText.replace(/হিজরি\s*$/u, '').trim();
    const hasHijriHeader = cleanHijri.length > 0;
    const dateBannerY = brandY + (hasHijriHeader ? 46 : 42);
    const dateHeroText = `${dateTitle} — ইসলামী ইতিহাসের পাতায় আজকের দিন`;

    ctx.save();
    ctx.font = 'bold 25px "Hind Siliguri", sans-serif';
    const dateMetrics = ctx.measureText(dateHeroText);
    const hijriHeaderLabel = hasHijriHeader ? `${cleanHijri} হিজরি` : '';
    ctx.font = '600 15.5px "Hind Siliguri", sans-serif';
    const hijriMetricsW = hasHijriHeader ? ctx.measureText(hijriHeaderLabel).width : 0;

    const dateBoxW = Math.min(Math.max(dateMetrics.width, hijriMetricsW) + 74, cardW - 104);
    const dateBoxH = hasHijriHeader ? 68 : 48;

    ctx.fillStyle = theme.badgeBg;
    ctx.strokeStyle = theme.primaryGold;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.roundRect(W / 2 - dateBoxW / 2, dateBannerY - dateBoxH / 2, dateBoxW, dateBoxH, hasHijriHeader ? 20 : 24);
    ctx.fill();
    ctx.stroke();

    // Small golden diamonds inside left/right plaque edges
    drawDiamond(ctx, W / 2 - dateBoxW / 2 + 16, dateBannerY, 4.5, 4.5, theme.primaryGold);
    drawDiamond(ctx, W / 2 + dateBoxW / 2 - 16, dateBannerY, 4.5, 4.5, theme.primaryGold);

    ctx.font = 'bold 24.5px "Hind Siliguri", sans-serif';
    ctx.fillStyle = theme.titleColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(dateHeroText, W / 2, hasHijriHeader ? dateBannerY - 12 : dateBannerY + 1);

    if (hasHijriHeader) {
      ctx.font = '600 15px "Hind Siliguri", sans-serif';
      ctx.fillStyle = theme.metaColor;
      ctx.fillText(hijriHeaderLabel, W / 2, dateBannerY + 17);
    }
    ctx.restore();

    // ═════════════════════════════════════════════════════════════════
    // 6. MULTI-EVENT CONTENT RENDERER (Supports 1 to 4 Events)
    // ═════════════════════════════════════════════════════════════════
    const contentTopY = dateBannerY + (hasHijriHeader ? 46 : 36);
    const footerY = cardY + cardH - 44;
    const contentBottomY = footerY - 26;
    const totalAvailH = contentBottomY - contentTopY;
    const numEvents = Math.min(Math.max(events.length, 1), 4);
    const slotH = totalAvailH / numEvents;
    const contentMaxW = cardW - 140;

    const categoryStyles = {
      khilafah: {
        label: 'সীরাত ও খেলাফত',
        dark: { bg: 'rgba(16, 185, 129, 0.22)', border: 'rgba(52, 211, 153, 0.72)', text: '#34D399' },
        light: { bg: 'rgba(5, 150, 105, 0.14)', border: 'rgba(5, 150, 105, 0.62)', text: '#047857' }
      },
      scholars: {
        label: 'মনীষী ও বিজ্ঞান',
        dark: { bg: 'rgba(14, 165, 233, 0.22)', border: 'rgba(56, 189, 248, 0.72)', text: '#38BDF8' },
        light: { bg: 'rgba(2, 132, 199, 0.14)', border: 'rgba(2, 132, 199, 0.62)', text: '#0369A1' }
      },
      ummah: {
        label: 'বাংলার ইসলাম ও উম্মাহ',
        dark: { bg: 'rgba(245, 158, 11, 0.22)', border: 'rgba(251, 191, 36, 0.72)', text: '#FBBF24' },
        light: { bg: 'rgba(217, 119, 6, 0.14)', border: 'rgba(180, 83, 9, 0.62)', text: '#B45309' }
      }
    };

    events.forEach((ev, idx) => {
      const slotY = contentTopY + (idx * slotH);
      const isLast = (idx === numEvents - 1);

      let typeLabel = 'ঐতিহাসিক ঘটনা';
      if (ev.event_type === 'birth') typeLabel = 'জন্মবার্ষিকী';
      else if (ev.event_type === 'demise') typeLabel = 'ওফাত / শাহাদাত';
      else if (ev.event_type === 'discovery') typeLabel = 'জ্ঞান ও আবিষ্কার';
      else if (ev.event_type === 'milestone') typeLabel = 'মাইলফলক';
      else if (ev.event_type === 'treaty') typeLabel = 'সন্ধি ও সনদ';

      const yearBn = toBengaliDigits(ev.event_year);
      const yearPillText = ev.event_year_display || `${yearBn} খ্রিস্টাব্দ`;

      let yrFontSize, yrH, titleFontSize, summaryFontSize, maxTitleLines, maxSummaryLines;
      if (numEvents >= 4) {
        yrFontSize = 13;
        yrH = 24;
        titleFontSize = 20.5;
        summaryFontSize = 14.2;
        maxTitleLines = 1;
        maxSummaryLines = 2;
      } else if (numEvents === 3) {
        yrFontSize = 14;
        yrH = 26;
        titleFontSize = 23.5;
        summaryFontSize = 15.8;
        maxTitleLines = 1;
        maxSummaryLines = 2;
      } else if (numEvents === 2) {
        yrFontSize = 15;
        yrH = 28;
        titleFontSize = 27;
        summaryFontSize = 17.5;
        maxTitleLines = 2;
        maxSummaryLines = 3;
      } else {
        yrFontSize = 16;
        yrH = 30;
        titleFontSize = 31;
        summaryFontSize = 20.5;
        maxTitleLines = 2;
        maxSummaryLines = 4;
      }

      // 1. Year Pill
      const pillTopY = slotY + (numEvents >= 4 ? 7 : 11);
      ctx.save();
      ctx.font = `bold ${yrFontSize}px "Hind Siliguri", sans-serif`;

      const yrMetrics = ctx.measureText(yearPillText);
      const yrW = yrMetrics.width + 24;
      const startX = W / 2 - (contentMaxW / 2);

      ctx.fillStyle = theme.badgeBg;
      ctx.strokeStyle = theme.primaryGold;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(startX, pillTopY, yrW, yrH, yrH / 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = theme.yearColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(yearPillText, startX + yrW / 2, pillTopY + yrH / 2);

      // 2. Islamic Category Pill
      const catStyle = categoryStyles[ev.category] || categoryStyles.khilafah;
      const catText = catStyle.label;
      const catMetrics = ctx.measureText(catText);
      const catW = catMetrics.width + 24;
      const catX = startX + yrW + 10;

      const isDarkTheme = theme.isDark !== false;
      const palette = isDarkTheme ? catStyle.dark : catStyle.light;

      ctx.fillStyle = palette.bg;
      ctx.strokeStyle = palette.border;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(catX, pillTopY, catW, yrH, yrH / 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = palette.text;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(catText, catX + catW / 2, pillTopY + yrH / 2);

      // 3. Event Type + Historical Hijri Date
      const typeX = catX + catW + 12;
      const metaLabel = ev.hijri_date ? `•  ${typeLabel}  |  ${ev.hijri_date}` : `•  ${typeLabel}`;
      ctx.font = `600 ${yrFontSize}px "Hind Siliguri", sans-serif`;
      ctx.fillStyle = theme.metaColor;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      const remainingW = (startX + contentMaxW) - typeX;
      if (remainingW > 70) {
        const displayMeta = ctx.measureText(metaLabel).width <= remainingW ? metaLabel : `•  ${typeLabel}`;
        ctx.fillText(displayMeta, typeX, pillTopY + yrH / 2);
      }
      ctx.restore();

      // 2. Title
      const titleTopY = pillTopY + yrH + (numEvents >= 4 ? 9 : 13);
      ctx.save();
      ctx.font = `bold ${titleFontSize}px "Hind Siliguri", sans-serif`;
      ctx.fillStyle = theme.titleColor;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';

      const titleLines = wrapText(ctx, ev.title || 'ইসলামী ঐতিহাসিক অধ্যায়', contentMaxW);
      const titleLineH = titleFontSize * 1.34;

      for (let t = 0; t < Math.min(titleLines.length, maxTitleLines); t++) {
        let line = titleLines[t];
        if (t === maxTitleLines - 1 && titleLines.length > maxTitleLines) line += '...';
        ctx.fillText(line, startX, titleTopY + (t * titleLineH));
      }
      ctx.restore();

      // 3. Summary
      const titleRenderedH = Math.min(titleLines.length, maxTitleLines) * titleLineH;
      const summaryTopY = titleTopY + titleRenderedH + (numEvents >= 4 ? 7 : 10);

      ctx.save();
      ctx.font = `500 ${summaryFontSize}px "Hind Siliguri", sans-serif`;
      ctx.fillStyle = theme.bodyColor;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';

      const summaryText = ev.summary || ev.description || '';
      const summaryLines = wrapText(ctx, `“${summaryText}”`, contentMaxW);
      const summaryLineH = summaryFontSize * 1.44;

      for (let s = 0; s < Math.min(summaryLines.length, maxSummaryLines); s++) {
        let line = summaryLines[s];
        if (s === maxSummaryLines - 1 && summaryLines.length > maxSummaryLines) line += '...”';
        ctx.fillText(line, startX, summaryTopY + (s * summaryLineH));
      }
      ctx.restore();

      // 4. Islamic Rub el Hizb Filigree Divider Between Events
      if (!isLast) {
        const divY = slotY + slotH - (numEvents >= 4 ? 7 : 11);
        ctx.save();
        ctx.strokeStyle = theme.subtleLine;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(W / 2 - 220, divY);
        ctx.lineTo(W / 2 - 14, divY);
        ctx.moveTo(W / 2 + 14, divY);
        ctx.lineTo(W / 2 + 220, divY);
        ctx.stroke();

        drawRubElHizb(ctx, W / 2, divY, 5.5, theme.cardBg, theme.primaryGold, 1.2);
        ctx.restore();
      }
    });

    // ═════════════════════════════════════════════════════════════════
    // 7. FOOTER SECTION
    // ═════════════════════════════════════════════════════════════════
    ctx.save();
    ctx.strokeStyle = theme.subtleLine || theme.borderColor;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(cardX + 90, footerY - 18);
    ctx.lineTo(cardX + cardW - 90, footerY - 18);
    ctx.stroke();

    ctx.font = 'bold 14.5px "Hind Siliguri", sans-serif';
    ctx.fillStyle = theme.metaColor;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('ROYAL TECHNOLOGIES', cardX + 95, footerY);

    ctx.font = '600 14px "Hind Siliguri", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ইসলামী ইতিহাসের পাতায় প্রতিদিন', W / 2, footerY);

    ctx.font = 'bold 14.5px "Hind Siliguri", sans-serif';
    ctx.fillStyle = theme.primaryGold;
    ctx.textAlign = 'right';
    ctx.fillText('www.royaltechbd.com', cardX + cardW - 95, footerY);
    ctx.restore();
  }

  return {
    THEMES,
    LAYOUTS,
    THEME_KEYS,
    LAYOUT_KEYS,
    toBengaliDigits,
    renderCard,
    wrapText,
    drawIslamicStar,
    drawRubElHizb,
    drawCrescentMoon,
    drawCornerBrackets
  };
});

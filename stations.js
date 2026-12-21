const PINCHAS_BADGE_SVG = `<svg width="26" height="26" viewBox="0 0 80 80" style="vertical-align:middle; flex-shrink:0;">
  <circle cx="40" cy="40" r="38" fill="#0077b6" stroke="#ffb703" stroke-width="3"/>
  <path d="M22 44 C22 26, 58 26, 58 44 C58 52, 52 56, 40 56 C28 56, 22 52, 22 44 Z" fill="#fb8500"/>
  <path d="M25 54 Q20 66 15 64 M33 55 Q31 68 27 68 M47 55 Q49 68 53 68 M55 54 Q60 66 65 64" stroke="#fb8500" stroke-width="4.5" stroke-linecap="round" fill="none"/>
  <circle cx="33" cy="42" r="3" fill="#fff"/><circle cx="33" cy="42" r="1.5" fill="#041e36"/>
  <circle cx="47" cy="42" r="3" fill="#fff"/><circle cx="47" cy="42" r="1.5" fill="#041e36"/>
  <path d="M35 49 Q40 53 45 49" stroke="#041e36" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M24 28 L56 28 L52 17 L28 17 Z" fill="#f4d35e" stroke="#8d6e63" stroke-width="1.5"/>
  <rect x="18" y="27" width="44" height="4" rx="2" fill="#e9c46a"/>
</svg>`;

const PINCHAS_FULL_HTML = `
<div class="pinchas-guide-wrap">
  <svg class="pinchas-anim" width="135" height="135" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="octoGrad" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#ffb703"/>
        <stop offset="60%" stop-color="#fb8500"/>
        <stop offset="100%" stop-color="#e85d04"/>
      </radialGradient>
    </defs>
    <!-- Tentacles -->
    <g class="pinchas-tentacles" stroke="url(#octoGrad)" stroke-width="10" stroke-linecap="round" fill="none">
      <path d="M48 106 Q26 122 18 112 Q12 104 22 98"/>
      <path d="M60 112 Q46 136 34 134 Q24 132 30 122"/>
      <path d="M74 115 Q70 142 60 144 Q52 145 55 135"/>
      <path d="M88 115 Q92 142 102 144 Q110 145 107 135"/>
      <path d="M102 112 Q116 136 128 134 Q138 132 132 122"/>
      <path d="M114 106 Q136 122 144 112 Q150 104 140 98"/>
    </g>
    <!-- Head -->
    <path d="M42 84 C42 42, 118 42, 118 84 C118 106, 104 116, 80 116 C56 116, 42 106, 42 84 Z" fill="url(#octoGrad)"/>
    <!-- Cheeks -->
    <ellipse cx="56" cy="92" rx="7" ry="4" fill="#ffccd5" opacity="0.65"/>
    <ellipse cx="104" cy="92" rx="7" ry="4" fill="#ffccd5" opacity="0.65"/>
    <!-- Eyes -->
    <circle cx="64" cy="78" r="8.5" fill="#ffffff"/>
    <circle cx="66" cy="78" r="4.5" fill="#041e36"/>
    <circle cx="68" cy="76" r="1.8" fill="#ffffff"/>
    <circle cx="96" cy="78" r="8.5" fill="#ffffff"/>
    <circle cx="94" cy="78" r="4.5" fill="#041e36"/>
    <circle cx="96" cy="76" r="1.8" fill="#ffffff"/>
    <!-- Smile -->
    <path d="M68 95 Q80 106 92 95" stroke="#041e36" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <!-- Ranger Hat -->
    <ellipse cx="80" cy="48" rx="52" ry="9" fill="#d4a373" stroke="#7f5539" stroke-width="2"/>
    <path d="M48 47 L54 20 Q80 14 106 20 L112 47 Z" fill="#faedcd" stroke="#7f5539" stroke-width="2"/>
    <rect x="50" y="40" width="60" height="6" fill="#0077b6"/>
    <!-- Israel Aquarium Emblem on Hat -->
    <circle cx="80" cy="28" r="8.5" fill="#0077b6" stroke="#ffffff" stroke-width="1.2"/>
    <path d="M74 28 C77 24, 82 24, 85 28 C82 32, 77 32, 74 28 Z" fill="#90e0ef"/>
    <text x="80" y="45.5" text-anchor="middle" font-size="6.5" font-weight="900" fill="#ffffff" font-family="sans-serif">מדריך</text>
  </svg>
</div>`;

const STATIONS = [
  {
    id: 1,
    badge: '📍 תחנה 1: שונית האלמוגים',
    videoId: '6L0zIddx_MM',
    videoTitle: 'צפו בסרטון וגלו את סוד השושנון',
    nextBtnText: 'מעבר למשימה ולשאלה 🐠',
    missionTitle: 'משימת תחנה 1: דגי השושנון',
    type: 'photo_and_mcq',
    photoPrompt: 'צלמו את דגי השושנון!',
    photoHint: 'כוונו את המצלמה אל התצוגה הכחולה וצלמו את דגי השושנון במים.',
    question: 'מה הסיבה להתנהגות של דגי השושנון (נמו)?',
    options: [
      { text: 'מכיוון שהמים באקווריום קרים מדי עבורם', correct: false },
      { text: 'מכיוון שאין להם שושנה', correct: true },
      { text: 'מכיוון שהם מחפשים מזון בקרקעית החולית', correct: false },
      { text: 'מכיוון שהם מפחדים מדגי האלמוגים האחרים', correct: false }
    ],
    wrongMsg: 'לא בדיוק... נסו להיזכר במה שנאמר בסרטון על דגי השושנון ונסו שוב!',
    sceneClass: 'scene-clownfish',
    sceneHtml: `
      <div class="light-rays"></div>
      <div class="swim-right" style="top: 24%; animation-duration: 9s;">
        <svg width="74" height="42" viewBox="0 0 80 46">
          <path d="M18 23 C28 8, 52 8, 64 23 C52 38, 28 38, 18 23 Z" fill="#ff6b00"/>
          <path d="M18 23 L6 12 L8 34 Z" fill="#ff6b00"/>
          <path d="M33 11 Q36 23 33 35 L39 35 Q42 23 39 11 Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
          <path d="M49 13 Q52 23 49 33 L54 33 Q57 23 54 13 Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
          <circle cx="57" cy="20" r="2.5" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-left" style="top: 56%; animation-duration: 11s; animation-delay: 1.5s;">
        <svg width="62" height="36" viewBox="0 0 80 46" style="transform: scaleX(-1);">
          <path d="M18 23 C28 8, 52 8, 64 23 C52 38, 28 38, 18 23 Z" fill="#ff7b00"/>
          <path d="M18 23 L6 12 L8 34 Z" fill="#ff7b00"/>
          <path d="M33 11 Q36 23 33 35 L39 35 Q42 23 39 11 Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
          <path d="M49 13 Q52 23 49 33 L54 33 Q57 23 54 13 Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
          <circle cx="57" cy="20" r="2.5" fill="#0f172a"/>
        </svg>
      </div>
      <svg style="position:absolute; bottom:16px; right:18px;" width="58" height="44" viewBox="0 0 60 45">
        <path d="M10 45 Q5 20 14 10 Q18 25 22 45" fill="#f472b6"/>
        <path d="M20 45 Q22 14 30 6 Q34 24 34 45" fill="#ec4899"/>
        <path d="M32 45 Q40 16 48 12 Q46 28 46 45" fill="#db2777"/>
      </svg>
      <div class="seabed"></div>`
  },
  {
    id: 2,
    badge: '📍 תחנה 2: התצוגה המרכזית',
    videoId: 'HByYRMDAYbo',
    videoTitle: 'צפו בסרטון וגלו את המשימה הבאה',
    nextBtnText: 'מעבר למשימת הצילום 📸',
    missionTitle: 'משימת תחנה 2: התצוגה הגדולה',
    type: 'photo',
    photoPrompt: 'צלמו את התצוגה הגדולה ביותר באקווריום!',
    photoHint: 'עמדו מול האקווריום המרכזי הגדול וצלמו תמונה של המים והדגים.',
    sceneClass: 'scene-big-tank',
    sceneHtml: `
      <div class="light-rays"></div>
      <div class="swim-right" style="top: 16%; animation-duration: 12s;">
        <svg width="115" height="48" viewBox="0 0 130 54">
          <path d="M18 28 C38 14, 82 14, 114 27 C92 38, 45 38, 18 28 Z" fill="#64748b"/>
          <path d="M26 29 C48 36, 86 35, 110 27 C86 32, 48 32, 26 29 Z" fill="#cbd5e1"/>
          <path d="M58 17 L68 3 L78 18 Z" fill="#475569"/>
          <path d="M22 28 L4 12 L12 28 L5 42 Z" fill="#475569"/>
          <circle cx="104" cy="24" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-left" style="top: 52%; animation-duration: 10.5s; animation-delay: 1s;">
        <svg width="115" height="44" viewBox="0 0 130 48">
          <path d="M84 24 Q108 20 126 25" stroke="#7c8ea3" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          <path d="M14 24 C32 7, 66 7, 88 24 C66 41, 32 41, 14 24 Z" fill="#64748b"/>
          <path d="M24 24 C40 13, 62 13, 80 24 C62 35, 40 35, 24 24 Z" fill="#94a3b8"/>
          <circle cx="28" cy="20" r="2" fill="#0f172a"/>
          <circle cx="28" cy="28" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-right" style="top: 38%; animation-duration: 7.5s; animation-delay: 2s;">
        <svg width="85" height="36" viewBox="0 0 90 40">
          <g fill="#e2e8f0">
            <path d="M12 10 Q22 4 30 10 Q22 16 12 10 L6 6 L6 14 Z"/>
            <path d="M36 18 Q46 12 54 18 Q46 24 36 18 L30 14 L30 22 Z"/>
            <path d="M18 28 Q28 22 36 28 Q28 34 18 28 L12 24 L12 32 Z"/>
          </g>
        </svg>
      </div>
      <div class="seabed"></div>`
  },
  {
    id: 3,
    badge: '📍 תחנה 3: תצפית כרישים',
    videoId: 'AyYFR_G7tpM',
    videoTitle: 'צפו בסרטון לפני משימת התצפית',
    nextBtnText: 'התחלת תצפית כרישים (3 דקות) ⏱️',
    missionTitle: 'תחנה 3: תצפית הכרישים',
    type: 'timer_open',
    timerSec: 180,
    timerPulseText: '🦈 עקבו אחר תנועת הכרישים',
    question: 'הכרישים פעילים יותר או פחות בלילה?',
    validAnswers: ['פעילים יותר', 'יותר פעילים', 'יותר'],
    wrongMsg: 'נסו שנית!',
    sceneClass: 'scene-shark-night',
    sceneHtml: `
      <div class="light-rays"></div>
      <div class="swim-right" style="top: 28%; animation-duration: 9.5s;">
        <svg width="150" height="64" viewBox="0 0 150 64">
          <path d="M20 34 C46 14, 98 14, 134 32 C108 46, 52 46, 20 34 Z" fill="#475569"/>
          <path d="M30 35 C56 44, 102 43, 129 32 C102 38, 56 38, 30 35 Z" fill="#cbd5e1"/>
          <path d="M68 19 L80 2 L92 20 Z" fill="#334155"/>
          <path d="M24 34 L4 14 L14 34 L6 52 Z" fill="#334155"/>
          <path d="M84 37 L72 55 L96 38 Z" fill="#334155"/>
          <circle cx="123" cy="28" r="2.5" fill="#0f172a"/>
        </svg>
      </div>
      <div class="seabed"></div>`
  },
  {
    id: 4,
    badge: '📍 תחנה 4: מים מתוקים',
    videoId: 'gN1O02P8J7Y',
    videoTitle: 'צפו בסרטון וגלו את התצוגה',
    nextBtnText: 'מעבר למשימת הצילום והשאלה 📸',
    missionTitle: 'תחנה 4: תצוגת מים מתוקים',
    type: 'photo_and_open',
    photoPrompt: 'צלמו את האקווריום!',
    photoHint: 'צלמו את תצוגת המים המתוקים שלפניכם.',
    question: 'איזו תצוגה זו?',
    validAnswers: ['כנרת', 'הכנרת', 'ים הכנרת', 'כינרת', 'הכינרת', 'ים הכינרת'],
    wrongMsg: 'נסו שוב!',
    sceneClass: 'scene-kinneret',
    sceneHtml: `
      <div class="light-rays"></div>
      <div class="swim-right" style="top: 25%; animation-duration: 9s;">
        <svg width="88" height="48" viewBox="0 0 90 50">
          <path d="M18 25 C32 8, 62 8, 78 25 C62 42, 32 42, 18 25 Z" fill="#52796f"/>
          <path d="M18 25 L5 13 L8 37 Z" fill="#354f52"/>
          <path d="M35 12 L48 5 L58 13 Z" fill="#354f52"/>
          <circle cx="69" cy="21" r="2.5" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-left" style="top: 56%; animation-duration: 11s; animation-delay: 1s;">
        <svg width="110" height="44" viewBox="0 0 115 46">
          <path d="M16 23 C36 12, 76 13, 102 22 C82 32, 38 33, 16 23 Z" fill="#4a5759"/>
          <path d="M16 23 Q8 14 2 12 M16 25 Q6 26 1 30" stroke="#cbd5e1" stroke-width="2" fill="none" stroke-linecap="round"/>
          <circle cx="24" cy="20" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <div class="seabed"></div>`
  },
  {
    id: 5,
    badge: '📍 תחנה 5: מנוחת הדגים',
    videoId: '9AMba-oe_KI',
    videoTitle: 'צפו בסרטון לפני משימת הווידאו',
    nextBtnText: 'מעבר למשימת צילום הווידאו 🎥',
    missionTitle: 'תחנה 5: צילום וידאו',
    type: 'video',
    minVideoSec: 20,
    videoPrompt: 'יש לצלם סרטון של לפחות 20 שניות!',
    videoHint: 'פתחו את המצלמה במצב וידאו וצלמו סרטון באורך 20 שניות ומעלה.',
    sceneClass: 'scene-sleep',
    sceneHtml: `
      <div class="light-rays"></div>
      <div class="sleep-bob" style="top: 24%; right: 16%;">
        <span class="zzz-float" style="top: -12px; right: 10px; font-size: 0.9rem; animation-delay: 0s;">Z</span>
        <span class="zzz-float" style="top: -22px; right: 20px; font-size: 1.15rem; animation-delay: 0.9s;">z</span>
        <span class="zzz-float" style="top: -34px; right: 32px; font-size: 1.4rem; animation-delay: 1.8s;">Z</span>
        <svg width="88" height="48" viewBox="0 0 90 50">
          <path d="M18 25 C32 8, 62 8, 78 25 C62 42, 32 42, 18 25 Z" fill="#52796f"/>
          <path d="M18 25 L5 13 L8 37 Z" fill="#354f52"/>
          <path d="M64 21 Q68 24 72 21" stroke="#0f172a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="sleep-bob" style="bottom: 22px; left: 14%; animation-delay: 1.2s;">
        <span class="zzz-float" style="top: -10px; left: 14px; font-size: 0.95rem; animation-delay: 0.4s;">Z</span>
        <span class="zzz-float" style="top: -22px; left: 26px; font-size: 1.2rem; animation-delay: 1.3s;">z</span>
        <span class="zzz-float" style="top: -34px; left: 38px; font-size: 1.45rem; animation-delay: 2.2s;">Z</span>
        <svg width="115" height="44" viewBox="0 0 115 46">
          <path d="M16 23 C36 12, 76 13, 102 22 C82 32, 38 33, 16 23 Z" fill="#4a5759"/>
          <path d="M16 23 Q8 14 2 12 M16 25 Q6 26 1 30" stroke="#cbd5e1" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M21 20 Q25 23 29 20" stroke="#0f172a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="seabed"></div>`
  },
  {
    id: 6,
    badge: '📍 תחנה 6: מעמקי הכרישים',
    videoId: 'I5dj-ZEdEh0',
    videoTitle: 'צפו בסרטון לפני המעבר לתצוגה',
    nextBtnText: 'מעבר לתצוגה עם 5 כרישים 🦈',
    missionTitle: 'תחנה 6: צילום אקווריום כרישים',
    type: 'photo',
    photoPrompt: 'צלמו את אקווריום הכרישים!',
    photoHint: 'כוונו את המצלמה אל התצוגה עם 5 הכרישים וצלמו תמונה.',
    sceneClass: 'scene-shark-night',
    sceneHtml: `
      <div class="light-rays"></div>
      <!-- 3 Blacktip Reef Sharks (שחור סנפירים) -->
      <div class="swim-right" style="top: 10%; animation-duration: 10s;">
        <svg width="115" height="46" viewBox="0 0 130 52">
          <path d="M18 27 C40 12, 86 12, 118 26 C94 38, 46 38, 18 27 Z" fill="#64748b"/>
          <path d="M60 16 L70 2 L80 17 Z" fill="#475569"/>
          <path d="M66 7 L70 2 L74 8 Z" fill="#090d16"/>
          <path d="M22 27 L5 12 L13 27 L6 42 Z" fill="#475569"/>
          <path d="M10 16 L5 12 L8 18 Z" fill="#090d16"/>
          <circle cx="108" cy="23" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-left" style="top: 26%; animation-duration: 12s; animation-delay: 1.5s;">
        <svg width="105" height="42" viewBox="0 0 130 52" style="transform: scaleX(-1);">
          <path d="M18 27 C40 12, 86 12, 118 26 C94 38, 46 38, 18 27 Z" fill="#526478"/>
          <path d="M60 16 L70 2 L80 17 Z" fill="#3e4e60"/>
          <path d="M66 7 L70 2 L74 8 Z" fill="#090d16"/>
          <path d="M22 27 L5 12 L13 27 L6 42 Z" fill="#3e4e60"/>
          <circle cx="108" cy="23" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-right" style="top: 42%; animation-duration: 13.5s; animation-delay: 3s;">
        <svg width="100" height="40" viewBox="0 0 130 52">
          <path d="M18 27 C40 12, 86 12, 118 26 C94 38, 46 38, 18 27 Z" fill="#64748b"/>
          <path d="M60 16 L70 2 L80 17 Z" fill="#475569"/>
          <path d="M66 7 L70 2 L74 8 Z" fill="#090d16"/>
          <path d="M22 27 L5 12 L13 27 L6 42 Z" fill="#475569"/>
          <circle cx="108" cy="23" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <!-- 2 Zebra Sharks (זנבתן מנומר) -->
      <div class="swim-left" style="top: 58%; animation-duration: 14s; animation-delay: 0.8s;">
        <svg width="135" height="44" viewBox="0 0 150 50" style="transform: scaleX(-1);">
          <path d="M6 26 Q35 22 62 24 C84 12, 118 14, 138 25 C118 36, 84 36, 62 28 Q35 30 6 26 Z" fill="#d4a373"/>
          <circle cx="85" cy="22" r="2" fill="#3d2b1f"/><circle cx="96" cy="25" r="2.2" fill="#3d2b1f"/>
          <circle cx="108" cy="21" r="2" fill="#3d2b1f"/><circle cx="118" cy="26" r="2" fill="#3d2b1f"/>
          <circle cx="74" cy="25" r="1.8" fill="#3d2b1f"/><circle cx="52" cy="25" r="1.8" fill="#3d2b1f"/>
          <circle cx="130" cy="23" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-right" style="top: 71%; animation-duration: 15.5s; animation-delay: 2.2s;">
        <svg width="128" height="42" viewBox="0 0 150 50">
          <path d="M6 26 Q35 22 62 24 C84 12, 118 14, 138 25 C118 36, 84 36, 62 28 Q35 30 6 26 Z" fill="#c69260"/>
          <circle cx="85" cy="22" r="2" fill="#3d2b1f"/><circle cx="96" cy="25" r="2.2" fill="#3d2b1f"/>
          <circle cx="108" cy="21" r="2" fill="#3d2b1f"/><circle cx="118" cy="26" r="2" fill="#3d2b1f"/>
          <circle cx="130" cy="23" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <svg style="position:absolute; bottom:16px; left:22px;" width="64" height="44" viewBox="0 0 64 44">
        <path d="M12 44 L12 20 M12 28 L4 20 M12 25 L20 18 M34 44 L34 14 M34 26 L26 18 M34 22 L44 15" stroke="#9d4edd" stroke-width="5" stroke-linecap="round"/>
      </svg>
      <div class="seabed"></div>`
  },
  {
    id: 7,
    badge: '📍 תחנה 7: מחבואים בשונית',
    videoId: 'iazqz5Bta6A',
    videoTitle: 'צפו בסרטון לפני משימת הספירה',
    nextBtnText: 'התחלת ספירת דגים (30 שניות) ⏱️',
    missionTitle: 'תחנה 7: כמה דגים מסתתרים?',
    type: 'timer_number',
    timerSec: 30,
    timerPulseText: '🐠 חפשו וספרו את הדגים בשונית!',
    question: 'כמה דגים מצאתם?',
    wrongMsg: 'כתבו את מספר הדגים!',
    sceneClass: 'scene-clownfish',
    sceneHtml: `
      <div class="light-rays"></div>
      <div class="reef-fish-orbit" style="top: 24%; left: 18%; animation-delay: 0s;">
        <svg width="34" height="20" viewBox="0 0 40 24"><path d="M8 12 C16 3, 28 3, 36 12 C28 21, 16 21, 8 12 Z" fill="#ffd166"/><path d="M8 12 L2 6 L2 18 Z" fill="#f77f00"/><circle cx="30" cy="10" r="1.6" fill="#000"/></svg>
      </div>
      <div class="reef-fish-orbit" style="top: 26%; right: 18%; animation-delay: 0.7s;">
        <svg width="34" height="20" viewBox="0 0 40 24" style="transform:scaleX(-1);"><path d="M8 12 C16 3, 28 3, 36 12 C28 21, 16 21, 8 12 Z" fill="#06d6a0"/><path d="M8 12 L2 6 L2 18 Z" fill="#118ab2"/><circle cx="30" cy="10" r="1.6" fill="#000"/></svg>
      </div>
      <div class="reef-fish-orbit" style="top: 48%; left: 14%; animation-delay: 1.4s;">
        <svg width="32" height="19" viewBox="0 0 40 24"><path d="M8 12 C16 3, 28 3, 36 12 C28 21, 16 21, 8 12 Z" fill="#ff70a6"/><path d="M8 12 L2 6 L2 18 Z" fill="#ff9770"/><circle cx="30" cy="10" r="1.6" fill="#000"/></svg>
      </div>
      <div class="reef-fish-orbit" style="top: 50%; right: 14%; animation-delay: 2.1s;">
        <svg width="32" height="19" viewBox="0 0 40 24" style="transform:scaleX(-1);"><path d="M8 12 C16 3, 28 3, 36 12 C28 21, 16 21, 8 12 Z" fill="#4cc9f0"/><path d="M8 12 L2 6 L2 18 Z" fill="#4361ee"/><circle cx="30" cy="10" r="1.6" fill="#000"/></svg>
      </div>
      <!-- Central Coral Hiding Spot -->
      <svg style="position:absolute; bottom:14px; left:50%; transform:translateX(-50%); z-index:4;" width="120" height="86" viewBox="0 0 120 86">
        <path d="M60 84 L60 32 M60 56 L34 30 M34 30 L24 14 M34 30 L44 16 M60 50 L86 26 M86 26 L76 12 M86 26 L98 16 M60 40 L48 16 M60 40 L72 16" stroke="#ff5d8f" stroke-width="11" stroke-linecap="round"/>
        <path d="M45 84 Q42 58 50 48 Q56 62 60 84 Q66 56 74 48 Q78 64 76 84 Z" fill="#ff9ebb"/>
      </svg>
      <div class="seabed"></div>`
  },
  {
    id: 8,
    badge: '📍 תחנה 8: גן האלמוגים',
    videoId: 'u6GG8VP50qg',
    videoTitle: 'צפו בסרטון וגלו את סוד האלמוג',
    nextBtnText: 'מעבר למשימה ולשאלה 🪸',
    missionTitle: 'תחנה 8: שונית האלמוגים החשוכה',
    type: 'photo_and_mcq',
    photoPrompt: 'צלמו את אקווריום האלמוגים!',
    photoHint: 'צלמו תמונה של תצוגת האלמוגים החשוכה שלפניכם.',
    question: 'מי מהבאים הוא בעל חיים?',
    options: [
      { text: 'חסה', correct: false },
      { text: 'מספריים', correct: false },
      { text: 'אלמוג', correct: true },
      { text: 'משרוקית', correct: false }
    ],
    wrongMsg: 'לא בדיוק... חשבו על מה שראיתם בסרטון ונסו שוב!',
    sceneClass: 'scene-shark-night',
    sceneHtml: `
      <div class="light-rays"></div>
      <svg style="position:absolute; bottom:16px; left:50%; transform:translateX(-50%);" width="210" height="76" viewBox="0 0 210 76">
        <path d="M35 74 L35 34 M35 50 L20 34 M35 45 L50 30" stroke="#f72585" stroke-width="8" stroke-linecap="round"/>
        <path d="M105 74 L105 22 M105 46 L84 26 M105 42 L126 24" stroke="#4cc9f0" stroke-width="9" stroke-linecap="round"/>
        <path d="M170 74 L170 32 M170 50 L155 34 M170 46 L185 32" stroke="#ffb703" stroke-width="8" stroke-linecap="round"/>
      </svg>
      <div class="seabed"></div>`
  },
  {
    id: 9,
    badge: '📍 תחנה 9: קסם האור הסגול (UV)',
    videoId: 'MIkgEBRPDRU',
    videoTitle: 'צפו בסרטון הסיום המיוחד',
    nextBtnText: 'גילוי תצוגת ה-UV וסיום המירוץ 🔦',
    missionTitle: 'האירו עם הפנסים שקיבלתם על תצוגת האלמוגים!',
    type: 'uv_finale',
    sceneClass: 'scene-uv-dark',
    sceneHtml: `
      <div class="uv-beam-cone"></div>
      <svg style="position:absolute; bottom:14px; left:50%; transform:translateX(-50%); width:94%; max-width:340px; height:98px;" viewBox="0 0 320 98">
        <g class="uv-coral c1">
          <path d="M48 94 L48 44 M48 66 L28 46 M48 60 L68 42" stroke="#ff2a85" stroke-width="10" stroke-linecap="round"/>
        </g>
        <g class="uv-coral c2">
          <path d="M122 94 Q112 56 124 38 Q134 58 138 94 M138 94 Q146 52 158 40 Q164 62 160 94" fill="#00f5d4"/>
        </g>
        <g class="uv-coral c3">
          <path d="M206 94 L206 32 M206 58 L184 36 M206 52 L228 34 M206 42 L196 22" stroke="#fee440" stroke-width="10" stroke-linecap="round"/>
        </g>
        <g class="uv-coral c4">
          <path d="M276 94 C252 94, 248 56, 276 56 C304 56, 300 94, 276 94 Z" fill="#b5179e"/>
        </g>
      </svg>
      <div class="seabed" style="background:linear-gradient(180deg, #160929, #090312);"></div>`
  }
];
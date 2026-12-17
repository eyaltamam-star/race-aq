const STORAGE_KEY = 'israel_aquarium_race_v7';
const ADMIN_PIN = '1919';

let gameState = {
  teamName: '',
  step: 0,
  videoDone: { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false, 7: false },
  s1SelectedCorrect: null,
  s2PhotoDone: false,
  s3TimerEnd: null,
  s4PhotoDone: false,
  s5VideoVerified: false,
  s6PhotoDone: false,
  s7TimerEnd: null
};

let isAdminMode = false;
let ytPlayers = {};
let maxWatched = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
let watchIntervals = {};
let activeTimerInterval = null;
let logoTapCount = 0;
let logoTapTimer = null;

const STATIONS = {
  1: {
    badge: '📍 תחנה 1: שונית האלמוגים',
    title: 'צפו בסרטון וגלו את סוד השושנון',
    desc: 'הפעילו את הסרטון וצפו בו עד סופו.',
    videoId: '6L0zIddx_MM',
    unlockLabel: '🔒 השאלה נפתחת בסוף הסרטון',
    nextBtnLabel: 'מעבר לשאלה 🐠',
    sceneClass: 'scene-clownfish',
    sceneSvg: `
      <div class="light-rays"></div>
      <div class="swim-right" style="top:24%; animation-duration:9s;">
        <svg width="74" height="42" viewBox="0 0 80 46">
          <path d="M18 23 C28 8, 52 8, 64 23 C52 38, 28 38, 18 23 Z" fill="#ff6b00"/>
          <path d="M18 23 L6 12 L8 34 Z" fill="#ff6b00"/>
          <path d="M33 11 Q36 23 33 35 L39 35 Q42 23 39 11 Z" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
          <path d="M49 13 Q52 23 49 33 L54 33 Q57 23 54 13 Z" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
          <circle cx="57" cy="20" r="2.5" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-left" style="top:54%; animation-duration:11s; animation-delay:1.5s;">
        <svg width="62" height="36" viewBox="0 0 80 46" style="transform:scaleX(-1);">
          <path d="M18 23 C28 8, 52 8, 64 23 C52 38, 28 38, 18 23 Z" fill="#ff7b00"/>
          <path d="M18 23 L6 12 L8 34 Z" fill="#ff7b00"/>
          <path d="M33 11 Q36 23 33 35 L39 35 Q42 23 39 11 Z" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
          <path d="M49 13 Q52 23 49 33 L54 33 Q57 23 54 13 Z" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
          <circle cx="57" cy="20" r="2.5" fill="#0f172a"/>
        </svg>
      </div>
      <svg style="position:absolute; bottom:16px; right:18px;" width="58" height="44" viewBox="0 0 60 45">
        <path d="M10 45 Q5 20 14 10 Q18 25 22 45" fill="#f472b6"/>
        <path d="M20 45 Q22 14 30 6 Q34 24 34 45" fill="#ec4899"/>
        <path d="M32 45 Q40 16 48 12 Q46 28 46 45" fill="#db2777"/>
      </svg>
      <div class="seabed"></div>
    `,
    missionHtml: `
      <h3 style="font-size:1.1rem; color:var(--ocean-mid); margin-bottom:12px;">מה הסיבה להתנהגות של דגי השושנון (נמו)?</h3>
      <div class="options-list" id="s1Options">
        <button class="option-btn" onclick="selectS1Option(this, false)">מכיוון שהמים באקווריום קרים מדי עבורם</button>
        <button class="option-btn" onclick="selectS1Option(this, true)">מכיוון שאין להם שושנה</button>
        <button class="option-btn" onclick="selectS1Option(this, false)">מכיוון שהם מחפשים מזון בקרקעית החולית</button>
        <button class="option-btn" onclick="selectS1Option(this, false)">מכיוון שהם מפחדים מדגי האלמוגים האחרים</button>
      </div>
      <button class="btn btn-primary" onclick="submitStation1()">בדיקת תשובה והמשך לתחנה 2 ✅</button>
    `
  },
  2: {
    badge: '📍 תחנה 2: התצוגה המרכזית',
    title: 'צפו בסרטון וגלו את המשימה הבאה',
    desc: 'הפעילו את הסרטון וצפו בו עד סופו.',
    videoId: 'HByYRMDAYbo',
    unlockLabel: '🔒 המשימה נפתחת בסוף הסרטון',
    nextBtnLabel: 'מעבר למשימת הצילום 📸',
    sceneClass: 'scene-big-tank',
    sceneSvg: `
      <div class="light-rays"></div>
      <div class="swim-right" style="top:16%; animation-duration:12s;">
        <svg width="115" height="48" viewBox="0 0 130 54">
          <path d="M18 28 C38 14, 82 14, 114 27 C92 38, 45 38, 18 28 Z" fill="#64748b"/>
          <path d="M26 29 C48 36, 86 35, 110 27 C86 32, 48 32, 26 29 Z" fill="#cbd5e1"/>
          <path d="M58 17 L68 3 L78 18 Z" fill="#475569"/>
          <path d="M22 28 L4 12 L12 28 L5 42 Z" fill="#475569"/>
          <circle cx="104" cy="24" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-left" style="top:52%; animation-duration:10.5s; animation-delay:1s;">
        <svg width="115" height="44" viewBox="0 0 130 48">
          <path d="M84 24 Q108 20 126 25" stroke="#7c8ea3" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          <path d="M14 24 C32 7, 66 7, 88 24 C66 41, 32 41, 14 24 Z" fill="#64748b"/>
          <path d="M24 24 C40 13, 62 13, 80 24 C62 35, 40 35, 24 24 Z" fill="#94a3b8"/>
          <circle cx="28" cy="20" r="2" fill="#0f172a"/>
          <circle cx="28" cy="28" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-right" style="top:38%; animation-duration:7.5s; animation-delay:2s;">
        <svg width="85" height="36" viewBox="0 0 90 40">
          <g fill="#e2e8f0">
            <path d="M12 10 Q22 4 30 10 Q22 16 12 10 L6 6 L6 14 Z"/>
            <path d="M36 18 Q46 12 54 18 Q46 24 36 18 L30 14 L30 22 Z"/>
            <path d="M18 28 Q28 22 36 28 Q28 34 18 28 L12 24 L12 32 Z"/>
          </g>
        </svg>
      </div>
      <div class="seabed"></div>
    `,
    missionHtml: `
      <div class="camera-box">
        <h3 style="font-size:1.15rem; color:var(--ocean-deep); margin-bottom:6px;">צלמו את התצוגה הגדולה ביותר באקווריום!</h3>
        <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:14px;">עמדו מול האקווריום המרכזי הגדול וצלמו תמונה.</p>
        <input type="file" id="s2CamInput" accept="image/*" capture="environment" class="hidden" onchange="handleAquariumPhoto(event, 2)" />
        <button class="btn btn-primary" onclick="document.getElementById('s2CamInput').click()">📷 פתיחת מצלמה וצילום התצוגה</button>
        <div class="photo-preview-wrap" id="s2PhotoWrap">
          <img id="s2PhotoImg" alt="תצוגת האקווריום" />
          <div class="photo-verified-tag">✅ התצוגה אומתה בהצלחה!</div>
        </div>
      </div>
      <button class="btn btn-gold hidden" id="s2CompleteBtn" onclick="advanceStep(3)">שליחת התמונה והמשך לתחנה 3 🦈</button>
    `
  },
  3: {
    badge: '📍 תחנה 3: תצפית כרישים',
    title: 'צפו בסרטון לפני משימת התצפית',
    desc: 'הפעילו את הסרטון וצפו בו עד סופו.',
    videoId: 'AyYFR_G7tpM',
    unlockLabel: '🔒 המשימה נפתחת בסוף הסרטון',
    nextBtnLabel: 'התחלת תצפית כרישים (3 דקות) ⏱️',
    sceneClass: 'scene-shark-night',
    sceneSvg: `
      <div class="light-rays"></div>
      <div class="swim-right" style="top:28%; animation-duration:9.5s;">
        <svg width="150" height="64" viewBox="0 0 150 64">
          <path d="M20 34 C46 14, 98 14, 134 32 C108 46, 52 46, 20 34 Z" fill="#475569"/>
          <path d="M30 35 C56 44, 102 43, 129 32 C102 38, 56 38, 30 35 Z" fill="#cbd5e1"/>
          <path d="M68 19 L80 2 L92 20 Z" fill="#334155"/>
          <path d="M24 34 L4 14 L14 34 L6 52 Z" fill="#334155"/>
          <path d="M84 37 L72 55 L96 38 Z" fill="#334155"/>
          <circle cx="123" cy="28" r="2.5" fill="#0f172a"/>
        </svg>
      </div>
      <div class="seabed"></div>
    `,
    missionHtml: `
      <div class="stopwatch-card">
        <div class="pulse-instruction">🦈 עקבו אחר תנועת הכרישים</div>
        <div class="timer-digits" id="s3TimerDisplay">03:00</div>
        <div class="timer-sub" id="s3TimerSub">השאלה תיפתח למענה מיד עם סיום הספירה לאחור</div>
      </div>
      <div id="s3QuestionWrap" class="locked-question-box">
        <div class="input-group">
          <label for="s3AnswerInput" style="font-size:1.05rem;">הכרישים פעילים יותר או פחות בלילה?</label>
          <input type="text" id="s3AnswerInput" placeholder="המתינו לסיום הסטופר..." disabled />
        </div>
        <button class="btn btn-primary" id="s3SubmitBtn" onclick="submitStation3()" disabled>🔒 המענה ייפתח בסיום הסטופר</button>
      </div>
    `
  },
  4: {
    badge: '📍 תחנה 4: מים מתוקים',
    title: 'צפו בסרטון וגלו את התצוגה',
    desc: 'הפעילו את הסרטון וצפו בו עד סופו.',
    videoId: 'gN1O02P8J7Y',
    unlockLabel: '🔒 המשימה נפתחת בסוף הסרטון',
    nextBtnLabel: 'מעבר למשימת הצילום והשאלה 📸',
    sceneClass: 'scene-kinneret',
    sceneSvg: `
      <div class="light-rays"></div>
      <div class="swim-right" style="top:25%; animation-duration:9s;">
        <svg width="88" height="48" viewBox="0 0 90 50">
          <path d="M18 25 C32 8, 62 8, 78 25 C62 42, 32 42, 18 25 Z" fill="#52796f"/>
          <path d="M18 25 L5 13 L8 37 Z" fill="#354f52"/>
          <path d="M35 12 L48 5 L58 13 Z" fill="#354f52"/>
          <circle cx="69" cy="21" r="2.5" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-left" style="top:56%; animation-duration:11s; animation-delay:1s;">
        <svg width="110" height="44" viewBox="0 0 115 46">
          <path d="M16 23 C36 12, 76 13, 102 22 C82 32, 38 33, 16 23 Z" fill="#4a5759"/>
          <path d="M16 23 Q8 14 2 12 M16 25 Q6 26 1 30" stroke="#cbd5e1" stroke-width="2" fill="none" stroke-linecap="round"/>
          <circle cx="24" cy="20" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <div class="seabed"></div>
    `,
    missionHtml: `
      <div class="camera-box">
        <h3 style="font-size:1.12rem; color:var(--ocean-deep); margin-bottom:6px;">צלמו את האקווריום!</h3>
        <input type="file" id="s4CamInput" accept="image/*" capture="environment" class="hidden" onchange="handleAquariumPhoto(event, 4)" />
        <button class="btn btn-primary" onclick="document.getElementById('s4CamInput').click()">📷 פתיחת מצלמה וצילום האקווריום</button>
        <div class="photo-preview-wrap" id="s4PhotoWrap">
          <img id="s4PhotoImg" alt="תצוגת מים מתוקים" />
          <div class="photo-verified-tag">✅ התמונה צולמה בהצלחה!</div>
        </div>
      </div>
      <div class="input-group">
        <label for="s4AnswerInput" style="font-size:1.05rem;">איזו תצוגה זו?</label>
        <input type="text" id="s4AnswerInput" placeholder="הקלידו את שם התצוגה..." />
      </div>
      <button class="btn btn-gold" onclick="submitStation4()">בדיקת תשובה והמשך לתחנה 5 ✅</button>
    `
  },
  5: {
    badge: '📍 תחנה 5: מנוחת הדגים',
    title: 'צפו בסרטון לפני משימת הווידאו',
    desc: 'הפעילו את הסרטון וצפו בו עד סופו.',
    videoId: '9AMba-oe_KI',
    unlockLabel: '🔒 המשימה נפתחת בסוף הסרטון',
    nextBtnLabel: 'מעבר למשימת צילום הווידאו 🎥',
    sceneClass: 'scene-sleep',
    sceneSvg: `
      <div class="light-rays"></div>
      <div class="sleep-bob" style="top:24%; right:16%;">
        <span class="zzz-float" style="top:-12px; right:10px; font-size:0.9rem; animation-delay:0s;">Z</span>
        <span class="zzz-float" style="top:-22px; right:20px; font-size:1.15rem; animation-delay:0.9s;">z</span>
        <span class="zzz-float" style="top:-34px; right:32px; font-size:1.4rem; animation-delay:1.8s;">Z</span>
        <svg width="88" height="48" viewBox="0 0 90 50">
          <path d="M18 25 C32 8, 62 8, 78 25 C62 42, 32 42, 18 25 Z" fill="#52796f"/>
          <path d="M18 25 L5 13 L8 37 Z" fill="#354f52"/>
          <path d="M64 21 Q68 24 72 21" stroke="#0f172a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="sleep-bob" style="bottom:22px; left:14%; animation-delay:1.2s;">
        <span class="zzz-float" style="top:-10px; left:14px; font-size:0.95rem; animation-delay:0.4s;">Z</span>
        <span class="zzz-float" style="top:-22px; left:26px; font-size:1.2rem; animation-delay:1.3s;">z</span>
        <span class="zzz-float" style="top:-34px; left:38px; font-size:1.45rem; animation-delay:2.2s;">Z</span>
        <svg width="115" height="44" viewBox="0 0 115 46">
          <path d="M16 23 C36 12, 76 13, 102 22 C82 32, 38 33, 16 23 Z" fill="#4a5759"/>
          <path d="M16 23 Q8 14 2 12 M16 25 Q6 26 1 30" stroke="#cbd5e1" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M21 20 Q25 23 29 20" stroke="#0f172a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="seabed"></div>
    `,
    missionHtml: `
      <div class="camera-box">
        <h3 style="font-size:1.12rem; color:var(--ocean-deep); margin-bottom:6px;">משימת וידאו: יש לצלם סרטון של לפחות 20 שניות!</h3>
        <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:14px;">פתחו את המצלמה במצב וידאו וצלמו סרטון באורך 20 שניות ומעלה.</p>
        <input type="file" id="s5VidInput" accept="video/*" capture="environment" class="hidden" onchange="handleS5Video(event)" />
        <button class="btn btn-primary" onclick="document.getElementById('s5VidInput').click()">🎥 פתיחת מצלמת וידאו (מינימום 20 שניות)</button>
        <div class="photo-preview-wrap" id="s5VidWrap">
          <video id="s5VidPreview" controls playsinline></video>
          <div class="photo-verified-tag" id="s5VidTag">✅ הסרטון אומת!</div>
        </div>
      </div>
      <button class="btn btn-gold hidden" id="s5CompleteBtn" onclick="advanceStep(6)">שליחת הסרטון והמשך לתחנה 6 🦈</button>
    `
  },
  6: {
    badge: '📍 תחנה 6: שונית הכרישים בלילה',
    title: 'צפו בסרטון לפני משימת הצילום',
    desc: 'הפעילו את הסרטון וצפו בו עד סופו.',
    videoId: 'I5dj-ZEdEh0',
    unlockLabel: '🔒 המשימה נפתחת בסוף הסרטון',
    nextBtnLabel: 'מעבר לצילום אקווריום הכרישים 📸',
    sceneClass: 'scene-reef-night',
    sceneSvg: `
      <!-- Dark Coral Reef Silhouettes -->
      <svg style="position:absolute; bottom:18px; left:8%; z-index:1;" width="80" height="55" viewBox="0 0 80 55">
        <path d="M15 55 L15 28 Q5 20 10 12 Q16 18 20 25 L24 10 Q30 8 30 18 L34 32 Q44 22 48 16 Q52 24 42 38 L42 55 Z" fill="#1e293b"/>
      </svg>
      <svg style="position:absolute; bottom:18px; right:10%; z-index:1;" width="75" height="50" viewBox="0 0 80 55">
        <path d="M25 55 L25 22 Q18 12 24 6 Q30 14 33 24 L42 12 Q48 16 42 28 L52 22 Q56 30 44 38 L44 55 Z" fill="#17253b"/>
      </svg>
      <!-- 3 Blacktip Reef Sharks (כרישי שחור-סנפירים) -->
      <div class="swim-right" style="top:12%; animation-duration:9.5s;">
        <svg width="95" height="40" viewBox="0 0 120 50">
          <path d="M16 26 C36 13, 78 13, 106 25 C84 35, 42 35, 16 26 Z" fill="#64748b"/>
          <path d="M54 15 L63 2 L72 16 Z" fill="#475569"/>
          <polygon points="63,2 60,7 66,7" fill="#090d16"/>
          <path d="M20 26 L4 12 L11 26 L5 39 Z" fill="#475569"/>
          <polygon points="4,12 8,16 6,18" fill="#090d16"/>
          <circle cx="96" cy="22" r="2" fill="#090d16"/>
        </svg>
      </div>
      <div class="swim-left" style="top:28%; animation-duration:11s; animation-delay:2s;">
        <svg width="88" height="38" viewBox="0 0 120 50" style="transform:scaleX(-1);">
          <path d="M16 26 C36 13, 78 13, 106 25 C84 35, 42 35, 16 26 Z" fill="#64748b"/>
          <path d="M54 15 L63 2 L72 16 Z" fill="#475569"/>
          <polygon points="63,2 60,7 66,7" fill="#090d16"/>
          <path d="M20 26 L4 12 L11 26 L5 39 Z" fill="#475569"/>
          <circle cx="96" cy="22" r="2" fill="#090d16"/>
        </svg>
      </div>
      <div class="swim-right" style="top:44%; animation-duration:8.5s; animation-delay:4s;">
        <svg width="84" height="36" viewBox="0 0 120 50">
          <path d="M16 26 C36 13, 78 13, 106 25 C84 35, 42 35, 16 26 Z" fill="#73849c"/>
          <path d="M54 15 L63 2 L72 16 Z" fill="#475569"/>
          <polygon points="63,2 60,7 66,7" fill="#090d16"/>
          <path d="M20 26 L4 12 L11 26 L5 39 Z" fill="#475569"/>
          <circle cx="96" cy="22" r="2" fill="#090d16"/>
        </svg>
      </div>
      <!-- 2 Zebra / Leopard Sharks (כרישי זנבתן מנומר - גוף מנומר וזנב ארוך) -->
      <div class="swim-right" style="top:60%; animation-duration:13s; animation-delay:1s;">
        <svg width="135" height="42" viewBox="0 0 155 48">
          <path d="M4 24 Q28 19 52 24 C74 14, 114 14, 140 25 C116 35, 76 35, 52 26 Q28 28 4 24 Z" fill="#c2a878"/>
          <circle cx="78" cy="22" r="2" fill="#3b2f1e"/>
          <circle cx="90" cy="20" r="2.2" fill="#3b2f1e"/>
          <circle cx="102" cy="23" r="2" fill="#3b2f1e"/>
          <circle cx="114" cy="21" r="2.2" fill="#3b2f1e"/>
          <circle cx="85" cy="27" r="1.8" fill="#3b2f1e"/>
          <circle cx="98" cy="27" r="2" fill="#3b2f1e"/>
          <path d="M88 16 L96 5 L104 16 Z" fill="#a68a5b"/>
          <circle cx="131" cy="22" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-left" style="top:72%; animation-duration:14.5s; animation-delay:3.5s;">
        <svg width="128" height="40" viewBox="0 0 155 48" style="transform:scaleX(-1);">
          <path d="M4 24 Q28 19 52 24 C74 14, 114 14, 140 25 C116 35, 76 35, 52 26 Q28 28 4 24 Z" fill="#b89d6b"/>
          <circle cx="80" cy="22" r="2" fill="#3b2f1e"/>
          <circle cx="94" cy="21" r="2.2" fill="#3b2f1e"/>
          <circle cx="108" cy="23" r="2" fill="#3b2f1e"/>
          <circle cx="90" cy="27" r="2" fill="#3b2f1e"/>
          <path d="M88 16 L96 5 L104 16 Z" fill="#9c8052"/>
          <circle cx="131" cy="22" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <div class="seabed"></div>
    `,
    missionHtml: `
      <div class="camera-box">
        <h3 style="font-size:1.15rem; color:var(--ocean-deep); margin-bottom:6px;">צלמו את אקווריום הכרישים!</h3>
        <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:14px;">כוונו את המצלמה אל אקווריום הכרישים וצלמו תמונה.</p>
        <input type="file" id="s6CamInput" accept="image/*" capture="environment" class="hidden" onchange="handleAquariumPhoto(event, 6)" />
        <button class="btn btn-primary" onclick="document.getElementById('s6CamInput').click()">📷 פתיחת מצלמה וצילום האקווריום</button>
        <div class="photo-preview-wrap" id="s6PhotoWrap">
          <img id="s6PhotoImg" alt="אקווריום הכרישים" />
          <div class="photo-verified-tag">✅ התמונה אומתה בהצלחה!</div>
        </div>
      </div>
      <button class="btn btn-gold hidden" id="s6CompleteBtn" onclick="advanceStep(7)">שליחת התמונה והמשך לתחנה 7 🐠</button>
    `
  },
  7: {
    badge: '📍 תחנה 7: מסתור בשונית',
    title: 'צפו בסרטון לפני משימת הספירה',
    desc: 'הפעילו את הסרטון וצפו בו עד סופו.',
    videoId: 'iazqz5Bta6A',
    unlockLabel: '🔒 המשימה נפתחת בסוף הסרטון',
    nextBtnLabel: 'התחלת ספירת דגים (30 שניות) ⏱️',
    sceneClass: 'scene-coral-hide',
    sceneSvg: `
      <div class="light-rays"></div>
      <!-- Central Coral where reef fish hide -->
      <svg style="position:absolute; bottom:16px; left:50%; transform:translateX(-50%); z-index:3;" width="110" height="82" viewBox="0 0 110 82">
        <path d="M38 82 L38 46 Q20 38 18 22 Q28 18 34 32 L36 12 Q46 8 48 26 L55 8 Q65 8 63 28 L74 14 Q82 18 74 34 Q88 26 92 36 Q84 48 70 52 L70 82 Z" fill="#f43f5e"/>
        <path d="M44 82 L44 50 Q34 42 36 30 Q44 34 48 44 L54 24 Q62 24 60 44 Q70 36 74 44 Q68 54 62 56 L62 82 Z" fill="#fb7185"/>
      </svg>
      <!-- Colorful Reef Fish swimming around & hiding inside central coral -->
      <div class="coral-hide-fish" style="top:24%; left:22%; --hx:65px; --hy:45px; animation-delay:0s;">
        <svg width="36" height="22" viewBox="0 0 40 24"><path d="M8 12 C15 3, 28 3, 35 12 C28 21, 15 21, 8 12 L2 6 L3 18 Z" fill="#facc15"/><circle cx="30" cy="10" r="1.5" fill="#0f172a"/></svg>
      </div>
      <div class="coral-hide-fish" style="top:22%; right:22%; --hx:-65px; --hy:48px; animation-delay:0.8s;">
        <svg width="36" height="22" viewBox="0 0 40 24" style="transform:scaleX(-1);"><path d="M8 12 C15 3, 28 3, 35 12 C28 21, 15 21, 8 12 L2 6 L3 18 Z" fill="#38bdf8"/><circle cx="30" cy="10" r="1.5" fill="#0f172a"/></svg>
      </div>
      <div class="coral-hide-fish" style="top:46%; left:18%; --hx:75px; --hy:22px; animation-delay:1.6s;">
        <svg width="34" height="20" viewBox="0 0 40 24"><path d="M8 12 C15 3, 28 3, 35 12 C28 21, 15 21, 8 12 L2 6 L3 18 Z" fill="#a855f7"/><circle cx="30" cy="10" r="1.5" fill="#0f172a"/></svg>
      </div>
      <div class="coral-hide-fish" style="top:48%; right:18%; --hx:-75px; --hy:20px; animation-delay:2.4s;">
        <svg width="34" height="20" viewBox="0 0 40 24" style="transform:scaleX(-1);"><path d="M8 12 C15 3, 28 3, 35 12 C28 21, 15 21, 8 12 L2 6 L3 18 Z" fill="#fb923c"/><circle cx="30" cy="10" r="1.5" fill="#0f172a"/></svg>
      </div>
      <div class="coral-hide-fish" style="top:16%; left:46%; --hx:0px; --hy:58px; animation-delay:1.2s;">
        <svg width="32" height="20" viewBox="0 0 40 24"><path d="M8 12 C15 3, 28 3, 35 12 C28 21, 15 21, 8 12 L2 6 L3 18 Z" fill="#4ade80"/><circle cx="30" cy="10" r="1.5" fill="#0f172a"/></svg>
      </div>
      <div class="seabed"></div>
    `,
    missionHtml: `
      <div class="stopwatch-card">
        <div class="pulse-instruction">🐠 חפשו וספרו את הדגים בתצוגה!</div>
        <div class="timer-digits" id="s7TimerDisplay">00:30</div>
        <div class="timer-sub" id="s7TimerSub">השאלה תיפתח למענה מיד בסיום 30 השניות</div>
      </div>
      <div id="s7QuestionWrap" class="locked-question-box">
        <div class="input-group">
          <label for="s7AnswerInput" style="font-size:1.05rem;">כמה דגים מצאתם?</label>
          <input type="text" id="s7AnswerInput" placeholder="המתינו לסיום הסטופר..." disabled />
        </div>
        <button class="btn btn-gold" id="s7SubmitBtn" onclick="submitStation7()" disabled>🔒 המענה ייפתח בסיום הסטופר</button>
      </div>
    `
  }
};

function initBubbles() {
  const c = document.getElementById('bgBubbles');
  for (let i = 0; i < 12; i++) {
    const b = document.createElement('div');
    b.className = 'bg-bubble';
    const s = Math.random() * 20 + 8;
    b.style.width = s + 'px';
    b.style.height = s + 'px';
    b.style.left = Math.random() * 100 + '%';
    b.style.animationDuration = (Math.random() * 10 + 8) + 's';
    b.style.animationDelay = (Math.random() * 6) + 's';
    c.appendChild(b);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try { gameState = { ...gameState, ...JSON.parse(raw) }; } catch (e) {}
  }
  renderScreen();
}

function buildStationCard(num) {
  const st = STATIONS[num];
  return `
    <section class="main-card" id="screenStation${num}">
      <div class="badge-pill">${st.badge}</div>
      <h2 id="s${num}Title">${st.title}</h2>
      <p class="desc" id="s${num}Desc">${st.desc}</p>

      <div class="media-stage">
        <div id="s${num}VideoBox" class="video-box">
          <div class="video-shield" onclick="togglePlay(${num})"></div>
          <div id="player${num}"></div>
        </div>
        <div id="s${num}AquariumBox" class="aquarium-scene ${st.sceneClass} hidden">
          ${st.sceneSvg}
        </div>
      </div>

      <div id="s${num}VideoControls" class="btn-stack">
        <button class="btn btn-primary" id="s${num}PlayBtn" onclick="togglePlay(${num})">▶️ הפעלה / השהיה</button>
        <div class="video-lock-notice" id="s${num}LockStatus">${st.unlockLabel}</div>
        <button class="btn btn-gold hidden" id="s${num}NextToQBtn" onclick="openStationMission(${num})">${st.nextBtnLabel}</button>
      </div>

      <div id="s${num}MissionArea" class="hidden">
        ${st.missionHtml}
        <div class="btn-stack">
          <button class="btn btn-secondary" onclick="showStationVideo(${num})">🔄 צפייה שנית בסרטון</button>
        </div>
        <div class="feedback-box feedback-error" id="s${num}Error"></div>
      </div>
    </section>
  `;
}

function renderScreen() {
  clearInterval(activeTimerInterval);
  const root = document.getElementById('appRoot');
  const badge = document.getElementById('headerTeamBadge');
  const progWrap = document.getElementById('progressWrapper');
  const progFill = document.getElementById('progressFill');
  const progLabel = document.getElementById('progressLabel');
  const progPct = document.getElementById('progressPercent');

  if (gameState.teamName) {
    badge.textContent = 'קבוצה: ' + gameState.teamName;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }

  if (gameState.step === 0) {
    progWrap.style.display = 'none';
    root.innerHTML = `
      <section class="main-card">
        <div class="badge-pill">🏁 הזנקת המירוץ</div>
        <h2>ברוכים הבאים למירוץ הגדול באקווריום ישראל!</h2>
        <p class="desc">בכל תחנה תצפו בסרטון מיוחד עד סופו, תגלו סודות מרתקים על עולם הים ותבצעו משימה שתפתח לכם את הרמז לתחנה הבאה.</p>
        <div class="input-group">
          <label for="teamNameInput">הזינו את שם הקבוצה שלכם:</label>
          <input type="text" id="teamNameInput" placeholder="לדוגמה: הכרישים של ירושלים" maxlength="30" />
        </div>
        <button class="btn btn-gold" onclick="startGame()">צאו לדרך! 🚀</button>
        <div class="feedback-box feedback-error" id="startError">יש להזין שם קבוצה כדי להתחיל במירוץ.</div>
      </section>
    `;
  } else if (gameState.step >= 1 && gameState.step <= 7) {
    const s = gameState.step;
    progWrap.style.display = 'block';
    const pct = Math.round(((s - 1) / 7) * 100) + 7;
    progLabel.textContent = `תחנה ${s} מתוך 7`;
    progPct.textContent = pct + '%';
    progFill.style.width = pct + '%';

    root.innerHTML = buildStationCard(s);
    initSinglePlayer(s);
    if (gameState.videoDone[s] || isAdminMode) {
      unlockVideo(s);
    }
  } else {
    progWrap.style.display = 'block';
    progLabel.textContent = 'הושלם!';
    progPct.textContent = '100%';
    progFill.style.width = '100%';
    root.innerHTML = `
      <section class="main-card" style="text-align:center;">
        <div class="badge-pill">🏆 כל הכבוד!</div>
        <h2>השלמתם בהצלחה את כל 7 התחנות!</h2>
        <p class="desc">צוות <strong>${gameState.teamName}</strong>, סיימתם את המירוץ באקווריום ישראל!</p>
        <button class="btn btn-secondary" onclick="resetRace()">🔄 התחלת משחק חדש מהתחלה</button>
      </section>
    `;
  }
}

function initSinglePlayer(num) {
  if (ytPlayers[num] && typeof ytPlayers[num].destroy === 'function') {
    try { ytPlayers[num].destroy(); } catch (e) {}
  }
  if (!window.YT || !window.YT.Player) return;
  ytPlayers[num] = new YT.Player('player' + num, {
    videoId: STATIONS[num].videoId,
    playerVars: { controls: 0, disablekb: 1, rel: 0, modestbranding: 1, playsinline: 1, fs: 0 },
    events: { onStateChange: (e) => handlePlayerState(num, e) }
  });
}

function onYouTubeIframeAPIReady() {
  if (gameState.step >= 1 && gameState.step <= 7) {
    initSinglePlayer(gameState.step);
  }
}

function togglePlay(num) {
  const p = ytPlayers[num];
  if (!p || typeof p.getPlayerState !== 'function') return;
  if (p.getPlayerState() === YT.PlayerState.PLAYING) p.pauseVideo();
  else p.playVideo();
}

function handlePlayerState(num, event) {
  const p = ytPlayers[num];
  const btn = document.getElementById('s' + num + 'PlayBtn');
  if (event.data === YT.PlayerState.PLAYING) {
    if (btn) btn.textContent = '⏸️ השהה סרטון';
    clearInterval(watchIntervals[num]);
    watchIntervals[num] = setInterval(() => {
      if (!p || typeof p.getCurrentTime !== 'function') return;
      const cur = p.getCurrentTime();
      const dur = p.getDuration();
      if (cur > maxWatched[num] + 2) {
        p.seekTo(maxWatched[num], true);
      } else {
        maxWatched[num] = Math.max(maxWatched[num], cur);
      }
      if (dur > 0 && maxWatched[num] >= dur - 1.5) {
        unlockVideo(num);
      }
    }, 500);
  } else if (event.data === YT.PlayerState.ENDED) {
    if (btn) btn.textContent = '▶️ הפעל שוב';
    clearInterval(watchIntervals[num]);
    unlockVideo(num);
  } else {
    if (btn) btn.textContent = '▶️ המשך צפייה';
    clearInterval(watchIntervals[num]);
  }
}

function unlockVideo(num) {
  gameState.videoDone[num] = true;
  const lockEl = document.getElementById('s' + num + 'LockStatus');
  const nextBtn = document.getElementById('s' + num + 'NextToQBtn');
  if (lockEl) lockEl.classList.add('hidden');
  if (nextBtn) nextBtn.classList.remove('hidden');
  saveState();
}

function showStationVideo(num) {
  clearInterval(activeTimerInterval);
  document.getElementById('s' + num + 'VideoBox').classList.remove('hidden');
  document.getElementById('s' + num + 'AquariumBox').classList.add('hidden');
  document.getElementById('s' + num + 'VideoControls').classList.remove('hidden');
  document.getElementById('s' + num + 'MissionArea').classList.add('hidden');
}

function openStationMission(num) {
  const p = ytPlayers[num];
  if (p && typeof p.pauseVideo === 'function') p.pauseVideo();

  document.getElementById('s' + num + 'VideoBox').classList.add('hidden');
  document.getElementById('s' + num + 'AquariumBox').classList.remove('hidden');
  document.getElementById('s' + num + 'VideoControls').classList.add('hidden');
  document.getElementById('s' + num + 'MissionArea').classList.remove('hidden');

  if (num === 3) {
    if (!gameState.s3TimerEnd) {
      gameState.s3TimerEnd = Date.now() + 180 * 1000;
      saveState();
    }
    runCountdown('s3TimerDisplay', 's3TimerSub', 's3QuestionWrap', 's3AnswerInput', 's3SubmitBtn', 's3TimerEnd', 'בדיקת תשובה והמשך לתחנה 4 ✅');
  } else if (num === 7) {
    if (!gameState.s7TimerEnd) {
      gameState.s7TimerEnd = Date.now() + 30 * 1000;
      saveState();
    }
    runCountdown('s7TimerDisplay', 's7TimerSub', 's7QuestionWrap', 's7AnswerInput', 's7SubmitBtn', 's7TimerEnd', 'שליחת תשובה וסיום המירוץ 🏆');
  }
}

function runCountdown(dispId, subId, wrapId, inpId, btnId, stateKey, unlockedBtnText) {
  clearInterval(activeTimerInterval);
  const tick = () => {
    const rem = gameState[stateKey] - Date.now();
    const disp = document.getElementById(dispId);
    if (!disp) { clearInterval(activeTimerInterval); return; }
    if (rem <= 0) {
      clearInterval(activeTimerInterval);
      disp.textContent = '00:00';
      document.getElementById(subId).textContent = 'הזמן הסתיים! כעת ניתן לענות על השאלה';
      document.getElementById(wrapId).classList.add('unlocked');
      const inp = document.getElementById(inpId);
      const btn = document.getElementById(btnId);
      inp.disabled = false;
      inp.placeholder = 'הקלידו את תשובתכם כאן...';
      btn.disabled = false;
      btn.textContent = unlockedBtnText;
      return;
    }
    const sec = Math.ceil(rem / 1000);
    disp.textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
  };
  tick();
  activeTimerInterval = setInterval(tick, 250);
}

function startGame() {
  const name = document.getElementById('teamNameInput').value.trim();
  const err = document.getElementById('startError');
  if (!name) { err.style.display = 'block'; return; }
  err.style.display = 'none';
  gameState.teamName = name;
  gameState.step = 1;
  saveState();
  renderScreen();
}

function advanceStep(nextStep) {
  gameState.step = nextStep;
  saveState();
  renderScreen();
}

// Station 1 Logic
function selectS1Option(btn, isCorrect) {
  document.querySelectorAll('#s1Options .option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  gameState.s1SelectedCorrect = isCorrect;
  document.getElementById('s1Error').style.display = 'none';
}

function submitStation1() {
  const err = document.getElementById('s1Error');
  if (gameState.s1SelectedCorrect === null) {
    err.textContent = 'אנא בחרו תשובה לפני ההמשך.'; err.style.display = 'block'; return;
  }
  if (!gameState.s1SelectedCorrect) {
    err.textContent = 'לא בדיוק... נסו שוב!'; err.style.display = 'block'; return;
  }
  advanceStep(2);
}

// Lenient Dark-Aquarium Photo Verification (Stations 2, 4, 6)
function handleAquariumPhoto(event, stationNum) {
  const file = event.target.files[0];
  const err = document.getElementById('s' + stationNum + 'Error');
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement('canvas');
      canvas.width = 240;
      canvas.height = Math.max(1, Math.round((img.height / img.width) * 240));
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

      let brightSum = 0, count = 0;
      for (let i = 0; i < data.length; i += 16) {
        brightSum += (data[i] + data[i+1] + data[i+2]) / 3;
        count++;
      }
      const avgBr = brightSum / count;

      // Very lenient for dark aquariums (allows down to brightness 2), only rejects blown-out white walls (>242)
      if (avgBr < 2 || avgBr > 242) {
        err.textContent = 'התמונה בהירה מדי או לא ברורה. כוונו אל האקווריום וצלמו שוב!';
        err.style.display = 'block';
        return;
      }

      err.style.display = 'none';
      if (stationNum === 2) gameState.s2PhotoDone = true;
      if (stationNum === 4) gameState.s4PhotoDone = true;
      if (stationNum === 6) gameState.s6PhotoDone = true;

      document.getElementById('s' + stationNum + 'PhotoImg').src = e.target.result;
      document.getElementById('s' + stationNum + 'PhotoWrap').style.display = 'block';
      const compBtn = document.getElementById('s' + stationNum + 'CompleteBtn');
      if (compBtn) compBtn.classList.remove('hidden');
      saveState();
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// Station 3 Logic
function submitStation3() {
  const val = document.getElementById('s3AnswerInput').value.trim().replace(/[.!?,״"']/g, '').replace(/\s+/g, ' ');
  const err = document.getElementById('s3Error');
  if (['פעילים יותר', 'יותר פעילים', 'יותר'].includes(val)) {
    advanceStep(4);
  } else {
    err.textContent = 'נסו שנית!'; err.style.display = 'block';
  }
}

// Station 4 Logic
function submitStation4() {
  const err = document.getElementById('s4Error');
  if (!gameState.s4PhotoDone) {
    err.textContent = 'יש לצלם תחילה את האקווריום!'; err.style.display = 'block'; return;
  }
  const val = document.getElementById('s4AnswerInput').value.trim().replace(/[.!?,״"']/g, '').replace(/\s+/g, ' ');
  if (['כנרת', 'הכנרת', 'ים הכנרת'].includes(val)) {
    advanceStep(5);
  } else {
    err.textContent = 'נסו שוב!'; err.style.display = 'block';
  }
}

// Station 5 Logic (Video >= 20s)
function handleS5Video(event) {
  const file = event.target.files[0];
  const err = document.getElementById('s5Error');
  if (!file) return;
  const url = URL.createObjectURL(file);
  const vid = document.getElementById('s5VidPreview');
  vid.onloadedmetadata = function() {
    if (vid.duration && vid.duration < 19.5) {
      err.textContent = 'הסרטון קצר מדי (' + Math.round(vid.duration) + ' שניות). יש לצלם סרטון של לפחות 20 שניות!';
      err.style.display = 'block';
      document.getElementById('s5VidWrap').style.display = 'none';
      document.getElementById('s5CompleteBtn').classList.add('hidden');
      return;
    }
    err.style.display = 'none';
    gameState.s5VideoVerified = true;
    document.getElementById('s5VidWrap').style.display = 'block';
    document.getElementById('s5VidTag').textContent = '✅ הסרטון אומת (' + Math.round(vid.duration) + ' שניות)!';
    document.getElementById('s5CompleteBtn').classList.remove('hidden');
    saveState();
  };
  vid.src = url;
}

// Station 7 Logic (Accepts any digits or Hebrew number words)
function isValidFishNumber(rawInput) {
  const clean = rawInput.trim().replace(/[.!?,״"'־-]/g, ' ').replace(/\s+/g, ' ');
  if (!clean) return false;
  if (/^\d+$/.test(clean)) return true;

  const numberWords = new Set([
    'אפס', 'אחד', 'אחת', 'שניים', 'שתיים', 'שני', 'שתי', 'שלוש', 'שלושה',
    'ארבע', 'ארבעה', 'חמש', 'חמישה', 'שש', 'שישה', 'שבע', 'שבעה',
    'שמונה', 'תשע', 'תשעה', 'עשר', 'עשרה', 'עשרים', 'שלושים', 'ארבעים',
    'חמישים', 'שישים', 'שבעים', 'שמונים', 'תשעים', 'מאה', 'מאתיים', 'מאות',
    'אלף', 'אלפיים', 'אלפים', 'עשרה', 'עשר', 'הרבה'
  ]);

  const tokens = clean.split(' ');
  return tokens.every(tok => {
    if (/^\d+$/.test(tok)) return true;
    if (numberWords.has(tok)) return true;
    if (tok.startsWith('ו') && numberWords.has(tok.slice(1))) return true;
    return false;
  });
}

function submitStation7() {
  const val = document.getElementById('s7AnswerInput').value;
  const err = document.getElementById('s7Error');
  if (isValidFishNumber(val)) {
    advanceStep(8);
  } else {
    err.textContent = 'כתבו את מספר הדגים!';
    err.style.display = 'block';
  }
}

// Secret Admin Access
function handleLogoTap() {
  logoTapCount++;
  clearTimeout(logoTapTimer);
  logoTapTimer = setTimeout(() => { logoTapCount = 0; }, 1800);
  if (logoTapCount >= 5) {
    logoTapCount = 0;
    document.getElementById('adminModalOverlay').classList.remove('hidden');
    document.getElementById('adminLoginView').classList.remove('hidden');
    document.getElementById('adminControlsView').classList.add('hidden');
    document.getElementById('adminCodeInput').value = '';
    document.getElementById('adminError').style.display = 'none';
  }
}

function verifyAdminCode() {
  if (document.getElementById('adminCodeInput').value.trim() === ADMIN_PIN) {
    isAdminMode = true;
    [1, 2, 3, 4, 5, 6, 7].forEach(n => unlockVideo(n));
    document.getElementById('adminLoginView').classList.add('hidden');
    document.getElementById('adminControlsView').classList.remove('hidden');
  } else {
    document.getElementById('adminError').style.display = 'block';
  }
}

function closeAdminModal() {
  document.getElementById('adminModalOverlay').classList.add('hidden');
}

function adminJump(num) {
  if (!gameState.teamName) gameState.teamName = 'צוות בדיקה';
  gameState.step = num;
  saveState();
  renderScreen();
  closeAdminModal();
}

function adminUnlockCurrent() {
  const s = gameState.step;
  if (s >= 1 && s <= 7) unlockVideo(s);
  if (s === 3) {
    gameState.s3TimerEnd = Date.now() - 1000;
    runCountdown('s3TimerDisplay', 's3TimerSub', 's3QuestionWrap', 's3AnswerInput', 's3SubmitBtn', 's3TimerEnd', 'בדיקת תשובה והמשך לתחנה 4 ✅');
  }
  if (s === 7) {
    gameState.s7TimerEnd = Date.now() - 1000;
    runCountdown('s7TimerDisplay', 's7TimerSub', 's7QuestionWrap', 's7AnswerInput', 's7SubmitBtn', 's7TimerEnd', 'שליחת תשובה וסיום המירוץ 🏆');
  }
  saveState();
  closeAdminModal();
}

function resetRace() {
  clearInterval(activeTimerInterval);
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}

(function loadYtApi() {
  const tag = document.createElement('script');
  tag.src = 'https://www.' + 'youtube.com' + '/iframe_api';
  document.head.appendChild(tag);
})();

initBubbles();
loadState();

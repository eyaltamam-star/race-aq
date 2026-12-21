const STORAGE_KEY = 'israel_aquarium_race_v6';
const ADMIN_PIN = '1919';
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbzgJ5tqkQ1qPTBJQRpkl6WhotU1QP9d3R1LLU98O2ICY4uLTYBpdKMZNubof-MYhu_wHg/exec';

let gameState = {
  teamName: '',
  step: -1, // -1 = Pinchas welcome, 0 = Team name, 1..9 = Stations, 10 = Finish
  videoDone: {},
  s1PhotoDone: false,
  s1SelectedCorrect: null,
  s2PhotoDone: false,
  s3TimerEnd: null,
  s4PhotoDone: false,
  s5VideoDone: false,
  s6PhotoDone: false,
  s7TimerEnd: null,
  s8PhotoDone: false,
  s8SelectedCorrect: null
};

let ytPlayers = {};
let maxWatched = {};
let watchIntervals = {};
let activeTimers = {};
let isAdminMode = false;
let logoTapCount = 0;
let logoTapTimer = null;
let liveTeamsCache = [];
let fireworksAnimId = null;

function initAmbientEffects() {
  const container = document.getElementById('bgAmbient');
  if (!container) return;
  container.innerHTML = '';

  for (let i = 0; i < 16; i++) {
    const b = document.createElement('div');
    b.className = 'bg-bubble';
    const size = Math.random() * 18 + 6;
    b.style.width = size + 'px';
    b.style.height = size + 'px';
    b.style.left = (Math.random() < 0.5 ? Math.random() * 18 : 82 + Math.random() * 18) + '%';
    b.style.animationDuration = (Math.random() * 9 + 7) + 's';
    b.style.animationDelay = (Math.random() * 7) + 's';
    container.appendChild(b);
  }

  for (let j = 0; j < 4; j++) {
    const f = document.createElement('div');
    f.className = 'side-fish-silhouette ' + (j % 2 === 0 ? 'side-left' : 'side-right');
    f.style.top = (18 + j * 20) + '%';
    f.style.animationDuration = (14 + j * 3) + 's';
    f.style.animationDelay = (j * 2.5) + 's';
    f.innerHTML = `<svg width="54" height="26" viewBox="0 0 60 30"><path d="M12 15 C22 4, 42 4, 54 15 C42 26, 22 26, 12 15 Z" fill="rgba(144,224,239,0.16)"/><path d="M12 15 L2 7 L4 23 Z" fill="rgba(144,224,239,0.16)"/></svg>`;
    container.appendChild(f);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
  } catch (e) {}
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      gameState = { ...gameState, ...JSON.parse(raw) };
    } catch (e) {}
  }
  renderApp();
  syncWithSheet(false);
  setInterval(() => syncWithSheet(false), 18000);
}

async function syncWithSheet(pushUpdate) {
  if (!SHEET_URL) return;
  try {
    let url = SHEET_URL + '?action=get';
    if (pushUpdate && gameState.teamName && gameState.step >= 1) {
      url = SHEET_URL + '?action=update&team=' + encodeURIComponent(gameState.teamName) + '&step=' + encodeURIComponent(gameState.step);
    }
    const res = await fetch(url);
    const data = await res.json();
    if (data && data.ok && Array.isArray(data.teams)) {
      liveTeamsCache = data.teams;
      renderLiveTables();
      if (gameState.step === 10) {
        updateFinishRank();
      }
    }
  } catch (e) {}
}

function sortTeams(teams) {
  return [...teams].sort((a, b) => {
    if (b.step !== a.step) return b.step - a.step;
    if (a.finishedAt && b.finishedAt) {
      return new Date(a.finishedAt) - new Date(b.finishedAt);
    }
    return new Date(a.lastUpdate) - new Date(b.lastUpdate);
  });
}

function formatStepLabel(step) {
  if (step >= 10) return '🏆 סיים את המירוץ!';
  if (step <= 0) return 'בהכנה';
  return 'תחנה ' + step + ' מתוך 9';
}

function renderLiveTables() {
  const sorted = sortTeams(liveTeamsCache);
  const publicBody = document.getElementById('liveLeaderboardBody');
  const adminBody = document.getElementById('adminTeamsBody');

  if (publicBody) {
    if (sorted.length === 0) {
      publicBody.innerHTML = '<tr><td colspan="3" style="text-align:center;color:#64748b;">עדיין אין קבוצות פעילות</td></tr>';
    } else {
      publicBody.innerHTML = sorted.map((t, idx) => {
        const isMe = t.team === gameState.teamName;
        const medal = idx === 0 ? '🥇 ' : idx === 1 ? '🥈 ' : idx === 2 ? '🥉 ' : (idx + 1) + '. ';
        return `<tr class="${isMe ? 'my-team-row' : ''}">
          <td><strong>${medal}${escapeHtml(t.team)}</strong></td>
          <td>${formatStepLabel(t.step)}</td>
        </tr>`;
      }).join('');
    }
  }

  if (adminBody) {
    if (sorted.length === 0) {
      adminBody.innerHTML = '<tr><td colspan="3" style="text-align:center;color:#64748b;">אין קבוצות רשומות</td></tr>';
    } else {
      adminBody.innerHTML = sorted.map((t, idx) => {
        const timeStr = t.lastUpdate ? new Date(t.lastUpdate).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }) : '';
        return `<tr>
          <td><strong>${idx + 1}. ${escapeHtml(t.team)}</strong></td>
          <td>${formatStepLabel(t.step)}</td>
          <td style="font-size:0.78rem;color:#475569;">${timeStr}</td>
        </tr>`;
      }).join('');
    }
  }
}

function updateFinishRank() {
  const rankEl = document.getElementById('finishRankText');
  if (!rankEl) return;
  const sorted = sortTeams(liveTeamsCache);
  const idx = sorted.findIndex(t => t.team === gameState.teamName);
  if (idx >= 0) {
    const place = idx + 1;
    const label = place === 1 ? 'הראשון (🥇 מקום 1!)' : place === 2 ? 'השני (🥈 מקום 2!)' : place === 3 ? 'השלישי (🥉 מקום 3!)' : 'ה-' + place;
    rankEl.textContent = 'סיימתם במקום ' + label + ' מתוך ' + sorted.length + ' קבוצות!';
    rankEl.classList.remove('hidden');
  }
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function onYouTubeIframeAPIReady() {
  if (typeof STATIONS_DATA === 'undefined') return;
  Object.keys(STATIONS_DATA).forEach(key => {
    const num = Number(key);
    const cfg = STATIONS_DATA[num];
    if (!cfg || !cfg.videoId) return;
    ytPlayers[num] = new YT.Player('player' + num, {
      videoId: cfg.videoId,
      playerVars: {
        controls: 0,
        disablekb: 1,
        rel: 0,
        modestbranding: 1,
        playsinline: 1,
        fs: 0
      },
      events: {
        onStateChange: (e) => handlePlayerState(num, e)
      }
    });
  });
}

function togglePlay(num) {
  const p = ytPlayers[num];
  if (!p || typeof p.getPlayerState !== 'function') return;
  if (p.getPlayerState() === YT.PlayerState.PLAYING) {
    p.pauseVideo();
  } else {
    p.playVideo();
  }
}

function handlePlayerState(num, event) {
  const p = ytPlayers[num];
  const btn = document.getElementById('playBtn' + num);
  if (event.data === YT.PlayerState.PLAYING) {
    if (btn) btn.textContent = '⏸️ השהה סרטון';
    clearInterval(watchIntervals[num]);
    watchIntervals[num] = setInterval(() => {
      if (!p || typeof p.getCurrentTime !== 'function') return;
      const cur = p.getCurrentTime();
      const dur = p.getDuration();
      if (!maxWatched[num]) maxWatched[num] = 0;
      if (cur > maxWatched[num] + 2) {
        p.seekTo(maxWatched[num], true);
      } else {
        maxWatched[num] = Math.max(maxWatched[num], cur);
      }
      if (dur > 0 && maxWatched[num] >= dur - 1.5) {
        unlockStationVideo(num);
      }
    }, 500);
  } else if (event.data === YT.PlayerState.ENDED) {
    if (btn) btn.textContent = '▶️ הפעל שוב';
    clearInterval(watchIntervals[num]);
    unlockStationVideo(num);
  } else {
    if (btn) btn.textContent = '▶️ המשך צפייה';
    clearInterval(watchIntervals[num]);
  }
}

function unlockStationVideo(num) {
  gameState.videoDone[num] = true;
  const lockNotice = document.getElementById('lockNotice' + num);
  const nextBtn = document.getElementById('toMissionBtn' + num);
  if (lockNotice) lockNotice.classList.add('hidden');
  if (nextBtn) nextBtn.classList.remove('hidden');
  saveState();
}

function pauseAllPlayers() {
  Object.keys(ytPlayers).forEach(k => {
    const p = ytPlayers[k];
    if (p && typeof p.pauseVideo === 'function') p.pauseVideo();
  });
}

function proceedFromPinchas() {
  gameState.step = 0;
  saveState();
  renderApp();
}

function startGame() {
  const inp = document.getElementById('teamNameInput');
  const err = document.getElementById('startError');
  const name = (inp ? inp.value : '').trim();
  if (!name) {
    if (err) err.style.display = 'block';
    return;
  }
  if (err) err.style.display = 'none';
  gameState.teamName = name;
  gameState.step = 1;
  saveState();
  renderApp();
  syncWithSheet(true);
}

function renderApp() {
  const screenWelcome = document.getElementById('screenPinchasWelcome');
  const screenStart = document.getElementById('screenStart');
  const screenStation = document.getElementById('screenStation');
  const screenFinish = document.getElementById('screenFinish');
  const progressWrap = document.getElementById('progressWrapper');
  const liveBoardCard = document.getElementById('liveLeaderboardCard');
  const teamBadge = document.getElementById('headerTeamBadge');

  [screenWelcome, screenStart, screenStation, screenFinish].forEach(el => {
    if (el) el.classList.add('hidden');
  });
  stopFireworks();

  if (gameState.teamName && teamBadge) {
    teamBadge.textContent = 'קבוצה: ' + gameState.teamName;
    teamBadge.classList.remove('hidden');
  } else if (teamBadge) {
    teamBadge.classList.add('hidden');
  }

  if (gameState.step === -1) {
    if (screenWelcome) screenWelcome.classList.remove('hidden');
    if (progressWrap) progressWrap.style.display = 'none';
    if (liveBoardCard) liveBoardCard.classList.add('hidden');
  } else if (gameState.step === 0) {
    if (screenStart) screenStart.classList.remove('hidden');
    if (progressWrap) progressWrap.style.display = 'none';
    if (liveBoardCard) liveBoardCard.classList.remove('hidden');
  } else if (gameState.step >= 1 && gameState.step <= 9) {
    if (screenStation) screenStation.classList.remove('hidden');
    if (progressWrap) progressWrap.style.display = 'block';
    if (liveBoardCard) liveBoardCard.classList.remove('hidden');
    const pct = Math.round(((gameState.step - 1) / 9) * 100);
    document.getElementById('progressLabel').textContent = 'תחנה ' + gameState.step + ' מתוך 9';
    document.getElementById('progressPercent').textContent = pct + '%';
    document.getElementById('progressFill').style.width = pct + '%';
    buildStationView(gameState.step);
  } else {
    if (screenFinish) screenFinish.classList.remove('hidden');
    if (progressWrap) progressWrap.style.display = 'block';
    if (liveBoardCard) liveBoardCard.classList.remove('hidden');
    document.getElementById('progressLabel').textContent = 'הושלם!';
    document.getElementById('progressPercent').textContent = '100%';
    document.getElementById('progressFill').style.width = '100%';
    document.getElementById('finishTeamName').textContent = gameState.teamName;
    const finishScene = document.getElementById('finishUvScene');
    if (finishScene && typeof getFinishSceneHTML === 'function') {
      finishScene.innerHTML = getFinishSceneHTML();
    }
    updateFinishRank();
    startFullScreenFireworks();
  }
}

function pinchasMiniBadge() {
  return `<span class="pinchas-mini-icon" title="פנחס המדריך">🐙</span>`;
}

function buildStationView(num) {
  pauseAllPlayers();
  clearAllTimers();
  const cfg = STATIONS_DATA[num];
  if (!cfg) return;

  document.getElementById('stationBadge').textContent = '📍 תחנה ' + num + ': ' + cfg.badge;
  document.getElementById('stationTitle').textContent = cfg.videoTitle;
  document.getElementById('stationDesc').textContent = 'צפו בסרטון עד סופו כדי לפתוח את המשימה של פנחס.';

  // Video stage
  const stage = document.getElementById('stationMediaStage');
  stage.innerHTML = `
    <div id="videoWrap${num}" class="media-fill">
      <div class="video-shield" onclick="togglePlay(${num})"></div>
      <div id="player${num}"></div>
    </div>
    <div id="sceneWrap${num}" class="media-fill hidden">${cfg.sceneHTML}</div>
  `;

  if (window.YT && window.YT.Player) {
    ytPlayers[num] = new YT.Player('player' + num, {
      videoId: cfg.videoId,
      playerVars: { controls: 0, disablekb: 1, rel: 0, modestbranding: 1, playsinline: 1, fs: 0 },
      events: { onStateChange: (e) => handlePlayerState(num, e) }
    });
  }

  const unlocked = Boolean(gameState.videoDone[num] || isAdminMode);
  const controls = document.getElementById('stationVideoControls');
  controls.innerHTML = `
    <button class="btn btn-primary" id="playBtn${num}" onclick="togglePlay(${num})">▶️ הפעלה / השהיה</button>
    <div class="video-lock-notice ${unlocked ? 'hidden' : ''}" id="lockNotice${num}">🔒 המשימה נפתחת בסוף הסרטון</div>
    <button class="btn btn-gold ${unlocked ? '' : 'hidden'}" id="toMissionBtn${num}" onclick="openStationMission(${num})">
      ${pinchasMiniBadge()} ${cfg.nextBtnLabel}
    </button>
  `;

  const missionArea = document.getElementById('stationMissionArea');
  missionArea.classList.add('hidden');
  missionArea.innerHTML = '';
}

function openStationMission(num) {
  pauseAllPlayers();
  const cfg = STATIONS_DATA[num];
  document.getElementById('videoWrap' + num).classList.add('hidden');
  document.getElementById('sceneWrap' + num).classList.remove('hidden');
  document.getElementById('stationVideoControls').classList.add('hidden');
  document.getElementById('stationTitle').textContent = cfg.missionTitle;
  document.getElementById('stationDesc').textContent = cfg.missionDesc;

  const area = document.getElementById('stationMissionArea');
  area.classList.remove('hidden');
  area.innerHTML = renderMissionHTML(num, cfg) + `
    <div class="btn-stack">
      <button class="btn btn-secondary" onclick="buildStationView(${num})">🔄 צפייה שנית בסרטון</button>
    </div>
    <div class="feedback-box feedback-error" id="missionError"></div>
  `;

  if (num === 3) initStationStopwatch(3, 180);
  if (num === 7) initStationStopwatch(7, 30);
}

function renderMissionHTML(num, cfg) {
  if (num === 1) {
    return `
      <div class="camera-box">
        <h3 style="font-size:1.08rem;color:var(--ocean-deep);margin-bottom:6px;">📸 שלב 1: צלמו את דגי השושנון!</h3>
        <input type="file" id="camInput1" accept="image/*" capture="environment" class="hidden" onchange="verifyAquaticPhoto(event, 1)" />
        <button class="btn btn-primary" onclick="document.getElementById('camInput1').click()">📷 פתיחת מצלמה לצילום השושנונים</button>
        <div class="photo-preview-wrap" id="photoWrap1">
          <img id="photoImg1" alt="דגי השושנון" />
          <div class="photo-verified-tag">✅ התמונה אומתה בהצלחה!</div>
        </div>
      </div>
      <h3 style="font-size:1.06rem;color:var(--ocean-mid);margin-bottom:10px;">❓ שלב 2: מה הסיבה להתנהגות של דגי השושנון (נמו)?</h3>
      <div class="options-list" id="mcqList1">
        <button class="option-btn" onclick="selectMcq(this, 1, false)">מכיוון שהמים באקווריום קרים מדי עבורם</button>
        <button class="option-btn" onclick="selectMcq(this, 1, true)">מכיוון שאין להם שושנה</button>
        <button class="option-btn" onclick="selectMcq(this, 1, false)">מכיוון שהם מחפשים מזון בקרקעית החולית</button>
        <button class="option-btn" onclick="selectMcq(this, 1, false)">מכיוון שהם מפחדים מדגי האלמוגים האחרים</button>
      </div>
      <button class="btn btn-gold" onclick="submitStation1()">${pinchasMiniBadge()} שליחת התמונה והתשובה לפנחס ✅</button>
    `;
  }

  if (num === 2 || num === 6) {
    const promptTitle = num === 2 ? 'צלמו את התצוגה הגדולה ביותר באקווריום!' : 'צלמו את תצוגת הכרישים!';
    const nextLabel = num === 2 ? 'שליחת התמונה לפנחס והמשך לתחנה 3 🦈' : 'שליחת התמונה לפנחס והמשך לתחנה 7 🐠';
    return `
      <div class="camera-box">
        <h3 style="font-size:1.1rem;color:var(--ocean-deep);margin-bottom:6px;">${promptTitle}</h3>
        <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:12px;">כוונו את המצלמה אל האקווריום (המים והדגים) וצלמו תמונה.</p>
        <input type="file" id="camInput${num}" accept="image/*" capture="environment" class="hidden" onchange="verifyAquaticPhoto(event, ${num})" />
        <button class="btn btn-primary" onclick="document.getElementById('camInput${num}').click()">📷 פתיחת מצלמה וצילום</button>
        <div class="photo-preview-wrap" id="photoWrap${num}">
          <img id="photoImg${num}" alt="תצוגת אקווריום" />
          <div class="photo-verified-tag">✅ התמונה אומתה בהצלחה!</div>
        </div>
      </div>
      <button class="btn btn-gold hidden" id="nextBtn${num}" onclick="advanceStation(${num + 1})">${pinchasMiniBadge()} ${nextLabel}</button>
    `;
  }

  if (num === 3) {
    return `
      <div class="stopwatch-card">
        <div class="pulse-instruction">🦈 עקבו אחר תנועת הכרישים</div>
        <div class="timer-digits" id="timerDigits3">03:00</div>
        <div class="timer-sub" id="timerSub3">השאלה תיפתח למענה מיד בסיום הסטופר</div>
      </div>
      <div id="qLockWrap3" class="locked-question-box">
        <div class="input-group">
          <label for="openInput3">הכרישים פעילים יותר או פחות בלילה?</label>
          <input type="text" id="openInput3" placeholder="המתינו לסיום הסטופר..." disabled />
        </div>
        <button class="btn btn-gold" id="submitOpenBtn3" onclick="submitStation3()" disabled>${pinchasMiniBadge()} שליחת תשובה לפנחס</button>
      </div>
    `;
  }

  if (num === 4) {
    return `
      <div class="camera-box">
        <h3 style="font-size:1.08rem;color:var(--ocean-deep);margin-bottom:6px;">📸 שלב 1: צלמו את האקווריום!</h3>
        <input type="file" id="camInput4" accept="image/*" capture="environment" class="hidden" onchange="verifyAquaticPhoto(event, 4)" />
        <button class="btn btn-primary" onclick="document.getElementById('camInput4').click()">📷 פתיחת מצלמה וצילום</button>
        <div class="photo-preview-wrap" id="photoWrap4">
          <img id="photoImg4" alt="תצוגת הכנרת" />
          <div class="photo-verified-tag">✅ התמונה אומתה בהצלחה!</div>
        </div>
      </div>
      <div class="input-group">
        <label for="openInput4">❓ שלב 2: איזו תצוגה זו?</label>
        <input type="text" id="openInput4" placeholder="הקלידו את שם התצוגה..." />
      </div>
      <button class="btn btn-gold" onclick="submitStation4()">${pinchasMiniBadge()} שליחת התמונה והתשובה לפנחס ✅</button>
    `;
  }

  if (num === 5) {
    return `
      <div class="camera-box">
        <h3 style="font-size:1.08rem;color:var(--ocean-deep);margin-bottom:6px;">🎥 יש לצלם סרטון של לפחות 20 שניות!</h3>
        <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:12px;">פתחו את המצלמה במצב וידאו וצלמו את הדגים במשך 20 שניות לפחות.</p>
        <input type="file" id="vidInput5" accept="video/*" capture="environment" class="hidden" onchange="verifyStation5Video(event)" />
        <button class="btn btn-primary" onclick="document.getElementById('vidInput5').click()">🎥 פתיחת מצלמת וידאו (מינימום 20 שניות)</button>
        <div class="photo-preview-wrap" id="vidWrap5">
          <video id="vidPreview5" controls playsinline></video>
          <div class="photo-verified-tag" id="vidTag5">✅ הסרטון אומת!</div>
        </div>
      </div>
      <button class="btn btn-gold hidden" id="nextBtn5" onclick="advanceStation(6)">${pinchasMiniBadge()} שליחת הסרטון לפנחס והמשך לתחנה 6 🦈</button>
    `;
  }

  if (num === 7) {
    return `
      <div class="stopwatch-card">
        <div class="pulse-instruction">🐠 ספרו כמה דגים מסתתרים בשונית!</div>
        <div class="timer-digits" id="timerDigits7">00:30</div>
        <div class="timer-sub" id="timerSub7">השאלה תיפתח למענה בסיום 30 השניות</div>
      </div>
      <div id="qLockWrap7" class="locked-question-box">
        <div class="input-group">
          <label for="openInput7">כמה דגים מצאתם?</label>
          <input type="text" id="openInput7" placeholder="המתינו לסיום הסטופר..." disabled />
        </div>
        <button class="btn btn-gold" id="submitOpenBtn7" onclick="submitStation7()" disabled>${pinchasMiniBadge()} שליחת תשובה לפנחס</button>
      </div>
    `;
  }

  if (num === 8) {
    return `
      <div class="camera-box">
        <h3 style="font-size:1.08rem;color:var(--ocean-deep);margin-bottom:6px;">📸 שלב 1: צלמו את תצוגת האלמוגים!</h3>
        <input type="file" id="camInput8" accept="image/*" capture="environment" class="hidden" onchange="verifyAquaticPhoto(event, 8)" />
        <button class="btn btn-primary" onclick="document.getElementById('camInput8').click()">📷 פתיחת מצלמה לצילום האלמוגים</button>
        <div class="photo-preview-wrap" id="photoWrap8">
          <img id="photoImg8" alt="תצוגת אלמוגים" />
          <div class="photo-verified-tag">✅ התמונה אומתה בהצלחה!</div>
        </div>
      </div>
      <h3 style="font-size:1.06rem;color:var(--ocean-mid);margin-bottom:10px;">❓ שלב 2: מי מהבאים הוא בעל חיים?</h3>
      <div class="options-list" id="mcqList8">
        <button class="option-btn" onclick="selectMcq(this, 8, false)">חסה</button>
        <button class="option-btn" onclick="selectMcq(this, 8, false)">מספריים</button>
        <button class="option-btn" onclick="selectMcq(this, 8, true)">אלמוג</button>
        <button class="option-btn" onclick="selectMcq(this, 8, false)">משרוקית</button>
      </div>
      <button class="btn btn-gold" onclick="submitStation8()">${pinchasMiniBadge()} שליחת התמונה והתשובה לפנחס ✅</button>
    `;
  }

  if (num === 9) {
    return `
      <div class="uv-callout-box">
        🔦 <strong>משימת סיום:</strong> האירו עם הפנסים שקיבלתם על תצוגת האלמוגים וצפו בזוהר המיוחד!
      </div>
      <button class="btn btn-gold" onclick="advanceStation(10)">${pinchasMiniBadge()} סיימנו להאיר! לסיום המירוץ 🏆</button>
    `;
  }

  return '';
}

// Strict Aquatic Image Verification: allows dark/blue/deep aquarium photos, rejects bright room/wall photos
function verifyAquaticPhoto(event, stationNum) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement('canvas');
      canvas.width = 240;
      canvas.height = Math.max(120, Math.round((img.height / img.width) * 240));
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

      let totalBrightness = 0;
      let aquaticPixels = 0;
      let brightWarmPixels = 0;
      let pixelCount = 0;

      for (let i = 0; i < data.length; i += 16) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const brightness = (r + g + b) / 3;
        totalBrightness += brightness;
        pixelCount++;

        // Deep dark tank OR blue/cyan water tones
        const isDarkTank = brightness < 85;
        const isBlueWater = (b > r + 8) && (b >= g - 12) && brightness < 185;
        if (isDarkTank || isBlueWater) {
          aquaticPixels++;
        }

        // Bright white/yellowish indoor walls or lights
        if (brightness > 175 && r >= b - 5) {
          brightWarmPixels++;
        }
      }

      const avgBrightness = totalBrightness / pixelCount;
      const aquaticRatio = aquaticPixels / pixelCount;
      const brightWarmRatio = brightWarmPixels / pixelCount;

      if (avgBrightness > 165 || brightWarmRatio > 0.35 || aquaticRatio < 0.38) {
        showMissionError('התמונה מוארת מדי או לא נראית כמו תצוגת אקווריום (מים/חשוך/כחול). כוונו את המצלמה אל תוך האקווריום וצלמו שוב!');
        return;
      }

      hideMissionError();
      gameState['s' + stationNum + 'PhotoDone'] = true;
      document.getElementById('photoImg' + stationNum).src = e.target.result;
      document.getElementById('photoWrap' + stationNum).style.display = 'block';
      const nextBtn = document.getElementById('nextBtn' + stationNum);
      if (nextBtn) nextBtn.classList.remove('hidden');
      saveState();
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function selectMcq(btn, stationNum, isCorrect) {
  document.querySelectorAll('#mcqList' + stationNum + ' .option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  gameState['s' + stationNum + 'SelectedCorrect'] = isCorrect;
  hideMissionError();
}

function submitStation1() {
  if (!gameState.s1PhotoDone) {
    showMissionError('יש לצלם תחילה את דגי השושנון!');
    return;
  }
  if (gameState.s1SelectedCorrect === null) {
    showMissionError('אנא בחרו תשובה לשאלה!');
    return;
  }
  if (!gameState.s1SelectedCorrect) {
    showMissionError('לא בדיוק... נסו להיזכר בסרטון ולבחור שוב!');
    return;
  }
  advanceStation(2);
}

function initStationStopwatch(num, seconds) {
  const key = 's' + num + 'TimerEnd';
  if (!gameState[key]) {
    gameState[key] = Date.now() + seconds * 1000;
    saveState();
  }
  clearInterval(activeTimers[num]);
  const tick = () => {
    const rem = gameState[key] - Date.now();
    const digitsEl = document.getElementById('timerDigits' + num);
    const subEl = document.getElementById('timerSub' + num);
    if (!digitsEl) { clearInterval(activeTimers[num]); return; }
    if (rem <= 0) {
      clearInterval(activeTimers[num]);
      digitsEl.textContent = '00:00';
      if (subEl) subEl.textContent = 'הזמן הסתיים! כעת ניתן לענות על השאלה';
      unlockStopwatchQuestion(num);
      return;
    }
    const sec = Math.ceil(rem / 1000);
    digitsEl.textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
  };
  tick();
  activeTimers[num] = setInterval(tick, 250);
}

function unlockStopwatchQuestion(num) {
  const wrap = document.getElementById('qLockWrap' + num);
  const inp = document.getElementById('openInput' + num);
  const btn = document.getElementById('submitOpenBtn' + num);
  if (wrap) wrap.classList.add('unlocked');
  if (inp) { inp.disabled = false; inp.placeholder = 'הקלידו את תשובתכם כאן...'; }
  if (btn) btn.disabled = false;
}

function submitStation3() {
  const val = (document.getElementById('openInput3').value || '').trim().replace(/[.!?,״"']/g, '').replace(/\s+/g, ' ');
  if (['פעילים יותר', 'יותר פעילים', 'יותר'].includes(val)) {
    advanceStation(4);
  } else {
    showMissionError('נסו שנית!');
  }
}

function submitStation4() {
  if (!gameState.s4PhotoDone) {
    showMissionError('יש לצלם תחילה את האקווריום!');
    return;
  }
  const val = (document.getElementById('openInput4').value || '').trim().replace(/[.!?,״"']/g, '').replace(/\s+/g, ' ');
  if (['כנרת', 'הכנרת', 'ים הכנרת', 'כינרת', 'הכינרת', 'ים הכינרת'].includes(val)) {
    advanceStation(5);
  } else {
    showMissionError('נסו שוב!');
  }
}

function verifyStation5Video(event) {
  const file = event.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  const vid = document.getElementById('vidPreview5');
  vid.onloadedmetadata = function() {
    if (vid.duration && vid.duration < 19.5) {
      showMissionError('הסרטון קצר מדי (' + Math.round(vid.duration) + ' שניות). יש לצלם סרטון של לפחות 20 שניות!');
      document.getElementById('vidWrap5').style.display = 'none';
      document.getElementById('nextBtn5').classList.add('hidden');
      return;
    }
    hideMissionError();
    gameState.s5VideoDone = true;
    document.getElementById('vidWrap5').style.display = 'block';
    document.getElementById('vidTag5').textContent = '✅ הסרטון אומת (' + Math.round(vid.duration) + ' שניות)!';
    document.getElementById('nextBtn5').classList.remove('hidden');
    saveState();
  };
  vid.src = url;
}

function isHebrewOrDigitNumber(raw) {
  const cleaned = raw.trim().replace(/[.!?,״"'()-]/g, '').replace(/\s+/g, ' ');
  if (!cleaned) return false;
  if (/^\d+$/.test(cleaned)) return true;

  const numberWords = [
    'אפס', 'אחד', 'אחת', 'שניים', 'שתיים', 'שני', 'שתי', 'שלושה', 'שלוש',
    'ארבעה', 'ארבע', 'חמישה', 'חמש', 'שישה', 'שש', 'שבעה', 'שבע',
    'שמונה', 'תשעה', 'תשע', 'עשרה', 'עשר',
    'אחד עשר', 'אחת עשרה', 'שנים עשר', 'שתים עשרה', 'שלושה עשר', 'שלוש עשרה',
    'ארבעה עשר', 'ארבע עשרה', 'חמישה עשר', 'חמש עשרה', 'שישה עשר', 'שש עשרה',
    'שבעה עשר', 'שבע עשרה', 'שמונה עשר', 'שמונה עשרה', 'תשעה עשר', 'תשע עשרה',
    'עשרים', 'שלושים', 'ארבעים', 'חמישים', 'שישים', 'שבעים', 'שמונים', 'תשעים', 'מאה'
  ];

  if (numberWords.includes(cleaned)) return true;
  const parts = cleaned.split(/\s+/).map(w => w.replace(/^ו/, ''));
  return parts.length > 0 && parts.every(p => numberWords.includes(p));
}

function submitStation7() {
  const raw = document.getElementById('openInput7').value || '';
  if (isHebrewOrDigitNumber(raw)) {
    advanceStation(8);
  } else {
    showMissionError('כתבו את מספר הדגים!');
  }
}

function submitStation8() {
  if (!gameState.s8PhotoDone) {
    showMissionError('יש לצלם תחילה את תצוגת האלמוגים!');
    return;
  }
  if (gameState.s8SelectedCorrect === null) {
    showMissionError('אנא בחרו תשובה לשאלה!');
    return;
  }
  if (!gameState.s8SelectedCorrect) {
    showMissionError('לא בדיוק... נסו שוב!');
    return;
  }
  advanceStation(9);
}

function advanceStation(nextStep) {
  hideMissionError();
  gameState.step = nextStep;
  saveState();
  renderApp();
  syncWithSheet(true);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showMissionError(msg) {
  const el = document.getElementById('missionError');
  if (el) { el.textContent = msg; el.style.display = 'block'; }
}

function hideMissionError() {
  const el = document.getElementById('missionError');
  if (el) el.style.display = 'none';
}

function clearAllTimers() {
  Object.keys(activeTimers).forEach(k => clearInterval(activeTimers[k]));
}

// Hidden Reset with Confirmation Modal
function openHiddenResetConfirm() {
  document.getElementById('resetConfirmOverlay').classList.remove('hidden');
}

function closeResetConfirm() {
  document.getElementById('resetConfirmOverlay').classList.add('hidden');
}

function confirmResetYes() {
  clearAllTimers();
  pauseAllPlayers();
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}

// Admin Panel (5 taps on logo -> 1919)
function handleLogoTap() {
  logoTapCount++;
  clearTimeout(logoTapTimer);
  logoTapTimer = setTimeout(() => { logoTapCount = 0; }, 1800);
  if (logoTapCount >= 5) {
    logoTapCount = 0;
    document.getElementById('adminModalOverlay').classList.remove('hidden');
    if (isAdminMode) {
      document.getElementById('adminLoginView').classList.add('hidden');
      document.getElementById('adminControlsView').classList.remove('hidden');
      syncWithSheet(false);
    } else {
      document.getElementById('adminLoginView').classList.remove('hidden');
      document.getElementById('adminControlsView').classList.add('hidden');
      document.getElementById('adminCodeInput').value = '';
      document.getElementById('adminError').style.display = 'none';
    }
  }
}

function verifyAdminCode() {
  if (document.getElementById('adminCodeInput').value.trim() === ADMIN_PIN) {
    isAdminMode = true;
    for (let i = 1; i <= 9; i++) gameState.videoDone[i] = true;
    saveState();
    document.getElementById('adminLoginView').classList.add('hidden');
    document.getElementById('adminControlsView').classList.remove('hidden');
    syncWithSheet(false);
    if (gameState.step >= 1 && gameState.step <= 9) {
      unlockStationVideo(gameState.step);
    }
  } else {
    document.getElementById('adminError').style.display = 'block';
  }
}

function closeAdminModal() {
  document.getElementById('adminModalOverlay').classList.add('hidden');
}

function adminJump(stepNum) {
  if (!gameState.teamName) gameState.teamName = 'צוות בדיקה';
  gameState.step = stepNum;
  saveState();
  renderApp();
  closeAdminModal();
}

function adminUnlockCurrent() {
  const s = gameState.step;
  if (s >= 1 && s <= 9) {
    unlockStationVideo(s);
    if (s === 3 || s === 7) {
      gameState['s' + s + 'TimerEnd'] = Date.now() - 1000;
      initStationStopwatch(s, 1);
    }
  }
  saveState();
  closeAdminModal();
}

async function adminResetAllSheets() {
  if (!SHEET_URL) return;
  try {
    await fetch(SHEET_URL + '?action=resetAll');
    syncWithSheet(false);
  } catch (e) {}
}

// Full-Screen Fireworks Canvas
function startFullScreenFireworks() {
  const canvas = document.getElementById('fullFireworksCanvas');
  if (!canvas) return;
  canvas.classList.remove('hidden');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const colors = ['#ffb703', '#00b4d8', '#ff4d6d', '#80ed99', '#c77dff', '#ffffff'];

  function spawnBurst() {
    const cx = Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
    const cy = Math.random() * canvas.height * 0.55 + canvas.height * 0.1;
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 42; i++) {
      const angle = (Math.PI * 2 * i) / 42;
      const speed = Math.random() * 4.5 + 1.8;
      particles.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: color,
        size: Math.random() * 3 + 2
      });
    }
  }

  let frame = 0;
  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (frame % 32 === 0) spawnBurst();
    frame++;

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.alpha -= 0.015;
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    particles = particles.filter(p => p.alpha > 0);
    fireworksAnimId = requestAnimationFrame(loop);
  }
  spawnBurst();
  loop();
}

function stopFireworks() {
  if (fireworksAnimId) cancelAnimationFrame(fireworksAnimId);
  const canvas = document.getElementById('fullFireworksCanvas');
  if (canvas) canvas.classList.add('hidden');
}

(function loadYouTubeAPI() {
  const tag = document.createElement('script');
  tag.src = 'https://www.' + 'youtube.com' + '/iframe_api';
  document.head.appendChild(tag);
})();

initAmbientEffects();
loadState();

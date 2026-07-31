/* ===== 工作台 App 主逻辑 ===== */

const STORAGE_KEY = 'workbuddy_app_data_v1';
const TODAY_STR = '2026-07-31';

// 全局状态
const state = {
  currentModule: 'fitness',
  newsFilter: 'all',
  accountTab: 'today',
  hksiReading: 1,   // HKSI 当前章节 id
  hksiDone: [],     // 已完成章节
  data: {},         // 持久化数据
};

/* ---- 持久化数据管理 ---- */
function loadState() {
  // 默认结构（含全部字段，防止旧版本数据缺字段）
  const defaults = {
    fitnessCheck: {},
    fitnessCheckIn: {},
    englishDone: {},
    englishWordCount: 0,
    englishDaysCount: 0,
    ipoProgress: 0,
    hksiProgress: 0,
    hksiDone: [],
    expressDay: 0,
    streak: 7,
    lastOpenDate: '',
    account: JSON.parse(JSON.stringify(ACCOUNT_INITIAL)),
  };
  let stored = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) stored = JSON.parse(raw) || {};
  } catch (e) { stored = {}; }
  // 兼容旧数据：补齐缺失字段
  return Object.assign({}, defaults, stored, {
    // 对嵌套对象也做兜底
    fitnessCheck: stored.fitnessCheck || {},
    fitnessCheckIn: stored.fitnessCheckIn || {},
    englishDone: stored.englishDone || {},
    hksiDone: Array.isArray(stored.hksiDone) ? stored.hksiDone : [],
    account: stored.account || defaults.account,
  });
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
  } catch (e) { /* ignore */ }
}

/* ---- 日期索引计算 ---- */
// 基础日：2026-07-31（周五）对应 Day 0，之后每 7 天循环一次
function getDayIndex() {
  const base = new Date('2026-07-31').getTime();
  const now = new Date();
  const diff = Math.floor((now.getTime() - base) / 86400000);
  return ((diff % 7) + 7) % 7;  // 保证 0-6
}

function formatDateCN(date) {
  const d = new Date(date);
  return `${d.getMonth() + 1} 月 ${d.getDate()} 日`;
}

/* ---- Toast 提示 ---- */
function showToast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1700);
}

/* ---- 顶部时间 ---- */
function updateStatusTime() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const el = document.getElementById('statusTime');
  if (el) el.textContent = `${h}:${m}`;
}
setInterval(updateStatusTime, 30000);
updateStatusTime();

/* ---- 渲染侧边导航 ---- */
function renderSidebar() {
  const list = document.getElementById('navList');
  list.innerHTML = NAV_ITEMS.map(item => `
    <div class="nav-item ${item.id === state.currentModule ? 'active' : ''}" data-id="${item.id}">
      <div class="nav-icon">${ICONS[item.icon] || ''}</div>
      <div>${item.name}</div>
    </div>
  `).join('');

  list.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', () => {
      state.currentModule = el.dataset.id;
      renderSidebar();
      renderContent();
    });
  });

  // 侧边栏顶部名称改为 winter 工作台
  const nameEl = document.querySelector('.profile-name');
  if (nameEl) nameEl.textContent = APP_NAME;
  const subEl = document.querySelector('.profile-sub');
  if (subEl) subEl.textContent = 'Winter Daily';

  const streakEl = document.getElementById('streakText');
  if (streakEl) streakEl.textContent = `已坚持 ${state.data.streak} 天`;
}

/* ---- 顶部导航栏 ---- */
function updateTopBar() {
  const titles = {
    fitness: '健身塑形',
    english: '英语学习',
    ipo: '港股 IPO',
    hksi: '证券期货',
    express: '沟通能力',
    news: '当日新闻',
    account: '我的账户',
  };
  document.getElementById('topTitle').textContent = titles[state.currentModule] || '工作台';
  document.getElementById('topBack').style.display = 'none';  // 竖屏窄，隐藏返回
  document.getElementById('topRight').innerHTML = '';
}

/* ===== 主内容分发 ===== */
function renderContent() {
  updateTopBar();
  const content = document.getElementById('content');
  content.innerHTML = '';
  switch (state.currentModule) {
    case 'fitness': renderFitness(content); break;
    case 'english': renderEnglish(content); break;
    case 'ipo': renderIPO(content); break;
    case 'hksi': renderHKSI(content); break;
    case 'express': renderExpress(content); break;
    case 'news': renderNews(content); break;
    case 'account': renderAccount(content); break;
  }
  // 重启 slideIn 动画
  content.style.animation = 'none';
  void content.offsetWidth;
  content.style.animation = '';
}

/* =========================================================
 * 1. 健身塑形模块
 * ========================================================= */
function renderFitness(container) {
  const dayIdx = getDayIndex();
  const plan = FITNESS_PLANS[dayIdx];
  const todayKey = TODAY_STR;
  if (!state.data.fitnessCheck[todayKey]) state.data.fitnessCheck[todayKey] = {};

  let html = `
    <div class="hero-banner">
      <div class="date-row">
        <span>${plan.day} · ${plan.date}</span>
        <span>${formatDateCN(TODAY_STR)}</span>
      </div>
      <div class="date">${plan.totalKcal} kcal</div>
      <div style="font-size:12px;opacity:.9">${plan.summary}</div>
      <div class="summary">
        <div class="summary-item"><div class="label">蛋白质</div><div class="val">${calcMacro(plan, 'P')}</div></div>
        <div class="summary-item"><div class="label">碳水</div><div class="val">${calcMacro(plan, 'C')}</div></div>
        <div class="summary-item"><div class="label">脂肪</div><div class="val">${calcMacro(plan, 'F')}</div></div>
      </div>
    </div>
  `;

  html += `<div class="section-title">今日三餐 <span class="badge">${plan.meals.length} 餐</span></div>`;
  plan.meals.forEach(meal => {
    const checked = state.data.fitnessCheck[todayKey][meal.type];
    html += `
      <div class="meal-card">
        <div class="meal-icon" style="background:${meal.color}">${meal.icon}</div>
        <div class="meal-info">
          <div class="meal-name">${meal.type} · ${meal.name}</div>
          <div class="meal-detail">${meal.items}</div>
          <div class="meal-meta">
            <span class="pill">${meal.kcal} kcal</span>
            <span class="pill">${meal.ratio}</span>
          </div>
        </div>
        <div class="meal-check ${checked ? 'done' : ''}" data-meal="${meal.type}">${checked ? '✓' : ''}</div>
      </div>
    `;
  });

  const allDone = plan.meals.every(m => state.data.fitnessCheck[todayKey][m.type]);
      html += `
    <div class="checkin-bar">
      <div class="icon" style="color:#e85d3a;font-weight:700;font-size:20px">⚡</div>
      <div class="text">${allDone ? '今日饮食全部完成，太棒了！' : '完成全部三餐打卡获取连续记录'}</div>
      <button class="btn ${allDone ? 'done' : ''}" id="fitnessCheckIn">${allDone ? '已打卡' : '一键打卡'}</button>
    </div>
  `;

  container.innerHTML = html;

  // 绑定打卡
  container.querySelectorAll('.meal-check').forEach(el => {
    el.addEventListener('click', () => {
      const meal = el.dataset.meal;
      const checks = state.data.fitnessCheck[todayKey];
      checks[meal] = !checks[meal];
      saveState();
      renderFitness(container);
    });
  });

  const checkInBtn = document.getElementById('fitnessCheckIn');
  if (checkInBtn) {
    checkInBtn.addEventListener('click', () => {
      const checks = state.data.fitnessCheck[todayKey];
      plan.meals.forEach(m => { checks[m.type] = true; });
      state.data.fitnessCheckIn[todayKey] = true;
      state.data.streak += 1;
      saveState();
      showToast('打卡成功，连续坚持 +' + state.data.streak + ' 天');
      renderFitness(container);
      renderSidebar();
    });
  }
}

function calcMacro(plan, macro) {
  let total = 0;
  plan.meals.forEach(m => {
    const match = m.ratio.match(new RegExp(`${macro}\\s*(\\d+)g`, 'i'));
    if (match) total += parseInt(match[1], 10);
  });
  return total + 'g';
}

/* =========================================================
 * 2. 英语学习模块
 * ========================================================= */
function renderEnglish(container) {
  const dayIdx = getDayIndex();
  const day = ENGLISH_DAYS[dayIdx];

  let html = `
    <div class="stats-row">
      <div class="stat-card">
        <div class="num">${state.data.englishDaysCount}</div>
        <div class="label">累计学习天数</div>
        <div class="corner">Day ${dayIdx + 1}</div>
      </div>
      <div class="stat-card">
        <div class="num">${state.data.englishWordCount}</div>
        <div class="label">累计学习单词</div>
        <div class="corner">+${day.words.length}</div>
      </div>
    </div>
    <div class="section-title">当日新词 <span class="badge">${day.words.length} 个</span></div>
  `;

  day.words.forEach(w => {
    html += `
      <div class="word-card">
        <div class="word-row">
          <div class="word-head">
            <div class="word-icon"></div>
            <div>
              <div class="word-title">${w.word}</div>
              <div class="word-phonetic">${w.phon}</div>
            </div>
          </div>
          <div class="word-fav">★</div>
        </div>
        <div class="word-pos">${w.pos}</div>
        <div class="word-trans">${w.trans}</div>
        <div style="margin-top:6px;font-size:12px;color:#777;line-height:1.6">
          <span style="color:var(--primary);font-weight:600">例句：</span>${w.ex}
        </div>
        <div class="word-actions">
          <button class="btn btn-read" data-word="${w.word}">发音</button>
          <button class="btn btn-follow" data-word="${w.word}">跟读</button>
        </div>
      </div>
    `;
  });

  html += `
    <div class="section-title">基础语法点</div>
    <div class="grammar-card">
      <div class="g-title">${day.grammar.title}</div>
      <div class="g-content">${day.grammar.content}</div>
    </div>
    <div class="section-title">跟读练习句</div>
  `;
  day.follow.forEach((s, i) => {
    html += `
      <div class="word-card" style="display:flex;align-items:center;gap:10px;padding:10px 12px">
        <div class="word-icon" style="background:#cdebd6">${i + 1}</div>
        <div style="flex:1;font-size:13px;color:var(--text-1);font-weight:500">${s}</div>
        <button class="btn btn-read" data-sentence="${s}">▶</button>
      </div>
    `;
  });

  // 完成学习按钮
  const doneToday = state.data.englishDone[dayIdx];
  html += `
    <div class="checkin-bar">
      <div class="icon" style="color:#3a7d4a;font-size:20px;font-weight:700">✓</div>
      <div class="text">${doneToday ? '今日内容已学习' : '完成今日学习以累计数据'}</div>
      <button class="btn ${doneToday ? 'done' : ''}" id="englishDone">${doneToday ? '已完成' : '完成学习'}</button>
    </div>
  `;

  container.innerHTML = html;

  container.querySelectorAll('[data-word]').forEach(el => {
    el.addEventListener('click', () => {
      const word = el.dataset.word;
      speak(word);
    });
  });
  container.querySelectorAll('[data-sentence]').forEach(el => {
    el.addEventListener('click', () => {
      speak(el.dataset.sentence);
    });
  });

  const doneBtn = document.getElementById('englishDone');
  if (doneBtn) {
    doneBtn.addEventListener('click', () => {
      if (state.data.englishDone[dayIdx]) {
        showToast('今日已完成学习');
        return;
      }
      state.data.englishDone[dayIdx] = true;
      state.data.englishDaysCount += 1;
      state.data.englishWordCount += day.words.length;
      saveState();
      showToast('学习数据已累计');
      renderEnglish(container);
    });
  }
}

// 使用浏览器内置语音合成
function speak(text) {
  if (!window.speechSynthesis) {
    showToast('设备暂不支持语音播放');
    return;
  }
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-US';
  utter.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

/* =========================================================
 * 3. 港股 IPO 模块
 * ========================================================= */
function renderIPO(container) {
  const dayIdx = getDayIndex();
  const ch = IPO_CHAPTERS[dayIdx];

  let html = `
    <div class="chapter-banner">
      <div class="ch-num">${ch.ch} / 共 7 节</div>
      <div class="ch-title">${ch.title}</div>
      <div class="ch-meta">
        <span>知识 ${ch.points.length} 个</span>
        <span>✅ 已完成 ${state.data.ipoProgress + 1}/7</span>
      </div>
      <div class="progress"><div class="progress-bar" style="width:${((state.data.ipoProgress + 1) / 7 * 100).toFixed(0)}%"></div></div>
    </div>
  `;

  ch.points.forEach(p => {
    html += `<div class="knowledge-card">
      <h4>${p.h}</h4>
      <ul>${p.items.map(i => `<li>${i}</li>`).join('')}</ul>
    </div>`;
  });

  html += `
    <div class="checkin-bar">
      <div class="icon" style="color:#c8a04a;font-size:20px;font-weight:700">★</div>
      <div class="text">已学完本节？点击标记进度</div>
      <button class="btn" id="ipoNext">下一节 →</button>
    </div>
  `;

  container.innerHTML = html;

  const nextBtn = document.getElementById('ipoNext');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      state.data.ipoProgress = (state.data.ipoProgress + 1) % 7;
      saveState();
      showToast('已记录学习进度');
      renderIPO(container);
    });
  }
}

/* =========================================================
 * 4. 证券期货学习（HKSI 卷一）
 * ========================================================= */
function renderHKSI(container) {
  const ch = HKSI_CHAPTERS.find(c => c.id === state.hksiReading) || HKSI_CHAPTERS[0];
  const idx = HKSI_CHAPTERS.findIndex(c => c.id === ch.id);
  const isDone = state.data.hksiDone.includes(ch.id);

  // 章节列表
  let html = `<div class="section-title">HKSI 卷一 学习路径 <span class="badge">${state.data.hksiDone.length}/${HKSI_CHAPTERS.length}</span></div>`;
  html += `<div class="hksi-chapter-list">`;
  HKSI_CHAPTERS.forEach((c, i) => {
    const cls = state.data.hksiDone.includes(c.id) ? 'done' :
                (c.id === state.hksiReading ? 'reading' : '');
    const status = state.data.hksiDone.includes(c.id) ? '✅ 已完成' :
                   (c.id === state.hksiReading ? '阅读中' : '待学习');
    html += `
      <div class="hksi-ch ${cls}" data-ch="${c.id}">
        <div class="ch-idx">${i + 1}</div>
        <div class="ch-info">
          <div class="ch-name">${c.title}</div>
          <div class="ch-sub">${c.sub}</div>
        </div>
        <div class="ch-status">${status}</div>
      </div>
    `;
  });
  html += `</div>`;

  // 阅读内容
  html += `<div class="section-title" style="margin-top:16px">章节阅读 <span class="badge">第 ${idx + 1} 章</span></div>`;
  html += `<div class="reading-content"><h3>${ch.title}</h3>${ch.reading}</div>`;

  // 习题
  html += `<div class="section-title">章节习题 <span class="badge">${ch.quiz.length} 题</span></div>`;
  ch.quiz.forEach((q, i) => {
    html += `<div class="quiz-card" data-q="${i}">
      <div class="q-num">第 ${i + 1} 题</div>
      <div class="q-title">${q.q}</div>
      <div class="q-options">`;
    q.options.forEach((opt, j) => {
      const letter = String.fromCharCode(65 + j);
      html += `<div class="opt" data-opt="${letter}" data-q="${i}"><span class="letter">${letter}.</span><span>${opt}</span></div>`;
    });
    html += `</div>
      <div class="answer" style="display:none">
        <div><span class="label">正确答案：</span><b>${q.answer}</b></div>
        <div class="explanation">解析：${q.explain}</div>
      </div>
    </div>`;
  });

  // 下一章按钮
  html += `
    <div class="checkin-bar">
      <div class="icon" style="color:#3a7d4a;font-size:20px;font-weight:700">✓</div>
      <div class="text">${isDone ? '本章已学习完成' : '阅读 + 习题完成后标记为已学'}</div>
      <button class="btn ${isDone ? 'done' : ''}" id="hksiDoneBtn">${isDone ? '已完成' : '标记完成'}</button>
    </div>
    <div style="display:flex;gap:8px;margin-top:8px">
      <button class="btn btn-read" style="flex:1;padding:8px" id="hksiPrev">← 上一章</button>
      <button class="btn btn-read" style="flex:1;padding:8px" id="hksiNext">下一章 →</button>
    </div>
  `;

  container.innerHTML = html;

  // 章节切换
  container.querySelectorAll('.hksi-ch').forEach(el => {
    el.addEventListener('click', () => {
      state.hksiReading = parseInt(el.dataset.ch, 10);
      renderHKSI(container);
      container.scrollTop = 0;
    });
  });

  // 习题作答
  container.querySelectorAll('.opt').forEach(el => {
    el.addEventListener('click', () => {
      const qIdx = parseInt(el.dataset.q, 10);
      const selected = el.dataset.opt;
      const q = ch.quiz[qIdx];
      const card = el.closest('.quiz-card');
      // 已作答则不再处理
      if (card.dataset.answered) return;
      card.dataset.answered = '1';
      card.querySelectorAll('.opt').forEach(o => {
        if (o.dataset.opt === q.answer) o.classList.add('correct');
        else if (o.dataset.opt === selected) o.classList.add('wrong');
      });
      card.querySelector('.answer').style.display = 'block';
    });
  });

  // 标记完成
  const doneBtn = document.getElementById('hksiDoneBtn');
  if (doneBtn) {
    doneBtn.addEventListener('click', () => {
      if (!state.data.hksiDone.includes(ch.id)) {
        state.data.hksiDone.push(ch.id);
        state.data.hksiProgress = state.data.hksiDone.length;
        saveState();
        showToast(`已标记第 ${idx + 1} 章完成`);
        renderHKSI(container);
      }
    });
  }

  // 上一章/下一章
  const prevBtn = document.getElementById('hksiPrev');
  const nextBtn = document.getElementById('hksiNext');
  if (prevBtn) prevBtn.addEventListener('click', () => {
    const prev = HKSI_CHAPTERS[(idx - 1 + HKSI_CHAPTERS.length) % HKSI_CHAPTERS.length];
    state.hksiReading = prev.id;
    renderHKSI(container);
    container.scrollTop = 0;
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    const next = HKSI_CHAPTERS[(idx + 1) % HKSI_CHAPTERS.length];
    state.hksiReading = next.id;
    renderHKSI(container);
    container.scrollTop = 0;
  });
}

/* =========================================================
 * 5. 沟通能力模块（双语精准表达思维训练）
 * ========================================================= */
function renderExpress(container) {
  const dayIdx = getDayIndex();
  const day = EXPRESS_DAYS[dayIdx];
  const fw = day.framework;

  // 顶部 banner
  let html = `
    <div class="chapter-banner" style="background:linear-gradient(135deg,#1f3a2e,#6fb98a)">
      <div class="ch-num">Day ${dayIdx + 1} · 双语精准表达</div>
      <div class="ch-title">今日思维训练</div>
      <div class="ch-meta">
        <span>框架 1</span>
        <span>替换 ${day.upgrades.length} 组</span>
        <span>演练 1</span>
      </div>
    </div>
  `;

  // ① 思维表达框架
  html += `<div class="section-title">表达逻辑框架 <span class="badge">每日 1 个</span></div>`;
  html += `
    <div class="card" style="border-left:3px solid var(--primary)">
      <div style="font-size:15px;font-weight:700;color:var(--primary-dark);margin-bottom:6px">${fw.name}</div>
      <div style="font-size:11px;color:var(--text-3);margin-bottom:10px">${fw.scene}</div>
      <div style="display:flex;gap:8px;margin-bottom:8px">
        <span class="label-tag">中</span>
        <div style="flex:1;font-size:13px;color:var(--text-2);line-height:1.7">${fw.cn}</div>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:10px">
        <span class="label-tag info">EN</span>
        <div style="flex:1;font-size:12px;color:#0c5460;line-height:1.7;font-style:italic">${fw.en}</div>
      </div>
      <div style="background:var(--primary-light);border-radius:8px;padding:10px;margin-top:6px">
        <div style="font-size:11px;color:var(--primary-dark);font-weight:600;margin-bottom:6px">范例对照</div>
        <div style="display:flex;gap:6px;margin-bottom:4px">
          <span class="label-tag">中</span>
          <div style="flex:1;font-size:12px;color:var(--text-1);line-height:1.6">${fw.exampleCn}</div>
        </div>
        <div style="display:flex;gap:6px">
          <span class="label-tag info">EN</span>
          <div style="flex:1;font-size:12px;color:#0c5460;line-height:1.6;font-style:italic">${fw.exampleEn}</div>
        </div>
      </div>
    </div>
  `;

  // ② 精准表达替换
  html += `<div class="section-title">精准表达替换 <span class="badge">${day.upgrades.length} 组</span></div>`;
  html += `<div style="font-size:11px;color:var(--text-3);margin:-6px 0 10px">平庸表述 → 高级精准表达 · 全部中英双语</div>`;
  day.upgrades.forEach((u, i) => {
    html += `
      <div class="card">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px">
          <span style="background:var(--primary);color:#fff;font-size:10px;font-weight:600;padding:2px 6px;border-radius:4px">${i + 1}</span>
          <span class="label-tag">${u.scene}</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr;gap:6px">
          <div style="background:#fce8e8;border-radius:8px;padding:8px 10px">
            <div style="font-size:10px;color:#c62828;margin-bottom:3px">平庸 · 中</div>
            <div style="font-size:12px;color:#666;line-height:1.5;text-decoration:line-through;text-decoration-color:#e57373">${u.plainCn}</div>
            <div style="font-size:10px;color:#c62828;margin:6px 0 3px">平庸 · EN</div>
            <div style="font-size:12px;color:#666;line-height:1.5;font-style:italic;text-decoration:line-through;text-decoration-color:#e57373">${u.plainEn}</div>
          </div>
          <div style="background:#e8f5ec;border-radius:8px;padding:8px 10px">
            <div style="font-size:10px;color:var(--primary-dark);margin-bottom:3px">精准 · 中</div>
            <div style="font-size:12px;color:var(--text-1);line-height:1.6;font-weight:600">${u.proCn}</div>
            <div style="font-size:10px;color:var(--primary-dark);margin:6px 0 3px">精准 · EN</div>
            <div style="font-size:12px;color:#0c5460;line-height:1.6;font-style:italic;font-weight:600">${u.proEn}</div>
          </div>
        </div>
      </div>
    `;
  });

  // ③ 每日表达演练
  html += `<div class="section-title">每日表达演练 <span class="badge">1 题</span></div>`;
  const p = day.practice;
  html += `
    <div class="framework-card">
      <div class="f-title" style="color:#f7d27a">话题：${p.topic}</div>
      <div style="font-size:12px;color:#d8e8db;margin-bottom:10px;line-height:1.6">${p.structureCn}</div>
      <div style="font-size:11px;color:#9bb5a5;margin-bottom:10px;font-style:italic">${p.structureEn}</div>
      <div style="border-top:1px solid rgba(255,255,255,.1);padding-top:10px">
        <div style="font-size:11px;color:#f7d27a;font-weight:600;margin-bottom:6px">参考范本</div>
        <div style="display:flex;gap:6px;margin-bottom:6px">
          <span style="background:rgba(247,210,122,.2);color:#f7d27a;font-size:10px;padding:1px 5px;border-radius:3px;flex-shrink:0">中</span>
          <div style="flex:1;font-size:12px;color:#d8e8db;line-height:1.7">${p.refCn}</div>
        </div>
        <div style="display:flex;gap:6px">
          <span style="background:rgba(247,210,122,.2);color:#f7d27a;font-size:10px;padding:1px 5px;border-radius:3px;flex-shrink:0">EN</span>
          <div style="flex:1;font-size:12px;color:#9bb5a5;line-height:1.7;font-style:italic">${p.refEn}</div>
        </div>
      </div>
    </div>
    <div class="practice-tip">训练"先想透、再说清"的思维习惯：先按结构在脑中默想 60 秒，再开口或动笔完成表达，最后对照范本查漏。</div>
  `;

  container.innerHTML = html;
}

/* =========================================================
 * 6. 当日新闻模块
 * ========================================================= */
function renderNews(container) {
  let html = `<div class="chapter-banner" style="background:linear-gradient(135deg,#1f3a2e,#3a6452)">
    <div class="ch-num">${formatDateCN(TODAY_STR)} · 盘后市场</div>
    <div class="ch-title">今日财经要闻</div>
    <div class="ch-meta">
      <span>共 ${NEWS_ITEMS.length} 条</span>
      <span>四大维度</span>
    </div>
  </div>`;

  // 分类筛选
  html += `<div class="news-tag-row">`;
  NEWS_CATEGORIES.forEach(c => {
    html += `<div class="news-tag ${state.newsFilter === c.id ? 'active' : ''}" data-cat="${c.id}">${c.name}</div>`;
  });
  html += `</div>`;

  // 新闻列表
  const items = state.newsFilter === 'all'
    ? NEWS_ITEMS
    : NEWS_ITEMS.filter(n => n.cat === state.newsFilter);

  if (items.length === 0) {
    html += `<div style="text-align:center;color:var(--text-3);padding:40px 0;font-size:13px">该分类暂无新闻</div>`;
  } else {
    items.forEach(n => {
      const cat = NEWS_CATEGORIES.find(c => c.id === n.cat);
      html += `
        <div class="news-card">
          <div class="news-icon">${n.icon}</div>
          <div class="news-body">
            <div class="news-meta">
              <span class="news-cat">${cat ? cat.name : n.cat}</span>
              <span class="news-time">${n.time}</span>
            </div>
            <div class="news-title">${n.title}</div>
            <div class="news-impact ${n.tone}">${n.impact}</div>
          </div>
        </div>
      `;
    });
  }

  container.innerHTML = html;

  container.querySelectorAll('.news-tag').forEach(el => {
    el.addEventListener('click', () => {
      state.newsFilter = el.dataset.cat;
      renderNews(container);
    });
  });
}

/* =========================================================
 * 7. 我的账户模块
 * ========================================================= */
function renderAccount(container) {
  const acc = state.data.account;

  // 计算累计
  const totalIncome = acc.records.filter(r => r.type === 'income').reduce((s, r) => s + r.amount, 0);
  const totalExpense = acc.records.filter(r => r.type === 'expense').reduce((s, r) => s + r.amount, 0);
  const balance = totalIncome - totalExpense;

  let html = `
    <div class="account-balance">
      <div class="ab-label">当前结余</div>
      <div class="ab-num">¥ ${balance.toLocaleString()}</div>
      <div class="ab-row">
        <div class="item">
          <div class="l">累计存入</div>
          <div class="v">¥ ${totalIncome.toLocaleString()}</div>
        </div>
        <div class="item">
          <div class="l">累计支出</div>
          <div class="v">¥ ${totalExpense.toLocaleString()}</div>
        </div>
      </div>
    </div>
  `;

  // Tab 切换
  html += `
    <div class="tab-bar">
      <div class="tab ${state.accountTab === 'today' ? 'active' : ''}" data-tab="today">今日录入</div>
      <div class="tab ${state.accountTab === 'week' ? 'active' : ''}" data-tab="week">本周汇总</div>
      <div class="tab ${state.accountTab === 'month' ? 'active' : ''}" data-tab="month">本月汇总</div>
      <div class="tab ${state.accountTab === 'history' ? 'active' : ''}" data-tab="history">历史记录</div>
    </div>
  `;

  if (state.accountTab === 'today') {
    html += `
      <div class="input-group">
        <div class="section-title" style="margin:0 0 8px">今日存入</div>
        <div class="input-row">
          <div class="lbl">金额</div>
          <input type="number" id="incomeAmount" placeholder="0.00" />
        </div>
        <div class="input-row">
          <div class="lbl">来源</div>
          <input type="text" id="incomeName" placeholder="如：工资 / 副业" />
        </div>
        <button class="submit-btn" id="addIncome">记录存入</button>
      </div>
      <div class="input-group">
        <div class="section-title" style="margin:0 0 8px">今日开支</div>
        <div class="input-row">
          <div class="lbl">金额</div>
          <input type="number" id="expenseAmount" placeholder="0.00" />
        </div>
        <div class="input-row">
          <div class="lbl">用途</div>
          <input type="text" id="expenseName" placeholder="如：午餐 / 交通" />
        </div>
        <button class="submit-btn" id="addExpense">记录开支</button>
      </div>
    `;
  } else if (state.accountTab === 'week' || state.accountTab === 'month') {
    const isWeek = state.accountTab === 'week';
    const period = isWeek ? 7 : 30;
    const now = new Date(TODAY_STR);
    const start = new Date(now.getTime() - (period - 1) * 86400000);
    const startStr = start.toISOString().slice(0, 10);
    const records = acc.records.filter(r => r.date >= startStr && r.date <= TODAY_STR);
    const income = records.filter(r => r.type === 'income').reduce((s, r) => s + r.amount, 0);
    const expense = records.filter(r => r.type === 'expense').reduce((s, r) => s + r.amount, 0);

    html += `
      <div class="summary-grid">
        <div class="summary-card">
          <div class="l">${isWeek ? '本周' : '本月'}存入</div>
          <div class="v" style="color:var(--primary)">¥ ${income.toLocaleString()}</div>
        </div>
        <div class="summary-card">
          <div class="l">${isWeek ? '本周' : '本月'}支出</div>
          <div class="v" style="color:#e57373">¥ ${expense.toLocaleString()}</div>
        </div>
      </div>
      <div class="summary-card" style="margin-bottom:10px">
        <div class="l">${isWeek ? '本周' : '本月'}结余</div>
        <div class="v">¥ ${(income - expense).toLocaleString()}</div>
        <div class="delta">记录数：${records.length} 条</div>
      </div>
      <div class="section-title">收支明细</div>
      <div class="record-list">
        ${records.length === 0 ? '<div style="text-align:center;color:var(--text-3);padding:20px;font-size:12px">暂无记录</div>' :
          records.map(r => `
            <div class="record-item">
              <div class="record-dot ${r.type}"></div>
              <div class="record-info">
                <div class="r-name">${r.name}</div>
                <div class="r-date">${r.date}</div>
              </div>
              <div class="record-amount ${r.type}">${r.type === 'income' ? '+' : '-'}¥${r.amount.toLocaleString()}</div>
            </div>
          `).join('')}
      </div>
    `;
  } else if (state.accountTab === 'history') {
    const records = [...acc.records].sort((a, b) => b.date.localeCompare(a.date));
    html += `<div class="section-title">全部收支记录 <span class="badge">${records.length} 条</span></div>`;
    html += `<div class="record-list">`;
    if (records.length === 0) {
      html += `<div style="text-align:center;color:var(--text-3);padding:20px;font-size:12px">暂无历史记录</div>`;
    } else {
      records.forEach(r => {
        html += `
          <div class="record-item">
            <div class="record-dot ${r.type}"></div>
            <div class="record-info">
              <div class="r-name">${r.name}</div>
              <div class="r-date">${r.date}</div>
            </div>
            <div class="record-amount ${r.type}">${r.type === 'income' ? '+' : '-'}¥${r.amount.toLocaleString()}</div>
          </div>
        `;
      });
    }
    html += `</div>`;
  }

  container.innerHTML = html;

  // Tab 切换
  container.querySelectorAll('.tab').forEach(el => {
    el.addEventListener('click', () => {
      state.accountTab = el.dataset.tab;
      renderAccount(container);
    });
  });

  // 录入存入
  const addIncome = document.getElementById('addIncome');
  if (addIncome) {
    addIncome.addEventListener('click', () => {
      const amt = parseFloat(document.getElementById('incomeAmount').value);
      const name = document.getElementById('incomeName').value.trim();
      if (!amt || amt <= 0) { showToast('请输入有效金额'); return; }
      if (!name) { showToast('请填写来源'); return; }
      acc.records.push({ type: 'income', amount: amt, name: name, date: TODAY_STR });
      saveState();
      showToast('已记录存入 ¥' + amt);
      renderAccount(container);
    });
  }

  // 录入开支
  const addExpense = document.getElementById('addExpense');
  if (addExpense) {
    addExpense.addEventListener('click', () => {
      const amt = parseFloat(document.getElementById('expenseAmount').value);
      const name = document.getElementById('expenseName').value.trim();
      if (!amt || amt <= 0) { showToast('请输入有效金额'); return; }
      if (!name) { showToast('请填写用途'); return; }
      acc.records.push({ type: 'expense', amount: amt, name: name, date: TODAY_STR });
      saveState();
      showToast('已记录开支 ¥' + amt);
      renderAccount(container);
    });
  }
}

/* ===== 初始化 ===== */
function init() {
  state.data = loadState();
  // 首次打开：累计英语天数（基于已学习数据）
  if (state.data.englishDaysCount === 0 && Object.keys(state.data.englishDone).length > 0) {
    state.data.englishDaysCount = Object.keys(state.data.englishDone).length;
  }
  saveState();
  renderSidebar();
  renderContent();
}

document.addEventListener('DOMContentLoaded', init);

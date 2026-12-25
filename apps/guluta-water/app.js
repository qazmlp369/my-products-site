(() => {
  'use strict';

  const STORAGE_KEY = 'guluta_clearwater_web_demo_v2';

  const DRINKS = [
    { id: 'water', name: '纯水', factor: 1.0, color: '#4484F4', soft: '#DFEBFD', text: '#2357B2' },
    { id: 'tea', name: '热茶', factor: 0.95, color: '#2DA87E', soft: '#D9F5E8', text: '#15805B' },
    { id: 'coffee', name: '咖啡', factor: 0.8, color: '#EA893D', soft: '#FFE9D4', text: '#C25E17' },
    { id: 'electrolyte', name: '电解质', factor: 1.15, color: '#8373F3', soft: '#E9E4FF', text: '#5642C7' },
  ];

  const MASCOTS = [
    { id: 'otter', name: '豆沙水獭', defaultNick: '小水獭', prefix: 'pet_otter' },
    { id: 'white_otter', name: '糯米白獭', defaultNick: '糯米獭', prefix: 'pet_white_otter' },
    { id: 'penguin', name: '耳机企鹅', defaultNick: '小企鹅', prefix: 'pet_penguin' },
    { id: 'puppy', name: '暖杏小狗', defaultNick: '小奶狗', prefix: 'pet_puppy' },
    { id: 'snake', name: '嫩芽小蛇', defaultNick: '青芽蛇', prefix: 'pet_snake' },
    { id: 'bird', name: '云朵小鸟', defaultNick: '胖小鸟', prefix: 'pet_bird' },
  ];

  const MASCOT_THEMES = [
    { id: 'meadow', label: '清新草坡', bg: 'linear-gradient(155deg,#F5FCEB,#E7F7D8)', border: '#C8E6BA' },
    { id: 'glacier', label: '冰川浅蓝', bg: 'linear-gradient(155deg,#EFF6FF,#DCEBFF)', border: '#C2DAFD' },
    { id: 'mint', label: '嫩叶薄荷', bg: 'linear-gradient(155deg,#ECFBF4,#D6F4E6)', border: '#B3E8D1' },
    { id: 'peach', label: '暖杏奶油', bg: 'linear-gradient(155deg,#FFF7EE,#FFE6CE)', border: '#FAD0AB' },
    { id: 'lavender', label: '柔雾薰衣草', bg: 'linear-gradient(155deg,#F5F2FF,#E6DFFF)', border: '#D0C4FE' },
    { id: 'pure', label: '极简纯白', bg: 'linear-gradient(155deg,#FFFFFF,#F5F7FB)', border: '#E2E8F0' },
  ];

  const QUICK_SLOTS = [
    { idx: 0, label: '小口', sticker: './assets/sticker_peek_puppy.png' },
    { idx: 1, label: '标准一杯', sticker: './assets/sticker_peek_otter.png', primary: true },
    { idx: 2, label: '大杯', sticker: './assets/sticker_chibi_snake.png' },
    { idx: 3, label: '我的杯', sticker: './assets/sticker_chibi_bird.png' },
  ];

  const SOUND_OPTIONS = [
    '默认清脆提示音',
    '系统 · 晨露叮咚',
    '音频 · 温柔水滴.mp3',
    '我的专属语音 (4s)',
  ];

  const BADGES = [
    { id: 'b1', icon: '💧', title: '第一口元气', desc: '完成首次喝水打卡', unlocked: true },
    { id: 'b2', icon: '🌱', title: '连签 3 天', desc: '连续 3 天保持补水', unlocked: true },
    { id: 'b3', icon: '🔥', title: '元气一周', desc: '连续 7 天准点饮水', unlocked: true },
    { id: 'b4', icon: '☀️', title: '晨光唤醒', desc: '早上 5–9 点喝第一杯水', unlocked: true },
    { id: 'b5', icon: '🍵', title: '多饮品行家', desc: '体验 3 种以上饮品系数', unlocked: true },
    { id: 'b6', icon: '🏆', title: '2L 达标王', desc: '单日有效补水突破 2000ml', unlocked: true },
    { id: 'b7', icon: '🦦', title: '满级小伙伴', desc: '让小萌宠进化到第 4 阶段', unlocked: true },
    { id: 'b8', icon: '🌙', title: '夜间自律', desc: '遵守夜间提醒时间区间', unlocked: true },
    { id: 'b9', icon: '⚡', title: '冲刺达人', desc: '完成一次高能喝水冲刺', unlocked: false },
    { id: 'b10', icon: '💎', title: '百日水合', desc: '累计打卡 100 天', unlocked: false },
  ];

  function createInitialState() {
    return {
      tab: 'home',
      dailyGoalMl: 2000,
      selectedDrink: 'water',
      quickVolumes: [150, 250, 400, 300],
      mascotId: 'otter',
      mascotThemeId: 'meadow',
      records: [
        { id: 101, rawMl: 250, effMl: 250, drink: 'water', time: '08:30' },
        { id: 102, rawMl: 300, effMl: 285, drink: 'tea', time: '10:45' },
        { id: 103, rawMl: 250, effMl: 200, drink: 'coffee', time: '13:15' },
      ],
      reminderEnabled: true,
      mode: 'bio', // 'bio' | 'sprint'
      startTime: '08:00',
      endTime: '22:00',
      intervalMinutes: 60,
      noonQuiet: true,
      soundIndex: 0,
      sprintGoalMl: 1000,
      sprintHours: 3,
      statsRange: 'week', // 'week' | 'month' | 'year'
      selectedBarIdx: 6,
      selectedHeatIdx: -1,
      hasUnreadNotice: true,
      nextId: 200,
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      return Object.assign(createInitialState(), JSON.parse(raw));
    } catch {
      return createInitialState();
    }
  }

  let state = loadState();
  let toastTimer = null;
  let lastToastRecordId = null;
  let currentSheet = null;
  let lockSelectedMl = 250;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch { /* ignore */ }
  }

  function getDrink(id) {
    return DRINKS.find((d) => d.id === id) || DRINKS[0];
  }

  function getMascot(id) {
    return MASCOTS.find((m) => m.id === id) || MASCOTS[0];
  }

  function getMascotTheme(id) {
    return MASCOT_THEMES.find((t) => t.id === id) || MASCOT_THEMES[0];
  }

  function calcTodayTotals() {
    const totals = { total: 0, water: 0, tea: 0, coffee: 0, electrolyte: 0 };
    for (const r of state.records) {
      totals.total += r.effMl;
      totals[r.drink] = (totals[r.drink] || 0) + r.effMl;
    }
    return totals;
  }

  function growthStageIndex(pct) {
    if (pct >= 75) return 4;
    if (pct >= 50) return 3;
    if (pct >= 25) return 2;
    return 1;
  }

  function stageSpeech(pct, name) {
    if (pct >= 100) return `太棒了！今日目标已达成，${name}元气爆棚啦 ✨`;
    if (pct >= 75) return `就差最后几口啦，${name}举起水杯为你加油！`;
    if (pct >= 50) return `已经过半啦，${name}抱着水瓶精神满满～`;
    if (pct >= 25) return `开始有活力啦，记得每小时小口慢饮哦！`;
    return `${name}有点口渴啦，快来喂我喝今天第一杯水吧…`;
  }

  function nowHHMM() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function todayDateHeader() {
    const d = new Date();
    const w = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][d.getDay()];
    return `${d.getMonth() + 1}月${d.getDate()}日 · ${w}`;
  }

  function rainbowHeatColor(ratio) {
    if (ratio <= 0.02) return '#E9EDF5';
    if (ratio < 0.45) return '#93C5FD';
    if (ratio < 0.75) return '#5EEAD4';
    if (ratio < 1.0) return '#FB923C';
    if (ratio < 1.25) return '#F472B6';
    return '#A78BFA';
  }

  // ===== 核心操作：记一杯水 / 撤销 / 删除 =====
  function addDrinkRecord(rawMl, drinkId = state.selectedDrink, sourceNote = '') {
    const drink = getDrink(drinkId);
    const effMl = Math.round(rawMl * drink.factor);
    const rec = {
      id: state.nextId++,
      rawMl,
      effMl,
      drink: drink.id,
      time: nowHHMM(),
    };
    state.records.unshift(rec);
    saveState();
    renderAll();

    const mascot = getMascot(state.mascotId);
    const totals = calcTodayTotals();
    const pct = Math.min(999, Math.round((totals.total * 100) / Math.max(1, state.dailyGoalMl)));
    const note = sourceNote || (rawMl !== effMl
      ? `实饮 ${rawMl}ml · ${mascot.defaultNick}更开心啦（${pct}%）`
      : `${mascot.defaultNick}元气值 +1 · 今日进度 ${pct}%`);

    showUndoToast(rec.id, `已记录 ${drink.name} +${effMl} ml`, note);

    // 触发萌宠 Q 弹跳动
    const img = document.getElementById('mascot-hero-img');
    if (img) {
      img.classList.remove('pop');
      void img.offsetWidth;
      img.classList.add('pop');
      setTimeout(() => img.classList.remove('pop'), 380);
    }

    if (currentSheet === 'widgets') {
      renderSheetContent('widgets');
    }
  }

  function removeRecord(id) {
    state.records = state.records.filter((r) => r.id !== id);
    saveState();
    renderAll();
    if (currentSheet === 'widgets') renderSheetContent('widgets');
  }

  function showUndoToast(recordId, title, subtitle) {
    const el = document.getElementById('undo-toast');
    if (!el) return;
    lastToastRecordId = recordId;
    el.innerHTML = `
      <div class="undo-toast-card">
        <div>
          <div class="undo-toast-title">${title}</div>
          <div class="undo-toast-sub">${subtitle}</div>
        </div>
        ${recordId ? '<button type="button" class="undo-toast-btn" id="btn-toast-undo">撤销</button>' : ''}
      </div>
    `;
    el.classList.add('show');
    const btn = document.getElementById('btn-toast-undo');
    if (btn) {
      btn.onclick = () => {
        if (lastToastRecordId) removeRecord(lastToastRecordId);
        el.classList.remove('show');
      };
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3600);
  }

  // ===== 切页与底栏动画 =====
  function switchTab(tab) {
    state.tab = tab;
    saveState();
    const shell = document.getElementById('app-shell');
    shell.dataset.tab = tab;
    shell.dataset.sprint = String(state.mode === 'sprint');

    document.querySelectorAll('.tab-page').forEach((p) => {
      p.classList.toggle('active', p.id === `page-${tab}`);
    });
    document.querySelectorAll('.nav-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tab);
    });

    const idx = tab === 'home' ? 0 : tab === 'remind' ? 1 : 2;
    const pill = document.getElementById('bottom-bar-pill');
    if (pill) {
      pill.style.transform = `translateX(${idx * 100}%)`;
      pill.style.background =
        idx === 0 ? '#DFEBFD' :
        idx === 1 ? (state.mode === 'sprint' ? '#FFE2CF' : '#FFE9D4') :
        '#D9F5E8';
    }
  }

  // ===== 渲染 Tab 1：概览首页 =====
  function renderHome() {
    const page = document.getElementById('page-home');
    const totals = calcTodayTotals();
    const goal = Math.max(500, state.dailyGoalMl);
    const pct = Math.min(999, Math.round((totals.total * 100) / goal));
    const remain = Math.max(0, goal - totals.total);
    const stage = growthStageIndex(pct);
    const mascot = getMascot(state.mascotId);
    const theme = getMascotTheme(state.mascotThemeId);
    const curDrink = getDrink(state.selectedDrink);

    const barMax = Math.max(goal, totals.total, 1);
    const wWater = (totals.water / barMax) * 100;
    const wTea = (totals.tea / barMax) * 100;
    const wCoffee = (totals.coffee / barMax) * 100;
    const wElec = (totals.electrolyte / barMax) * 100;

    page.innerHTML = `
      <div class="app-topbar">
        <div>
          <div class="app-eyebrow">${todayDateHeader()}</div>
          <div class="app-title">今日补水概览</div>
        </div>
        <div class="topbar-right">
          <button type="button" class="dock-notice-pill" id="btn-open-notice">
            <img src="./assets/pet_otter_4.png" alt="" />
            <span>公告</span>
            ${state.hasUnreadNotice ? '<span class="dock-dot"></span>' : ''}
          </button>
          <button type="button" class="remind-chip-pill" id="btn-goto-remind">
            <span class="dot"></span>
            <span>${state.reminderEnabled ? (state.mode === 'sprint' ? '冲刺中' : '15:20 提醒') : '已静音'}</span>
          </button>
        </div>
      </div>

      <!-- 主 Hero 补水仪表卡 -->
      <div class="cw-card cw-card-blue">
        <div class="card-head">
          <div class="card-head-title">💧 今日有效补水</div>
          <div class="card-head-sub" style="color:${remain === 0 ? '#15805B' : '#476999'}">
            ${remain === 0 ? '今日目标已达成 🎉' : `距目标还差 ${remain} ml`}
          </div>
        </div>
        <div class="hero-num-row">
          <div>
            <span class="hero-ml tnum">${totals.total}</span>
            <span class="hero-goal tnum">/ ${goal} ml</span>
          </div>
          <span class="pct-badge ${pct >= 100 ? 'done' : ''} tnum">${pct}%</span>
        </div>
        <div class="stacked-bar">
          <div class="stacked-seg" style="width:${wWater}%;background:#4484F4"></div>
          <div class="stacked-seg" style="width:${wTea}%;background:#2DA87E"></div>
          <div class="stacked-seg" style="width:${wCoffee}%;background:#EA893D"></div>
          <div class="stacked-seg" style="width:${wElec}%;background:#8373F3"></div>
        </div>
        <div class="legend-row">
          <div class="legend-dots">
            <span class="legend-dot"><i style="background:#4484F4"></i>纯水</span>
            <span class="legend-dot"><i style="background:#2DA87E"></i>茶</span>
            <span class="legend-dot"><i style="background:#EA893D"></i>咖啡</span>
            <span class="legend-dot"><i style="background:#8373F3"></i>电解质</span>
          </div>
          <button type="button" class="mini-pill-btn" id="btn-edit-goal">调目标</button>
        </div>
      </div>

      <!-- 饮品切换 + 4 档带萌宠快捷记杯 -->
      <div class="cw-card">
        <div class="drink-tabs">
          ${DRINKS.map((d) => `
            <button type="button" class="drink-tab ${d.id === state.selectedDrink ? 'active' : ''}" data-drink="${d.id}" style="color:${d.id === state.selectedDrink ? d.text : ''}">
              <i style="background:${d.color}"></i>${d.name}
            </button>
          `).join('')}
        </div>
        <div class="quick-cups-grid">
          ${QUICK_SLOTS.map((slot) => {
            const vol = state.quickVolumes[slot.idx];
            const isPrim = !!slot.primary;
            return `
              <div class="cup-slot-wrap">
                <img class="peek-sticker" src="${slot.sticker}" alt="" />
                <button type="button" class="cup-btn ${isPrim ? 'primary' : ''}" data-cup-vol="${vol}" style="${
                  isPrim
                    ? `background:${curDrink.color};border-color:${curDrink.color};box-shadow:0 6px 14px ${curDrink.color}44;`
                    : `background:${curDrink.soft}88;border-color:${curDrink.color}44;color:${curDrink.text};`
                }">
                  <strong class="tnum">+${vol}</strong>
                  <span>${slot.label}</span>
                </button>
              </div>
            `;
          }).join('')}
        </div>
        <div class="quick-foot">
          <span>当前系数：${curDrink.name} × ${Math.round(curDrink.factor * 100)}%</span>
          <span>轻点任意格立即记杯</span>
        </div>
      </div>

      <!-- 连续达标 + 潮汐提醒双卡 -->
      <div class="two-col-grid">
        <div class="cw-card cw-card-mint" id="card-goto-stats" style="cursor:pointer">
          <div class="card-head">
            <span style="font-size:11px;font-weight:800;color:#15805B">连续达标</span>
            <span style="font-size:10px;color:#2DA87E;font-weight:700">统计 ›</span>
          </div>
          <div style="margin-top:6px"><strong class="tnum" style="font-size:22px;color:#103E2E">5</strong> <span style="font-size:11px;font-weight:700;color:#1F6E53">天</span></div>
          <div class="week-dots">
            <span class="week-dot"></span>
            <span class="week-dot hit"></span>
            <span class="week-dot hit"></span>
            <span class="week-dot hit"></span>
            <span class="week-dot hit"></span>
            <span class="week-dot hit"></span>
            <span class="week-dot ${pct >= 100 ? 'today' : ''}"></span>
          </div>
        </div>
        <div class="cw-card cw-card-peach" id="card-goto-remind" style="cursor:pointer">
          <div class="card-head">
            <span style="font-size:11px;font-weight:800;color:#C25E17">${state.mode === 'sprint' ? '燃橙冲刺' : '潮汐提醒'}</span>
            <span style="font-size:10px;color:#EA893D;font-weight:700">设置 ›</span>
          </div>
          <div style="margin-top:6px"><strong class="tnum" style="font-size:20px;color:#4A250A">${state.reminderEnabled ? (state.mode === 'sprint' ? '45' : '38') : '关闭'}</strong> <span style="font-size:10.5px;font-weight:700;color:#9C4D14">${state.reminderEnabled ? '分钟后' : ''}</span></div>
          <div style="margin-top:6px;font-size:9.5px;color:#9C4D14;font-weight:600">
            ${state.mode === 'sprint' ? `冲刺 ${state.sprintHours}h 喝 ${state.sprintGoalMl}ml` : `每 ${state.intervalMinutes} 分 · ${state.noonQuiet ? '午休免打扰' : '全时段'}`}
          </div>
        </div>
      </div>

      <!-- 萌宠 4 阶养成 + 今日记录卡 -->
      <div class="mascot-card" style="background:${theme.bg};border-color:${theme.border}">
        <div class="card-head">
          <div style="display:flex;align-items:center;gap:6px">
            <strong style="font-size:12.5px">饮水记录</strong>
            <button type="button" class="mini-pill-btn" id="btn-open-mascot" style="border-color:${theme.border};color:#3E5930">${mascot.defaultNick} ▾</button>
          </div>
          <span style="font-size:11px;font-weight:800;color:#3E5930">今日已喝 ${state.records.length} 杯</span>
        </div>

        <div class="mascot-stage-box">
          <div class="mascot-bubble">${stageSpeech(pct, mascot.defaultNick)}</div>
          <img id="mascot-hero-img" class="mascot-hero-img" src="./assets/${mascot.prefix}_${stage}.png" alt="${mascot.name}" title="点击领养/切换小伙伴" />
        </div>

        <div class="mascot-stage-strip">
          ${[1, 2, 3, 4].map((s) => `
            <div class="stage-item ${s === stage ? 'active' : ''}">
              <img src="./assets/${mascot.prefix}_${s}.png" alt="" />
              <span>${['0-25%', '25-50%', '50-75%', '75%+'][s - 1]}</span>
            </div>
          `).join('')}
        </div>

        <div class="records-list">
          ${state.records.length === 0
            ? '<div style="text-align:center;font-size:11px;color:#6B7280;padding:8px 0">今天还没记录，点上方杯量喂喂小水獭吧～</div>'
            : state.records.slice(0, 5).map((r) => {
                const d = getDrink(r.drink);
                return `
                  <div class="record-item">
                    <span><i style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${d.color};margin-right:6px"></i><strong>${d.name}</strong> +${r.effMl}ml <small style="color:#8B97AD;margin-left:4px">${r.time}</small></span>
                    <button type="button" class="record-del" data-del-id="${r.id}">删除</button>
                  </div>
                `;
              }).join('')}
        </div>
      </div>
    `;

    page.querySelectorAll('[data-drink]').forEach((btn) => {
      btn.onclick = () => {
        state.selectedDrink = btn.dataset.drink;
        saveState();
        renderHome();
      };
    });
    page.querySelectorAll('[data-cup-vol]').forEach((btn) => {
      btn.onclick = () => addDrinkRecord(Number(btn.dataset.cupVol));
    });
    page.querySelectorAll('[data-del-id]').forEach((btn) => {
      btn.onclick = () => removeRecord(Number(btn.dataset.delId));
    });
    const editGoal = document.getElementById('btn-edit-goal');
    if (editGoal) editGoal.onclick = () => openSheet('goal');
    const openMascot = document.getElementById('btn-open-mascot');
    if (openMascot) openMascot.onclick = () => openSheet('mascot');
    const heroImg = document.getElementById('mascot-hero-img');
    if (heroImg) heroImg.onclick = () => openSheet('mascot');
    const openNotice = document.getElementById('btn-open-notice');
    if (openNotice) openNotice.onclick = () => {
      state.hasUnreadNotice = false;
      saveState();
      renderHome();
      openSheet('notice');
    };
    const goRemind = document.getElementById('btn-goto-remind');
    if (goRemind) goRemind.onclick = () => switchTab('remind');
    const cardRemind = document.getElementById('card-goto-remind');
    if (cardRemind) cardRemind.onclick = () => switchTab('remind');
    const cardStats = document.getElementById('card-goto-stats');
    if (cardStats) cardStats.onclick = () => switchTab('stats');
  }

  // ===== 渲染 Tab 2：提醒面板 =====
  function renderRemind() {
    const page = document.getElementById('page-remind');
    const isSprint = state.mode === 'sprint';
    const sprintCount = Math.max(2, Math.min(8, Math.round(state.sprintGoalMl / 250)));
    const sprintInterval = Math.max(20, Math.round((state.sprintHours * 60) / sprintCount));
    const sprintDose = Math.round(state.sprintGoalMl / sprintCount);

    const dailySlots = [
      { time: '08:30', status: state.records.length >= 1 ? 'done' : 'missed', label: state.records.length >= 1 ? '已喝' : '未喝' },
      { time: '10:30', status: state.records.length >= 2 ? 'done' : 'missed', label: state.records.length >= 2 ? '已喝' : '未喝' },
      { time: '12:30', status: state.noonQuiet ? 'quiet' : 'done', label: state.noonQuiet ? '午休' : '已喝' },
      { time: '14:30', status: 'next', label: '下一波' },
      { time: '16:00', status: 'up', label: '待饮' },
      { time: '18:00', status: 'up', label: '待饮' },
      { time: '20:00', status: 'up', label: '待饮' },
    ];

    const sprintSlots = Array.from({ length: sprintCount }, (_, i) => {
      const h = 14 + Math.floor(((i + 1) * sprintInterval) / 60);
      const m = ((i + 1) * sprintInterval) % 60;
      return {
        time: `${String(Math.min(21, h)).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
        status: i === 0 ? 'sprint-next' : 'up',
        label: `+${sprintDose}ml`,
      };
    });

    const slots = isSprint ? sprintSlots : dailySlots;

    page.innerHTML = `
      <div class="app-topbar">
        <div>
          <div class="app-eyebrow" style="color:${isSprint ? '#EA580C' : ''}">${isSprint ? '高能冲刺引擎 · 火力全开' : '智能节律引擎'}</div>
          <div class="app-title" style="color:${isSprint ? '#7C2D12' : ''}">${isSprint ? '冲刺喝水模式' : '喝水提醒'}</div>
        </div>
        <div class="seg-pill">
          <button type="button" class="${!isSprint ? 'active' : ''}" data-mode="bio">日常</button>
          <button type="button" class="${isSprint ? 'active sprint' : ''}" data-mode="sprint">冲刺</button>
        </div>
      </div>

      <!-- 主控卡（日常 ↔ 燃橙冲刺丝滑换肤 + 萌宠变身） -->
      <div class="remind-hero-wrap">
        <div class="remind-pet-badge">
          ${isSprint ? '<span class="sprint-speech">立誓冲刺！绝不偷懒</span>' : ''}
          <img src="${isSprint ? './assets/sticker_sprint_otter.png' : './assets/sticker_chibi_bird.png'}" alt="" />
        </div>
        <div class="cw-card ${isSprint ? 'cw-card-sprint' : 'cw-card-blue'}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
            <div>
              <span style="display:inline-block;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,0.9);font-size:10px;font-weight:800;color:${isSprint ? '#EA580C' : '#2563EB'}">
                ${!state.reminderEnabled ? '● 提醒已静音' : isSprint ? `● 冲刺中 · 立誓喝够 ${state.sprintGoalMl}ml` : '● 运行中 · 喝完自动顺延'}
              </span>
              <div style="font-size:28px;font-weight:900;margin-top:6px;letter-spacing:-0.03em;color:${isSprint ? '#7C2D12' : '#141B29'}" class="tnum">
                ${state.reminderEnabled ? (isSprint ? sprintSlots[0].time : '14:30') : '已暂停'}
              </div>
              <div style="font-size:10.5px;color:${isSprint ? '#9A3412' : '#525D73'};font-weight:600">
                ${state.reminderEnabled ? (isSprint ? `${sprintInterval} 分钟后提醒 · 建议 ${sprintDose} ml` : `38 分钟后提醒 · 建议 ${state.quickVolumes[1]} ml`) : '打开开关恢复准点提醒'}
              </div>
            </div>
            <button type="button" class="ios-switch ${state.reminderEnabled ? 'on' : ''} ${isSprint ? 'sprint' : ''}" id="sw-master" aria-label="提醒总开关"></button>
          </div>
        </div>
      </div>

      <!-- 今日提醒节点 -->
      <div class="cw-card">
        <div class="card-head" style="margin-bottom:9px">
          <strong style="font-size:12px;color:${isSprint ? '#7C2D12' : ''}">${isSprint ? '冲刺脉冲计划' : '今日提醒节点'}</strong>
          <span style="font-size:10.5px;font-weight:800;color:${isSprint ? '#EA580C' : '#2DA87E'}">
            ${isSprint ? `共 ${sprintCount} 波 · 每次 ${sprintDose}ml` : `真实已喝 ${Math.min(state.records.length, 3)} / 6`}
          </span>
        </div>
        <div class="timeline-scroll">
          ${slots.map((s) => `
            <div class="slot-chip ${s.status}">
              <strong class="tnum">${s.time}</strong>
              <span>${s.label}</span>
            </div>
          `).join('')}
        </div>
      </div>

      ${!isSprint ? `
        <div class="two-col-grid">
          <div class="cw-card cw-card-blue" id="btn-cycle-window" style="cursor:pointer">
            <div style="font-size:10.5px;font-weight:800;color:#2357B2">提醒时段</div>
            <div style="font-size:13.5px;font-weight:900;margin:6px 0 4px;color:#132D5E" class="tnum">${state.startTime} – ${state.endTime}</div>
            <div style="font-size:9.5px;color:#5375AD">轻点切换常用时段</div>
          </div>
          <div class="cw-card cw-card-lavender" id="btn-cycle-interval" style="cursor:pointer">
            <div style="font-size:10.5px;font-weight:800;color:#5642C7">提醒间隔</div>
            <div style="font-size:18px;font-weight:900;margin:4px 0 3px;color:#281D66" class="tnum">${state.intervalMinutes} <small style="font-size:10px">分钟</small></div>
            <div style="font-size:9.5px;color:#7264BE">轻点切换间隔档位</div>
          </div>
        </div>
      ` : `
        <div class="cw-card" style="background:linear-gradient(145deg,#FFEFE3,#FFE2D4);border-color:#FDBA74">
          <div class="card-head">
            <strong style="font-size:12px;color:#7C2D12">专注冲刺：${state.sprintHours} 小时补充 ${state.sprintGoalMl} ml</strong>
            <span style="font-size:10px;background:#FFF;padding:2px 7px;border-radius:999px;color:#EA580C;font-weight:800">可调</span>
          </div>
          <div class="sprint-guard-box">
            <strong>受提醒时段 ${state.startTime}–${state.endTime} 保护</strong><br/>
            冲刺同样遵守起止时间与午休免打扰，夜间绝不误响
          </div>
          <div class="sprint-step-row">
            <button type="button" class="sprint-step-btn" data-sp-ml="-200">-200ml</button>
            <button type="button" class="sprint-step-btn" data-sp-ml="200">+200ml</button>
            <button type="button" class="sprint-step-btn" data-sp-h="-1">-1小时</button>
            <button type="button" class="sprint-step-btn" data-sp-h="1">+1小时</button>
          </div>
        </div>
      `}

      <!-- 偏好开关（午休 + 自定义提示音） -->
      <div class="cw-card">
        <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:9px;border-bottom:1px solid rgba(15,23,42,0.06)">
          <div>
            <div style="font-size:12px;font-weight:800">午休免打扰</div>
            <div style="font-size:10px;color:#8B97AD">12:30 – 14:00 静音顺延</div>
          </div>
          <button type="button" class="ios-switch mint ${state.noonQuiet ? 'on' : ''}" id="sw-noon"></button>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding-top:9px;cursor:pointer" id="row-sound">
          <div>
            <div style="font-size:12px;font-weight:800">自定义提醒声音</div>
            <div style="font-size:10px;color:#EA893D;font-weight:700">${SOUND_OPTIONS[state.soundIndex]} · 轻点切换</div>
          </div>
          <span style="font-size:11px;font-weight:800;color:#C25E17;background:#FFE9D4;padding:3px 8px;border-radius:999px">换声音</span>
        </div>
      </div>

      <!-- 提醒体检 + 锁屏滑动实测 -->
      <div class="cw-card cw-card-mint">
        <div class="card-head">
          <strong style="font-size:12px">提醒体检 · 锁屏与手表就绪</strong>
          <span style="font-size:10px;font-weight:800;color:#15805B;background:#FFF;padding:2px 7px;border-radius:999px">全绿</span>
        </div>
        <div class="health-grid">
          <div class="health-pill"><span>通知与手环</span><span>已开</span></div>
          <div class="health-pill"><span>精准准点闹钟</span><span>已开</span></div>
          <div class="health-pill"><span>锁屏全屏弹窗</span><span>已开</span></div>
          <div class="health-pill"><span>电池防杀后台</span><span>已开</span></div>
        </div>
        <button type="button" class="preview-lock-btn ${isSprint ? 'sprint' : ''}" id="btn-open-lockscreen">
          ${isSprint ? '预览冲刺锁屏滑动打卡页 →' : '预览锁屏滑动打卡页 →'}
        </button>
      </div>
    `;

    page.querySelectorAll('[data-mode]').forEach((b) => {
      b.onclick = () => {
        state.mode = b.dataset.mode;
        saveState();
        renderAll();
        switchTab('remind');
        if (state.mode === 'sprint') {
          showUndoToast(null, '已切至燃橙冲刺模式', `同样受提醒时段 ${state.startTime}–${state.endTime} 保护，绝不半夜打扰`);
        }
      };
    });
    const swMaster = document.getElementById('sw-master');
    if (swMaster) swMaster.onclick = () => { state.reminderEnabled = !state.reminderEnabled; saveState(); renderAll(); };
    const swNoon = document.getElementById('sw-noon');
    if (swNoon) swNoon.onclick = () => { state.noonQuiet = !state.noonQuiet; saveState(); renderRemind(); };
    const rowSound = document.getElementById('row-sound');
    if (rowSound) rowSound.onclick = () => {
      state.soundIndex = (state.soundIndex + 1) % SOUND_OPTIONS.length;
      saveState();
      renderRemind();
      showUndoToast(null, '已切换提示音', SOUND_OPTIONS[state.soundIndex]);
    };
    const cycWin = document.getElementById('btn-cycle-window');
    if (cycWin) cycWin.onclick = () => {
      const presets = [['07:00', '21:00'], ['08:00', '22:00'], ['09:30', '23:00']];
      const curIdx = presets.findIndex((p) => p[0] === state.startTime);
      const next = presets[(curIdx + 1) % presets.length];
      state.startTime = next[0];
      state.endTime = next[1];
      saveState();
      renderRemind();
    };
    const cycInt = document.getElementById('btn-cycle-interval');
    if (cycInt) cycInt.onclick = () => {
      const steps = [30, 45, 60, 90, 120];
      state.intervalMinutes = steps[(steps.indexOf(state.intervalMinutes) + 1) % steps.length];
      saveState();
      renderAll();
    };
    page.querySelectorAll('[data-sp-ml]').forEach((b) => {
      b.onclick = () => {
        state.sprintGoalMl = Math.max(400, Math.min(3000, state.sprintGoalMl + Number(b.dataset.spMl)));
        saveState();
        renderRemind();
      };
    });
    page.querySelectorAll('[data-sp-h]').forEach((b) => {
      b.onclick = () => {
        state.sprintHours = Math.max(1, Math.min(8, state.sprintHours + Number(b.dataset.spH)));
        saveState();
        renderRemind();
      };
    });
    const openLock = document.getElementById('btn-open-lockscreen');
    if (openLock) openLock.onclick = () => openLockscreen();
  }

  // ===== 渲染 Tab 3：数据统计 =====
  function renderStats() {
    const page = document.getElementById('page-stats');
    const totals = calcTodayTotals();
    const goal = Math.max(500, state.dailyGoalMl);
    const range = state.statsRange;

    const palette = ['#9EC5FE', '#7FD9B8', '#56C69D', '#F9B87D', '#F699B8', '#B3A6FA', '#4484F4'];
    const weekData = [
      { short: '六', full: '周六', ml: 1850 },
      { short: '日', full: '周日', ml: 2150 },
      { short: '一', full: '周一', ml: 2050 },
      { short: '二', full: '周二', ml: 1620 },
      { short: '三', full: '周三', ml: 2240 },
      { short: '四', full: '周四', ml: 2100 },
      { short: '今', full: '今日', ml: totals.total },
    ];
    const monthData = [
      { short: 'P1', full: '第1段日均', ml: 1760 },
      { short: 'P2', full: '第2段日均', ml: 1940 },
      { short: 'P3', full: '第3段日均', ml: 2120 },
      { short: 'P4', full: '第4段日均', ml: 1890 },
      { short: 'P5', full: '第5段日均', ml: 2060 },
      { short: 'P6', full: '第6段日均', ml: 2180 },
      { short: '今', full: '近4日日均', ml: Math.round((totals.total + 6100) / 4) },
    ];
    const yearData = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => ({
      short: `${m}月`,
      full: `${m}月日均`,
      ml: m === 12 ? Math.max(1500, totals.total) : [1650, 1780, 1920, 2050, 2120, 2260, 2380, 2310, 2090, 1960, 2040][m - 1],
    }));

    const bars = range === 'week' ? weekData : range === 'month' ? monthData : yearData;
    const selIdx = Math.min(Math.max(0, state.selectedBarIdx), bars.length - 1);
    const maxVal = Math.max(goal * 1.15, ...bars.map((b) => b.ml), 100);
    const avgMl = Math.round(bars.reduce((s, b) => s + b.ml, 0) / bars.length);
    const hitCount = bars.filter((b) => b.ml >= goal).length;
    const hitRate = Math.round((hitCount * 100) / bars.length);

    const heat28 = [
      0.5, 0.9, 1.1, 0.4, 1.0, 1.2, 0.85,
      1.05, 0.7, 1.15, 0.95, 1.3, 0.6, 1.0,
      0.8, 1.05, 1.2, 0.9, 1.1, 0.5, 1.0,
      0.92, 1.08, 1.03, 0.81, 1.12, 1.05, totals.total / goal,
    ];

    page.innerHTML = `
      <div class="app-topbar">
        <div>
          <div class="app-eyebrow">水合洞察</div>
          <div class="app-title">饮水统计</div>
        </div>
        <div class="seg-pill">
          <button type="button" class="${range === 'week' ? 'active' : ''}" data-range="week">周</button>
          <button type="button" class="${range === 'month' ? 'active' : ''}" data-range="month">月</button>
          <button type="button" class="${range === 'year' ? 'active' : ''}" data-range="year">年</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card cw-card-blue">
          <small style="color:#2357B2">${range === 'week' ? '周' : range === 'month' ? '月' : '年'}日均补水</small>
          <strong class="tnum" style="color:#132D5E">${(avgMl / 1000).toFixed(2)} L</strong>
          <span style="color:#4484F4">↑ 12%</span>
        </div>
        <div class="kpi-card cw-card-mint">
          <small style="color:#1F6E53">${range === 'week' ? '周' : range === 'month' ? '月' : '年'}达标率</small>
          <strong class="tnum" style="color:#103E2E">${hitRate}%</strong>
          <span style="color:#2DA87E">${hitCount}/${bars.length} 段</span>
        </div>
        <div class="kpi-card cw-card-peach" id="btn-open-badges" style="cursor:pointer">
          <small style="color:#9C4D14">勋章解锁</small>
          <strong class="tnum" style="color:#4A250A">8 / 20</strong>
          <span style="color:#EA893D">查看全部 ›</span>
        </div>
      </div>

      <!-- 趋势柱状卡 -->
      <div class="cw-card">
        <div class="card-head">
          <strong style="font-size:12px">${range === 'week' ? '近 7 日补水趋势' : range === 'month' ? '近 28 日分段趋势' : '2026 年各月日均'}</strong>
          <span style="font-size:10px;font-weight:800;background:#DFEBFD;color:#2563EB;padding:2px 8px;border-radius:999px" class="tnum">
            ${bars[selIdx].full} · ${bars[selIdx].ml} ml
          </span>
        </div>
        <div class="bar-chart">
          ${bars.map((b, i) => {
            const hPct = Math.max(12, Math.round((b.ml / maxVal) * 86));
            const col = i === bars.length - 1 ? '#4484F4' : palette[i % palette.length];
            return `
              <button type="button" class="bar-col ${i === selIdx ? 'selected' : ''}" data-bar-idx="${i}">
                <div class="bar-pillar" style="height:${hPct}px;background:${col}"></div>
                <span>${b.short}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- 6 阶多彩热力卡 -->
      <div class="cw-card">
        <div class="card-head">
          <strong style="font-size:12px">${range === 'year' ? '2026 年度多彩热力' : '近 4 周多彩打卡热力'}</strong>
          <span style="font-size:10px;font-weight:800;background:#D9F5E8;color:#15805B;padding:2px 8px;border-radius:999px">
            ${state.selectedHeatIdx >= 0
              ? `第 ${state.selectedHeatIdx + 1} 天 · ${Math.round(heat28[state.selectedHeatIdx] * goal)}ml`
              : '轻点色块看详情'}
          </span>
        </div>
        ${range === 'year' ? `
          <div class="year-heat-grid">
            ${yearData.map((m, idx) => {
              const bg = rainbowHeatColor(m.ml / goal);
              const darkText = (m.ml / goal) < 0.9;
              return `
                <button type="button" class="year-cell" style="background:${bg};color:${darkText ? '#141B29' : '#FFF'}">
                  ${m.short}<br/><small style="opacity:0.85">${(m.ml / 1000).toFixed(1)}L</small>
                </button>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="heat-grid">
            ${heat28.map((ratio, idx) => `
              <button type="button" class="heat-cell ${state.selectedHeatIdx === idx ? 'selected' : ''}" data-heat-idx="${idx}" style="background:${rainbowHeatColor(ratio)}" title="点击查看"></button>
            `).join('')}
          </div>
        `}
      </div>

      <!-- 5 款多彩桌面小卡片工坊入口 -->
      <div class="cw-card" id="btn-open-widgets" style="background:linear-gradient(135deg,#EDF5FF,#E7F8F0);border-color:#C2DAFD;cursor:pointer">
        <div class="card-head">
          <div>
            <strong style="font-size:12px;display:block">桌面小卡片工坊 · 5 款多彩样式</strong>
            <span style="font-size:10px;color:#525D73">4×2 / 4×1 / 2×2 / 2×1 / 1×2 点开可试喝</span>
          </div>
          <span style="background:#4484F4;color:#FFF;font-size:10.5px;font-weight:800;padding:5px 10px;border-radius:999px">试玩卡片</span>
        </div>
      </div>

      <!-- 版本信息卡 -->
      <div class="cw-card">
        <div class="card-head">
          <div>
            <strong style="font-size:12px;display:block">咕噜獭 · v2.0.1</strong>
            <span style="font-size:10px;color:#8B97AD">MIT 开源 · R8 混淆加固 · 数据存本机</span>
          </div>
          <span style="background:#D9F5E8;color:#15805B;border:1px solid #B3E8D1;font-size:10px;font-weight:800;padding:4px 9px;border-radius:999px">在线演示</span>
        </div>
      </div>
    `;

    page.querySelectorAll('[data-range]').forEach((b) => {
      b.onclick = () => {
        state.statsRange = b.dataset.range;
        state.selectedBarIdx = b.dataset.range === 'year' ? 11 : 6;
        state.selectedHeatIdx = -1;
        saveState();
        renderStats();
      };
    });
    page.querySelectorAll('[data-bar-idx]').forEach((b) => {
      b.onclick = () => {
        state.selectedBarIdx = Number(b.dataset.barIdx);
        renderStats();
      };
    });
    page.querySelectorAll('[data-heat-idx]').forEach((b) => {
      b.onclick = () => {
        state.selectedHeatIdx = Number(b.dataset.heatIdx);
        renderStats();
      };
    });
    const openBadges = document.getElementById('btn-open-badges');
    if (openBadges) openBadges.onclick = () => openSheet('badges');
    const openWidgets = document.getElementById('btn-open-widgets');
    if (openWidgets) openWidgets.onclick = () => openSheet('widgets');
  }

  // ===== 柔彩底部抽屉（领养萌宠 / 调目标 / 5款桌面卡片 / 勋章 / 公告） =====
  function openSheet(type) {
    currentSheet = type;
    renderSheetContent(type);
    document.getElementById('sheet-backdrop').classList.add('open');
    document.getElementById('app-sheet').classList.add('open');
  }

  function closeSheet() {
    currentSheet = null;
    document.getElementById('sheet-backdrop').classList.remove('open');
    document.getElementById('app-sheet').classList.remove('open');
  }

  function renderSheetContent(type) {
    const sheet = document.getElementById('app-sheet');
    if (type === 'mascot') {
      sheet.innerHTML = `
        <div class="sheet-handle"></div>
        <div class="card-head">
          <strong style="font-size:15px">领养你的喝水小伙伴</strong>
          <button type="button" class="mini-pill-btn" id="btn-sheet-close">完成</button>
        </div>
        <div style="font-size:11px;color:#8B97AD;margin-top:2px">6 只手绘萌宠均拥有 4 阶独立喝水成长形态</div>
        <div class="mascot-pick-grid">
          ${MASCOTS.map((m) => `
            <button type="button" class="mascot-pick-card ${m.id === state.mascotId ? 'active' : ''}" data-pick-mascot="${m.id}">
              <img src="./assets/${m.prefix}_4.png" alt="${m.name}" />
              <strong>${m.name}</strong>
            </button>
          `).join('')}
        </div>
        <div style="font-size:11.5px;font-weight:800;margin-bottom:7px">养成卡片氛围底色</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
          ${MASCOT_THEMES.map((t) => `
            <button type="button" class="mini-pill-btn" data-pick-theme="${t.id}" style="padding:7px 4px;border-radius:10px;background:${t.bg};border-color:${t.id === state.mascotThemeId ? '#141B29' : t.border};color:#141B29">
              ${t.label}
            </button>
          `).join('')}
        </div>
      `;
      sheet.querySelectorAll('[data-pick-mascot]').forEach((b) => {
        b.onclick = () => {
          state.mascotId = b.dataset.pickMascot;
          saveState();
          renderHome();
          renderSheetContent('mascot');
        };
      });
      sheet.querySelectorAll('[data-pick-theme]').forEach((b) => {
        b.onclick = () => {
          state.mascotThemeId = b.dataset.pickTheme;
          saveState();
          renderHome();
          renderSheetContent('mascot');
        };
      });
    } else if (type === 'goal') {
      sheet.innerHTML = `
        <div class="sheet-handle"></div>
        <div class="card-head">
          <strong style="font-size:15px">调整每日补水目标</strong>
          <button type="button" class="mini-pill-btn" id="btn-sheet-close">关闭</button>
        </div>
        <div style="text-align:center;margin:14px 0">
          <strong id="goal-preview" class="tnum" style="font-size:34px;color:#4484F4">${state.dailyGoalMl}</strong>
          <span style="font-size:14px;font-weight:700;color:#525D73"> ml / 天</span>
        </div>
        <input type="range" id="goal-slider" min="1000" max="4000" step="100" value="${state.dailyGoalMl}" style="width:100%;accent-color:#4484F4" />
        <div style="display:flex;gap:7px;margin:12px 0">
          ${[1500, 2000, 2500, 3000].map((g) => `<button type="button" class="mini-pill-btn" style="flex:1;padding:7px 0" data-goal-preset="${g}">${g}ml</button>`).join('')}
        </div>
      `;
      const slider = document.getElementById('goal-slider');
      slider.oninput = () => {
        state.dailyGoalMl = Number(slider.value);
        document.getElementById('goal-preview').textContent = state.dailyGoalMl;
        saveState();
        renderAll();
      };
      sheet.querySelectorAll('[data-goal-preset]').forEach((b) => {
        b.onclick = () => {
          state.dailyGoalMl = Number(b.dataset.goalPreset);
          slider.value = state.dailyGoalMl;
          document.getElementById('goal-preview').textContent = state.dailyGoalMl;
          saveState();
          renderAll();
        };
      });
    } else if (type === 'widgets') {
      const totals = calcTodayTotals();
      const goal = Math.max(500, state.dailyGoalMl);
      const pct = Math.min(999, Math.round((totals.total * 100) / goal));
      const mascot = getMascot(state.mascotId);
      const stageImg = `./assets/${mascot.prefix}_${growthStageIndex(pct)}.png`;
      sheet.innerHTML = `
        <div class="sheet-handle"></div>
        <div class="card-head">
          <div>
            <strong style="font-size:15px">桌面小卡片工坊（可直接点按喝水！）</strong>
            <div style="font-size:10.5px;color:#8B97AD">5 款柔彩尺寸全安卓适配 · 点卡片按钮实时同步</div>
          </div>
          <button type="button" class="mini-pill-btn" id="btn-sheet-close">关闭</button>
        </div>
        <div class="widget-demo-list">
          <div class="widget-mock w-large">
            <div class="card-head">
              <span style="font-size:11px;font-weight:800">4×2 咕噜獭补水站 · ${mascot.defaultNick}</span>
              <span class="pct-badge ${pct >= 100 ? 'done' : ''}" style="font-size:10px;padding:2px 7px">${pct}%</span>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin:8px 0">
              <img src="${stageImg}" style="width:42px;height:42px;object-fit:contain" alt="" />
              <div style="flex:1;margin:0 10px">
                <strong class="tnum" style="font-size:17px">${totals.total}</strong> <small style="color:#525D73">/ ${goal} ml</small>
                <div style="height:6px;background:rgba(255,255,255,0.8);border-radius:99px;margin-top:4px;overflow:hidden">
                  <div style="height:100%;width:${Math.min(100, pct)}%;background:#4484F4;border-radius:99px"></div>
                </div>
              </div>
            </div>
            <div style="display:flex;gap:7px">
              <button type="button" class="w-action-btn sec" style="flex:1" data-w-drink="150">+150 ml · 小口</button>
              <button type="button" class="w-action-btn" style="flex:1.2" data-w-drink="250">+250 ml · 喝一杯</button>
            </div>
          </div>

          <div class="widget-mock w-bar">
            <div style="display:flex;align-items:center;gap:8px">
              <img src="${stageImg}" style="width:32px;height:32px;object-fit:contain" alt="" />
              <div style="flex:1">
                <div style="font-size:10.5px;font-weight:800;color:#5642C7">4×1 桌面秒喝栏 · ${pct}%</div>
                <div style="font-size:10px;color:#525D73" class="tnum">${totals.total} / ${goal} ml</div>
              </div>
              <button type="button" class="w-action-btn sec" style="color:#5642C7;border-color:#D0C4FE" data-w-drink="150">+150</button>
              <button type="button" class="w-action-btn" style="background:#8373F3" data-w-drink="250">+250</button>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
            <div class="widget-mock w-compact">
              <div class="card-head">
                <img src="${stageImg}" style="width:30px;height:30px;object-fit:contain" alt="" />
                <strong style="font-size:12px;color:#2357B2">${pct}%</strong>
              </div>
              <div style="font-size:10px;font-weight:800;margin:4px 0 6px">2×2 小獭养成盒</div>
              <button type="button" class="w-action-btn" style="width:100%" data-w-drink="250">+250 ml</button>
            </div>

            <div style="display:flex;flex-direction:column;gap:8px">
              <div class="widget-mock w-pill" style="display:flex;align-items:center;justify-content:space-between;padding:8px 9px">
                <div>
                  <div style="font-size:10px;font-weight:800;color:#C25E17">2×1 补水条</div>
                  <div style="font-size:10px;color:#8C4A19" class="tnum">${totals.total}ml</div>
                </div>
                <button type="button" class="w-action-btn" style="background:#EA893D" data-w-drink="250">+250</button>
              </div>
              <div class="widget-mock w-vert" style="display:flex;align-items:center;justify-content:space-between;padding:8px 9px">
                <div>
                  <div style="font-size:10px;font-weight:800;color:#15805B">1×2 竖屏杯</div>
                  <div style="font-size:10px;color:#1F6E53">${pct}%</div>
                </div>
                <button type="button" class="w-action-btn" style="background:#2DA87E" data-w-drink="250">+250</button>
              </div>
            </div>
          </div>
        </div>
      `;
      sheet.querySelectorAll('[data-w-drink]').forEach((b) => {
        b.onclick = () => addDrinkRecord(Number(b.dataset.wDrink), 'water', '已通过桌面小卡片秒记一杯水！');
      });
    } else if (type === 'badges') {
      sheet.innerHTML = `
        <div class="sheet-handle"></div>
        <div class="card-head" style="margin-bottom:10px">
          <strong style="font-size:15px">饮水成就勋章（展示精选 10 枚）</strong>
          <button type="button" class="mini-pill-btn" id="btn-sheet-close">关闭</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px">
          ${BADGES.map((b) => `
            <div style="padding:10px;border-radius:14px;border:1px solid ${b.unlocked ? '#B3E8D1' : '#E5E7EB'};background:${b.unlocked ? '#F2FBF7' : '#F8FAFC'};opacity:${b.unlocked ? 1 : 0.6}">
              <div style="font-size:18px">${b.icon}</div>
              <strong style="font-size:11.5px;display:block;margin-top:3px">${b.title}</strong>
              <span style="font-size:10px;color:#64748B">${b.desc}</span>
            </div>
          `).join('')}
        </div>
      `;
    } else if (type === 'notice') {
      sheet.innerHTML = `
        <div class="sheet-handle"></div>
        <div style="text-align:center;padding:4px 4px 8px">
          <img src="./assets/pet_otter_4.png" style="width:74px;height:74px;object-fit:contain" alt="" />
          <div style="font-size:16px;font-weight:900;margin-top:4px">小獭来信 · 欢迎升级 v2.0.1 🦦</div>
          <p style="font-size:12px;color:#525D73;line-height:1.65;text-align:left;background:#F4F8FF;border:1px solid #C2DAFD;border-radius:14px;padding:11px 12px;margin:10px 0">
            咕噜獭 v2.0.1 正式上线！新增亮屏/锁屏自由自定义小口饮水量（最低 10 ml、内置 30–150 ml 快选胶囊）、圆形柔彩萌宠通知横幅且亮屏点击直达首页不重复，同时完整保留 6 只手绘萌宠 4 阶成长、自定义 15 秒语音提醒、智能手表手环同步与 5 款多彩桌面卡片。
          </p>
          <button type="button" class="preview-lock-btn" id="btn-sheet-close">知道啦，收起小信</button>
        </div>
      `;
    }
    const closeBtn = document.getElementById('btn-sheet-close');
    if (closeBtn) closeBtn.onclick = closeSheet;
  }

  // ===== 1:1 锁屏滑屏打卡覆层（支持鼠标/触摸真实拖动） =====
  function openLockscreen() {
    const el = document.getElementById('lockscreen-overlay');
    const mascot = getMascot(state.mascotId);
    const barHeights = [16, 30, 42, 30, 18];
    const barColors = ['#A396FA', '#639CF8', '#4E8DF5', '#52C49A', '#F2A86B'];

    el.innerHTML = `
      <div style="text-align:center;margin-top:8px">
        <span style="display:inline-flex;align-items:center;gap:5px;padding:4px 12px;border-radius:999px;background:rgba(255,255,255,0.9);border:1px solid rgba(15,23,42,0.08);font-size:10.5px;font-weight:800;color:#525D73">
          <i style="width:6px;height:6px;border-radius:50%;background:#4484F4"></i>咕噜獭 · 智能补水节律
        </span>
        <div class="tnum" style="font-size:48px;font-weight:900;letter-spacing:-0.04em;margin-top:10px;line-height:1.05">${nowHHMM()}</div>
        <div style="font-size:17px;font-weight:900;margin-top:6px">起身喝一杯温水吧</div>
        <div style="font-size:11.5px;color:#525D73;margin-top:3px" id="lock-sub-hint">小口慢饮更易吸收 · 建议补充 ${lockSelectedMl} ml</div>
      </div>

      <div style="display:flex;flex-direction:column;align-items:center">
        <img src="./assets/${mascot.prefix}_4.png" style="width:98px;height:98px;object-fit:contain" alt="" />
        <div style="font-size:11.5px;font-weight:800;color:#525D73;margin:4px 0 8px">${mascot.defaultNick}等你喝水啦~</div>
        <div class="pulse-bars">
          ${barHeights.map((h, i) => `<span class="pulse-bar" style="height:${h}px;background:${barColors[i]};animation-delay:${i * 0.14}s"></span>`).join('')}
        </div>
      </div>

      <div class="lock-card">
        <div style="text-align:center;font-size:11px;font-weight:800;color:#525D73;margin-bottom:2px">快捷选择本次饮水量</div>
        <div style="text-align:center;font-size:9.5px;color:#8B97AD;margin-bottom:8px">支持小口自定义（10–1000 ml）</div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px">
          ${[80, 150, 250].map((v) => `
            <button type="button" data-lock-ml="${v}" style="padding:8px 0;border-radius:12px;border:1.5px solid ${v === lockSelectedMl ? '#4484F4' : 'transparent'};background:${v === lockSelectedMl ? '#DFEBFD' : '#F6F8FC'};color:${v === lockSelectedMl ? '#2357B2' : '#525D73'};font-size:11.5px;font-weight:800">${v}ml</button>
          `).join('')}
          <button type="button" id="btn-lock-custom-ml" style="padding:8px 0;border-radius:12px;border:1.5px solid ${![80, 150, 250].includes(lockSelectedMl) ? '#4484F4' : '#FAD0AB'};background:${![80, 150, 250].includes(lockSelectedMl) ? '#DFEBFD' : '#FFF3E6'};color:${![80, 150, 250].includes(lockSelectedMl) ? '#2357B2' : '#C25E00'};font-size:11px;font-weight:800">${![80, 150, 250].includes(lockSelectedMl) ? `${lockSelectedMl}ml ✎` : '自定义'}</button>
        </div>

        <div class="slide-track" id="slide-track">
          <div class="slide-fill" id="slide-fill"></div>
          <div class="slide-label" id="slide-label">向右滑动 · 记入 ${lockSelectedMl} ml</div>
          <div class="slide-knob" id="slide-knob">→</div>
        </div>

        <div style="display:flex;justify-content:center;gap:22px;margin-top:11px">
          <button type="button" id="btn-lock-snooze" style="border:0;background:transparent;font-size:11.5px;font-weight:700;color:#525D73">10 分钟后再提醒</button>
          <button type="button" id="btn-lock-skip" style="border:0;background:transparent;font-size:11.5px;font-weight:700;color:#8B97AD">跳过本次</button>
        </div>
      </div>
    `;

    el.classList.add('open');

    el.querySelectorAll('[data-lock-ml]').forEach((b) => {
      b.onclick = () => {
        lockSelectedMl = Number(b.dataset.lockMl);
        openLockscreen();
      };
    });
    const customLockBtn = document.getElementById('btn-lock-custom-ml');
    if (customLockBtn) {
      customLockBtn.onclick = () => {
        const raw = window.prompt('输入自定义小口饮水量（10–1000 ml，例如 50 / 80 / 120）：', String(lockSelectedMl));
        const parsed = parseInt(raw || '', 10);
        if (!Number.isNaN(parsed) && parsed >= 10 && parsed <= 1000) {
          lockSelectedMl = parsed;
          openLockscreen();
        }
      };
    }
    document.getElementById('btn-lock-snooze').onclick = () => {
      closeLockscreen();
      showUndoToast(null, '已推迟 10 分钟后再次提醒', '喝水节律已自动顺延');
    };
    document.getElementById('btn-lock-skip').onclick = closeLockscreen;

    bindSlideTrack();
  }

  function closeLockscreen() {
    document.getElementById('lockscreen-overlay').classList.remove('open');
  }

  function bindSlideTrack() {
    const track = document.getElementById('slide-track');
    const knob = document.getElementById('slide-knob');
    const fill = document.getElementById('slide-fill');
    const label = document.getElementById('slide-label');
    if (!track || !knob) return;

    let dragging = false;
    let startX = 0;
    let currentX = 0;
    let completed = false;

    const getMaxX = () => Math.max(1, track.clientWidth - knob.clientWidth - 8);

    function updatePos(x) {
      const maxX = getMaxX();
      currentX = Math.max(0, Math.min(maxX, x));
      knob.style.transform = `translateX(${currentX}px)`;
      fill.style.width = `${40 + currentX}px`;
      label.style.opacity = String(Math.max(0.15, 1 - (currentX / maxX) * 0.85));
    }

    knob.onpointerdown = (e) => {
      if (completed) return;
      dragging = true;
      startX = e.clientX - currentX;
      knob.setPointerCapture(e.pointerId);
    };

    knob.onpointermove = (e) => {
      if (!dragging || completed) return;
      updatePos(e.clientX - startX);
    };

    const finishDrag = () => {
      if (!dragging || completed) return;
      dragging = false;
      const maxX = getMaxX();
      if (currentX >= maxX * 0.7) {
        completed = true;
        updatePos(maxX);
        setTimeout(() => {
          closeLockscreen();
          switchTab('home');
          addDrinkRecord(lockSelectedMl, 'water', '锁屏滑动打卡成功！萌宠元气满满 ✨');
        }, 160);
      } else {
        knob.style.transition = 'transform 0.24s ease';
        fill.style.transition = 'width 0.24s ease';
        updatePos(0);
        setTimeout(() => {
          knob.style.transition = '';
          fill.style.transition = '';
        }, 250);
      }
    };

    knob.onpointerup = finishDrag;
    knob.onpointercancel = finishDrag;
  }

  function renderAll() {
    renderHome();
    renderRemind();
    renderStats();
    switchTab(state.tab);
  }

  // ===== 顶栏与页面级外部快捷体验按钮绑定 =====
  function initGlobalBindings() {
    const timeEl = document.getElementById('status-time');
    if (timeEl) timeEl.textContent = nowHHMM();

    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.onclick = () => switchTab(btn.dataset.tab);
    });

    document.getElementById('sheet-backdrop').onclick = closeSheet;

    document.getElementById('btn-reset-demo').onclick = () => {
      state = createInitialState();
      saveState();
      closeSheet();
      closeLockscreen();
      renderAll();
      showUndoToast(null, '已重置演示数据', '可以重新体验喝水成长与全套交互啦');
    };

    const triggerSprint = () => {
      state.mode = 'sprint';
      state.reminderEnabled = true;
      saveState();
      closeSheet();
      closeLockscreen();
      renderAll();
      switchTab('remind');
      document.getElementById('preview-stage').scrollIntoView({ behavior: 'smooth', block: 'center' });
      showUndoToast(null, '已为你开启燃橙冲刺模式', `发誓小水獭已上线 · 同样遵守 ${state.startTime}–${state.endTime} 保护`);
    };

    const triggerLock = () => {
      closeSheet();
      document.getElementById('preview-stage').scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => openLockscreen(), 160);
    };

    const triggerWidgets = () => {
      closeLockscreen();
      switchTab('stats');
      document.getElementById('preview-stage').scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => openSheet('widgets'), 180);
    };

    const sTop = document.getElementById('btn-sprint-top');
    if (sTop) sTop.onclick = triggerSprint;
    const lTop = document.getElementById('btn-lockscreen-top');
    if (lTop) lTop.onclick = triggerLock;
    const lHero = document.getElementById('btn-lockscreen-hero');
    if (lHero) lHero.onclick = triggerLock;
    const wTop = document.getElementById('btn-widget-top');
    if (wTop) wTop.onclick = triggerWidgets;
    const wHero = document.getElementById('btn-widget-hero');
    if (wHero) wHero.onclick = triggerWidgets;
  }

  initGlobalBindings();
  renderAll();
})();

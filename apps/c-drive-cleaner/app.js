(() => {
  'use strict';

  const CHARACTERS = {
    xingche: {
      name: '星澈 · 清理特工',
      idle: './assets/xingche-idle.png',
      scan: './assets/xingche-scan.png',
      cheer: './assets/xingche-cheer.png',
      speech: {
        cache_idle: '我是星澈。点下方「开始扫描」，我帮你排查白名单里的旧临时缓存，绝不误碰重要文件。',
        large_idle: '切到 C 盘瘦身了！可以直接勾选大文件安全转存到 D 盘，或查看高占用软件排行。',
        empty_idle: '选好要整理的目录后点「扫描空文件夹」，套娃空目录会自动折叠，放心清理。',
        scanning: '正在只读扫描白名单目录，系统核心、程序本体与个人文档已全程锁定保护…',
        confirm: '扫描完成！核对勾选清单后点击「开始清理」，可选移入回收站或 24 路极速直删。',
        done: '任务漂亮完成！选中冗余已安全清理完毕，C 盘清爽多了 ✨',
      },
    },
    mochuan: {
      name: '墨川 · 首席管家',
      idle: './assets/mochuan-idle.png',
      scan: './assets/mochuan-scan.png',
      cheer: './assets/mochuan-cheer.png',
      speech: {
        cache_idle: '您好，我是墨川。按下「开始扫描」，我将为您梳理可安全释放的系统与浏览器冗余缓存。',
        large_idle: 'C 盘大文件转存严格执行“复制 → 校验一致 → 原文件入回收站”，零丢失风险。',
        empty_idle: '已为您保护 .git、node_modules 与系统软链接，仅定位确认无文件的空目录。',
        scanning: '正在逐项核验白名单路径与文件占用状态，请稍候片刻…',
        confirm: '清单已整理妥当，请您确认勾选范围后再执行清理操作。',
        done: '全部清理完毕，空间已顺利释放，可随时在 Windows 回收站中查看记录。',
      },
    },
  };

  const WHITELIST_RULES = [
    { name: '用户临时文件', desc: '24 小时前临时与日志', badge: '安全推荐', tone: '' },
    { name: '系统视图缓存', desc: '资源管理器缩略图缓存', badge: '安全推荐', tone: '' },
    { name: '浏览器网页缓存', desc: 'Edge / Chrome 静态缓存', badge: '安全推荐', tone: '' },
    { name: '诊断与崩溃日志', desc: '应用崩溃转储报告', badge: '安全推荐', tone: '' },
    { name: '应用更新残留', desc: 'Electron 升级临时包', badge: '安全推荐', tone: '' },
    { name: '图形着色器缓存', desc: 'DirectX 着色器缓存', badge: '谨慎可选', tone: 'warn' },
  ];

  const PROTECTED_ZONES = [
    { name: 'Windows 系统目录', desc: 'System32 / WinSxS 绝不触碰', badge: '硬拦截', tone: 'lock' },
    { name: '已安装程序本体', desc: 'Program Files 全盘保护', badge: '硬拦截', tone: 'lock' },
    { name: '个人文档与桌面', desc: '桌面 / 文档 / 图片不自动清理', badge: '硬拦截', tone: 'lock' },
    { name: '浏览器账号与密码', desc: 'Cookie / 书签 / 登录态锁定', badge: '硬拦截', tone: 'lock' },
  ];

  const INITIAL_CACHE_ITEMS = [
    { id: 'c1', name: '用户临时文件 (Temp)', detail: '312 个超过 24 小时的旧临时文件', sizeMb: 642, checked: true },
    { id: 'c2', name: 'Edge / Chrome 网页缓存', detail: '486 个网页图片与脚本静态缓存', sizeMb: 418, checked: true },
    { id: 'c3', name: '应用升级残留 (SquirrelTemp)', detail: '19 个已完成更新的历史安装包', sizeMb: 294, checked: true },
    { id: 'c4', name: '系统缩略图与图标缓存', detail: '14 个视图索引缓存文件', sizeMb: 86, checked: true },
    { id: 'c5', name: 'DirectX 着色器缓存', detail: '8 个可自动重建的图形缓存', sizeMb: 124, checked: false },
  ];

  const INITIAL_LARGE_FILES = [
    { id: 'l1', name: '2026_旅行航拍原片.mp4', path: '视频 · Videos', sizeMb: 2480, checked: true },
    { id: 'l2', name: '设计素材归档_合集.zip', path: '下载 · Downloads', sizeMb: 1620, checked: true },
    { id: 'l3', name: '项目演示录屏_高清.mkv', path: '桌面 · Desktop', sizeMb: 890, checked: false },
    { id: 'l4', name: '安装包_旧版SDK.iso', path: '下载 · Downloads', sizeMb: 1140, checked: true },
  ];

  const TOP_APPS = [
    { name: 'Visual Studio / Build Tools', sizeGb: 9.4, pct: 92 },
    { name: '微信本地聊天数据', sizeGb: 7.8, pct: 76 },
    { name: 'Docker Desktop 镜像缓存', sizeGb: 6.2, pct: 61 },
    { name: 'Adobe Photoshop 2025', sizeGb: 4.5, pct: 44 },
    { name: '网易云 / 剪映本地素材', sizeGb: 3.1, pct: 31 },
  ];

  const EMPTY_ROOTS = [
    { id: 'desktop', name: '桌面', path: 'C:\\Users\\Demo\\Desktop', selected: true },
    { id: 'downloads', name: '下载', path: 'C:\\Users\\Demo\\Downloads', selected: true },
    { id: 'documents', name: '文档', path: 'C:\\Users\\Demo\\Documents', selected: true },
    { id: 'pictures', name: '图片', path: 'C:\\Users\\Demo\\Pictures', selected: true },
  ];

  const INITIAL_EMPTY_RESULTS = [
    { id: 'e1', name: '旧项目归档\\空子目录 (折叠 3 层)', path: 'C:\\Users\\Demo\\Documents\\旧项目归档', checked: true },
    { id: 'e2', name: '临时解压包_2025', path: 'C:\\Users\\Demo\\Downloads\\临时解压包_2025', checked: true },
    { id: 'e3', name: '未命名文件夹 (2)', path: 'C:\\Users\\Demo\\Desktop\\未命名文件夹 (2)', checked: true },
    { id: 'e4', name: '导出素材缓存\\空目录', path: 'C:\\Users\\Demo\\Pictures\\导出素材缓存', checked: true },
  ];

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function formatSize(mb) {
    if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`;
    return `${Math.round(mb)} MB`;
  }

  let state = createInitialState();
  let scanTimer = null;

  function createInitialState() {
    return {
      theme: 'frost',
      charId: 'xingche',
      mode: 'cache',        // cache | large | empty
      cacheSubTab: 'rules', // rules | protected
      largeSubTab: 'files', // files | apps
      phase: 'idle',        // idle | scanning | results | done
      scanProgress: 0,
      scanPath: '',
      freeGb: 217.0,
      totalGb: 475.0,
      releasedMbTotal: 0,
      deleteMethod: 'recycle', // recycle | permanent
      cacheItems: clone(INITIAL_CACHE_ITEMS),
      largeFiles: clone(INITIAL_LARGE_FILES),
      emptyRoots: clone(EMPTY_ROOTS),
      emptyResults: clone(INITIAL_EMPTY_RESULTS),
      emptyScanned: false,
      lastNotice: '',
    };
  }

  const els = {
    simWindow: document.getElementById('sim-window'),
    themeIndicator: document.getElementById('theme-indicator'),
    themeIcon: document.getElementById('sim-theme-icon'),
    charName: document.getElementById('sim-char-name'),
    statusPill: document.getElementById('sim-status-pill'),
    speech: document.getElementById('sim-speech'),
    charImg: document.getElementById('sim-char-img'),
    actionBtn: document.getElementById('sim-action-btn'),
    workspace: document.getElementById('sim-workspace'),
    modalBackdrop: document.getElementById('sim-modal-backdrop'),
    modal: document.getElementById('sim-modal'),
  };

  function toggleTheme() {
    state.theme = state.theme === 'frost' ? 'obsidian' : 'frost';
    renderAll();
  }

  function updateSidebar() {
    const ch = CHARACTERS[state.charId];
    els.charName.textContent = ch.name;

    let sprite = ch.idle;
    let spriteClass = 'char-sprite';
    let pill = '待机中';
    let speechText = ch.speech[`${state.mode}_idle`];

    if (state.phase === 'scanning') {
      sprite = ch.scan;
      spriteClass = 'char-sprite is-scanning';
      pill = '扫描中';
      speechText = ch.speech.scanning;
    } else if (state.phase === 'results') {
      sprite = ch.idle;
      pill = '待确认';
      speechText = ch.speech.confirm;
    } else if (state.phase === 'done') {
      sprite = ch.cheer;
      spriteClass = 'char-sprite is-cheer';
      pill = '已释放';
      speechText = state.lastNotice || ch.speech.done;
    }

    els.charImg.src = sprite;
    els.charImg.className = spriteClass;
    els.statusPill.textContent = pill;
    els.speech.textContent = speechText;

    const btnLabels = {
      cache: state.phase === 'scanning' ? '扫描中…' : (state.phase === 'results' ? '重新扫描' : '开始扫描'),
      large: state.phase === 'scanning' ? '排查中…' : '扫描 C 盘大文件',
      empty: state.phase === 'scanning' ? '排查中…' : '扫描空文件夹',
    };
    els.actionBtn.textContent = btnLabels[state.mode];
    els.actionBtn.disabled = state.phase === 'scanning';

    document.querySelectorAll('.char-pill').forEach((b) => {
      b.classList.toggle('active', b.dataset.char === state.charId);
    });
  }

  function updateChrome() {
    els.simWindow.dataset.theme = state.theme;
    els.themeIndicator.textContent = state.theme === 'frost' ? '云境极光 · 浅色' : '黑曜霓虹 · 深色';
    els.themeIcon.innerHTML = state.theme === 'frost'
      ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
      : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/>';

    document.querySelectorAll('.mode-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
  }

  function renderCacheMode() {
    const usedPct = (((state.totalGb - state.freeGb) / state.totalGb) * 100);
    const radius = 34;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference * (1 - usedPct / 100);

    const ringHtml = `
      <div class="hero-ring-card">
        <div class="ring-wrap">
          <svg class="ring-svg" viewBox="0 0 86 86">
            <defs>
              <linearGradient id="simRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${state.theme === 'frost' ? '#2563EB' : '#38BDF8'}"/>
                <stop offset="100%" stop-color="${state.theme === 'frost' ? '#06B6D4' : '#A78BFA'}"/>
              </linearGradient>
            </defs>
            <circle class="ring-track" cx="43" cy="43" r="${radius}"></circle>
            <circle class="ring-fill" cx="43" cy="43" r="${radius}" stroke-dasharray="${circumference.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
          </svg>
          <div class="ring-center">
            <strong class="tnum">${state.freeGb.toFixed(1)} GB</strong>
            <span>已用 ${usedPct.toFixed(1)}%</span>
          </div>
        </div>
        <div class="ring-meta">
          <h3>${state.releasedMbTotal > 0 ? `本次已安全释放 ${formatSize(state.releasedMbTotal)}` : 'C 盘状态健康，随时一键释放冗余'}</h3>
          <p>只读扫描安全白名单，硬拦截系统、文档与登录态；支持高速微批回收站或并发直删。</p>
          <div class="mini-chips">
            <span class="mini-chip">4 重红线防护</span>
            <span class="mini-chip">回收站可还原</span>
          </div>
        </div>
      </div>
    `;

    if (state.phase === 'scanning') {
      els.workspace.innerHTML = `
        ${ringHtml}
        <div class="scan-progress-box">
          <strong>正在高速侦察白名单缓存目录… (${state.scanProgress}%)</strong>
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${state.scanProgress}%"></div></div>
          <div class="scan-path-label">${state.scanPath}</div>
        </div>
      `;
      return;
    }

    if (state.phase === 'results') {
      const checkedItems = state.cacheItems.filter((i) => i.checked);
      const selectedMb = checkedItems.reduce((sum, i) => sum + i.sizeMb, 0);
      const listHtml = state.cacheItems.map((item) => `
        <label class="result-item">
          <span class="result-left">
            <input type="checkbox" data-cache-id="${item.id}" ${item.checked ? 'checked' : ''} />
            <span>
              <div class="result-title">${item.name}</div>
              <div class="result-sub">${item.detail}</div>
            </span>
          </span>
          <span class="result-size tnum">${formatSize(item.sizeMb)}</span>
        </label>
      `).join('');

      els.workspace.innerHTML = `
        ${ringHtml}
        <div class="result-list">${listHtml}</div>
        <div class="sim-action-bar">
          <div class="sim-summary">已选 <strong>${checkedItems.length}</strong> 项，共 <strong class="tnum">${formatSize(selectedMb)}</strong></div>
          <div class="sim-bar-btns">
            <button type="button" class="sim-btn-sec" id="btn-cache-toggle-all">${checkedItems.length === state.cacheItems.length ? '清空勾选' : '全选'}</button>
            <button type="button" class="sim-btn-pri" id="btn-open-clean-modal" ${checkedItems.length === 0 ? 'disabled' : ''}>开始清理</button>
          </div>
        </div>
      `;
      return;
    }

    const list = state.cacheSubTab === 'rules' ? WHITELIST_RULES : PROTECTED_ZONES;
    const cardsHtml = list.map((r) => `
      <div class="rule-card">
        <div>
          <strong>${r.name}</strong>
          <span>${r.desc}</span>
        </div>
        <span class="rule-badge ${r.tone}">${r.badge}</span>
      </div>
    `).join('');

    els.workspace.innerHTML = `
      ${ringHtml}
      <div class="sub-tabs">
        <div class="sub-tab-group">
          <button type="button" class="sub-tab ${state.cacheSubTab === 'rules' ? 'active' : ''}" data-cache-sub="rules">安全白名单 (6)</button>
          <button type="button" class="sub-tab ${state.cacheSubTab === 'protected' ? 'active' : ''}" data-cache-sub="protected">绝对保护禁区 (4)</button>
        </div>
        <span class="sub-hint">点左侧「开始扫描」体验</span>
      </div>
      <div class="rule-grid">${cardsHtml}</div>
    `;
  }

  function renderLargeMode() {
    const topHtml = `
      <div class="slim-top-grid">
        <div class="slim-metric">
          <span>C 盘当前可用空间</span>
          <strong class="tnum">${state.freeGb.toFixed(1)} GB 可用</strong>
        </div>
        <div class="slim-metric">
          <span>安全转存目标盘</span>
          <code>D:\\扫扫团子_C盘转存</code>
        </div>
      </div>
      <div class="sub-tabs">
        <div class="sub-tab-group">
          <button type="button" class="sub-tab ${state.largeSubTab === 'files' ? 'active' : ''}" data-large-sub="files">个人大文件 (${state.largeFiles.length})</button>
          <button type="button" class="sub-tab ${state.largeSubTab === 'apps' ? 'active' : ''}" data-large-sub="apps">C 盘高占用软件 (5)</button>
        </div>
        <span class="sub-hint">先复制校验再处理源文件</span>
      </div>
    `;

    if (state.largeSubTab === 'apps') {
      const bars = TOP_APPS.map((a) => `
        <div class="bar-row">
          <div class="bar-fill" style="width:${a.pct}%"></div>
          <strong>${a.name}</strong>
          <span class="tnum">${a.sizeGb.toFixed(1)} GB</span>
        </div>
      `).join('');

      els.workspace.innerHTML = `
        ${topHtml}
        <div class="barlist">${bars}</div>
        <div class="sim-action-bar">
          <div class="sim-summary">已装软件绑定注册表不可硬剪，客户端可一键直达系统应用卸载重装至 D 盘。</div>
        </div>
      `;
      return;
    }

    if (!state.largeFiles.length) {
      els.workspace.innerHTML = `
        ${topHtml}
        <div class="scan-progress-box">
          <strong>演示大文件已全部安全转存至 D 盘 ✨</strong>
          <div class="scan-path-label">D:\\扫扫团子_C盘转存\\(按原目录分类存放)</div>
        </div>
      `;
      return;
    }

    const checked = state.largeFiles.filter((f) => f.checked);
    const totalMb = checked.reduce((sum, f) => sum + f.sizeMb, 0);
    const rows = state.largeFiles.map((f) => `
      <label class="result-item">
        <span class="result-left">
          <input type="checkbox" data-large-id="${f.id}" ${f.checked ? 'checked' : ''} />
          <span>
            <div class="result-title">${f.name}</div>
            <div class="result-sub">${f.path}</div>
          </span>
        </span>
        <span class="result-size tnum">${formatSize(f.sizeMb)}</span>
      </label>
    `).join('');

    els.workspace.innerHTML = `
      ${topHtml}
      <div class="result-list">${rows}</div>
      <div class="sim-action-bar">
        <div class="sim-summary">已勾选 <strong>${checked.length}</strong> 个 (<strong class="tnum">${formatSize(totalMb)}</strong>)</div>
        <div class="sim-bar-btns">
          <button type="button" class="sim-btn-sec" id="btn-large-trash" ${checked.length === 0 ? 'disabled' : ''}>移入回收站</button>
          <button type="button" class="sim-btn-pri" id="btn-large-move" ${checked.length === 0 ? 'disabled' : ''}>安全转存 D 盘</button>
        </div>
      </div>
    `;
  }

  function renderEmptyMode() {
    if (state.phase === 'scanning') {
      els.workspace.innerHTML = `
        <div class="scan-progress-box">
          <strong>正在排查空文件夹并折叠嵌套空树… (${state.scanProgress}%)</strong>
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${state.scanProgress}%"></div></div>
          <div class="scan-path-label">${state.scanPath}</div>
        </div>
      `;
      return;
    }

    if (state.emptyScanned && state.emptyResults.length) {
      const checked = state.emptyResults.filter((e) => e.checked);
      const rows = state.emptyResults.map((e) => `
        <label class="result-item">
          <span class="result-left">
            <input type="checkbox" data-empty-id="${e.id}" ${e.checked ? 'checked' : ''} />
            <span>
              <div class="result-title">${e.name}</div>
              <div class="result-sub">${e.path}</div>
            </span>
          </span>
          <span class="rule-badge">空目录</span>
        </label>
      `).join('');

      els.workspace.innerHTML = `
        <div class="sub-tabs">
          <strong style="font-size:13px;">发现 ${state.emptyResults.length} 个可安全整理的空文件夹</strong>
          <button type="button" class="sub-tab" id="btn-empty-back">重选目录</button>
        </div>
        <div class="result-list">${rows}</div>
        <div class="sim-action-bar">
          <div class="sim-summary">清理前会实时二次复核依然为空，安全进回收站。</div>
          <button type="button" class="sim-btn-pri" id="btn-empty-clean" ${checked.length === 0 ? 'disabled' : ''}>清理所选 (${checked.length})</button>
        </div>
      `;
      return;
    }

    const cards = state.emptyRoots.map((r) => `
      <button type="button" class="dir-card ${r.selected ? 'selected' : ''}" data-root-id="${r.id}">
        <div>
          <strong>${r.name}</strong>
          <span>${r.path}</span>
        </div>
        <span class="dir-check">${r.selected ? '✓' : ''}</span>
      </button>
    `).join('');

    els.workspace.innerHTML = `
      <div class="sub-tabs">
        <strong style="font-size:13px;">选择要整理空文件夹的个人目录</strong>
        <span class="sub-hint">自动保护 .git 与软链接</span>
      </div>
      <div class="bento-dir-grid">${cards}</div>
      <div class="sim-action-bar">
        <div class="sim-summary">${state.emptyScanned && !state.emptyResults.length ? '演示空文件夹已全部清理干净 ✨' : '勾选好目录后，点左侧「扫描空文件夹」体验。'}</div>
      </div>
    `;
  }

  function renderAll() {
    updateChrome();
    updateSidebar();
    if (state.mode === 'cache') renderCacheMode();
    else if (state.mode === 'large') renderLargeMode();
    else renderEmptyMode();
  }

  function startScanFlow() {
    if (scanTimer) clearInterval(scanTimer);

    if (state.mode === 'large') {
      state.largeSubTab = 'files';
      if (!state.largeFiles.length) state.largeFiles = clone(INITIAL_LARGE_FILES);
      state.phase = 'results';
      renderAll();
      return;
    }

    const paths = state.mode === 'cache'
      ? [
          'C:\\Users\\Demo\\AppData\\Local\\Temp',
          'C:\\Users\\Demo\\AppData\\Local\\Microsoft\\Edge\\Cache',
          'C:\\Users\\Demo\\AppData\\Local\\Microsoft\\Windows\\Explorer',
          'C:\\Users\\Demo\\AppData\\Local\\SquirrelTemp',
        ]
      : [
          'C:\\Users\\Demo\\Desktop',
          'C:\\Users\\Demo\\Downloads',
          'C:\\Users\\Demo\\Documents',
          'C:\\Users\\Demo\\Pictures',
        ];

    state.phase = 'scanning';
    state.scanProgress = 8;
    state.scanPath = paths[0];
    renderAll();

    let step = 0;
    scanTimer = setInterval(() => {
      step += 1;
      state.scanProgress = Math.min(100, step * 23);
      state.scanPath = paths[Math.min(paths.length - 1, Math.floor(step / 1.2))];
      if (state.scanProgress >= 100) {
        clearInterval(scanTimer);
        scanTimer = null;
        if (state.mode === 'cache') {
          state.cacheItems = clone(INITIAL_CACHE_ITEMS);
        } else if (state.mode === 'empty') {
          state.emptyScanned = true;
          state.emptyResults = clone(INITIAL_EMPTY_RESULTS);
        }
        state.phase = 'results';
      }
      renderAll();
    }, 220);
  }

  function openCleanModal() {
    const checked = state.cacheItems.filter((i) => i.checked);
    const totalMb = checked.reduce((sum, i) => sum + i.sizeMb, 0);
    els.modal.innerHTML = `
      <h4>确认清理 ${checked.length} 类缓存（共 ${formatSize(totalMb)}）</h4>
      <p>请根据习惯选择本次删除方式：</p>
      <div class="del-mode-options">
        <button type="button" class="del-option ${state.deleteMethod === 'recycle' ? 'active' : ''}" data-method="recycle">
          <strong>移入 Windows 回收站（推荐 · 可还原）</strong>
          <span>120 项微批高速送入回收站，发现误清可随时无损找回。</span>
        </button>
        <button type="button" class="del-option ${state.deleteMethod === 'permanent' ? 'active' : ''}" data-method="permanent">
          <strong>彻底永久删除（24 路并发 · 极速）</strong>
          <span>绕过回收站直接释放磁盘空间，适合大批量零碎缓存。</span>
        </button>
      </div>
      <div class="sim-modal-actions">
        <button type="button" class="sim-btn-sec" id="modal-cancel">取消</button>
        <button type="button" class="sim-btn-pri" id="modal-confirm">立即执行</button>
      </div>
    `;
    els.modalBackdrop.hidden = false;
  }

  function closeModal() {
    els.modalBackdrop.hidden = true;
  }

  function executeCacheClean() {
    const checked = state.cacheItems.filter((i) => i.checked);
    const freedMb = checked.reduce((sum, i) => sum + i.sizeMb, 0);
    state.freeGb = Number((state.freeGb + freedMb / 1024).toFixed(2));
    state.releasedMbTotal += freedMb;
    state.cacheItems = state.cacheItems.filter((i) => !i.checked);
    state.phase = 'done';
    state.lastNotice = state.deleteMethod === 'recycle'
      ? `已将 ${formatSize(freedMb)} 安全移入回收站，随时可无损还原 ✨`
      : `已通过 24 路并发极速释放 ${formatSize(freedMb)} 磁盘空间 ⚡`;
    closeModal();
    renderAll();
  }

  function executeLargeAction(kind) {
    const checked = state.largeFiles.filter((f) => f.checked);
    const freedMb = checked.reduce((sum, f) => sum + f.sizeMb, 0);
    if (!checked.length) return;
    state.freeGb = Number((state.freeGb + freedMb / 1024).toFixed(2));
    state.releasedMbTotal += freedMb;
    state.largeFiles = state.largeFiles.filter((f) => !f.checked);
    state.phase = 'done';
    state.lastNotice = kind === 'move'
      ? `已校验一致并将 ${checked.length} 个大文件（${formatSize(freedMb)}）安全转存至 D 盘 ✨`
      : `已将 ${checked.length} 个大文件（${formatSize(freedMb)}）安全移入 Windows 回收站。`;
    renderAll();
  }

  function executeEmptyClean() {
    const checked = state.emptyResults.filter((e) => e.checked);
    if (!checked.length) return;
    state.emptyResults = state.emptyResults.filter((e) => !e.checked);
    state.phase = 'done';
    state.lastNotice = `已二次复核并清理 ${checked.length} 个空文件夹，全部送入回收站 ✨`;
    renderAll();
  }

  // ===== 事件绑定 =====
  document.querySelectorAll('.mode-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (scanTimer) {
        clearInterval(scanTimer);
        scanTimer = null;
      }
      state.mode = btn.dataset.mode;
      state.phase = 'idle';
      renderAll();
    });
  });

  document.querySelectorAll('.char-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.charId = btn.dataset.char;
      renderAll();
    });
  });

  els.actionBtn.addEventListener('click', startScanFlow);
  document.getElementById('sim-theme-btn').addEventListener('click', toggleTheme);
  document.getElementById('btn-top-theme').addEventListener('click', toggleTheme);
  document.getElementById('btn-hero-theme').addEventListener('click', toggleTheme);

  function jumpAndScan() {
    document.getElementById('preview-stage').scrollIntoView({ behavior: 'smooth', block: 'center' });
    state.mode = 'cache';
    startScanFlow();
  }
  document.getElementById('btn-top-scan').addEventListener('click', jumpAndScan);
  document.getElementById('btn-hero-scan').addEventListener('click', jumpAndScan);

  document.getElementById('btn-reset-demo').addEventListener('click', () => {
    if (scanTimer) clearInterval(scanTimer);
    state = createInitialState();
    closeModal();
    renderAll();
  });

  els.workspace.addEventListener('click', (e) => {
    const cacheSub = e.target.closest('[data-cache-sub]');
    if (cacheSub) {
      state.cacheSubTab = cacheSub.dataset.cacheSub;
      renderAll();
      return;
    }
    const largeSub = e.target.closest('[data-large-sub]');
    if (largeSub) {
      state.largeSubTab = largeSub.dataset.largeSub;
      renderAll();
      return;
    }
    const rootCard = e.target.closest('[data-root-id]');
    if (rootCard) {
      const target = state.emptyRoots.find((r) => r.id === rootCard.dataset.rootId);
      if (target) target.selected = !target.selected;
      renderAll();
      return;
    }
    if (e.target.id === 'btn-cache-toggle-all') {
      const allChecked = state.cacheItems.every((i) => i.checked);
      state.cacheItems.forEach((i) => { i.checked = !allChecked; });
      renderAll();
      return;
    }
    if (e.target.id === 'btn-open-clean-modal') {
      openCleanModal();
      return;
    }
    if (e.target.id === 'btn-large-move') {
      executeLargeAction('move');
      return;
    }
    if (e.target.id === 'btn-large-trash') {
      executeLargeAction('trash');
      return;
    }
    if (e.target.id === 'btn-empty-back') {
      state.emptyScanned = false;
      state.phase = 'idle';
      renderAll();
      return;
    }
    if (e.target.id === 'btn-empty-clean') {
      executeEmptyClean();
    }
  });

  els.workspace.addEventListener('change', (e) => {
    const input = e.target;
    if (input.dataset.cacheId) {
      const item = state.cacheItems.find((i) => i.id === input.dataset.cacheId);
      if (item) item.checked = input.checked;
      renderAll();
    } else if (input.dataset.largeId) {
      const item = state.largeFiles.find((i) => i.id === input.dataset.largeId);
      if (item) item.checked = input.checked;
      renderAll();
    } else if (input.dataset.emptyId) {
      const item = state.emptyResults.find((i) => i.id === input.dataset.emptyId);
      if (item) item.checked = input.checked;
      renderAll();
    }
  });

  els.modalBackdrop.addEventListener('click', (e) => {
    if (e.target === els.modalBackdrop || e.target.id === 'modal-cancel') {
      closeModal();
      return;
    }
    const opt = e.target.closest('[data-method]');
    if (opt) {
      state.deleteMethod = opt.dataset.method;
      openCleanModal();
      return;
    }
    if (e.target.id === 'modal-confirm') {
      executeCacheClean();
    }
  });

  // 实机截图灯箱
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  document.querySelectorAll('.shot-card').forEach((card) => {
    card.addEventListener('click', () => {
      lightboxImg.src = card.dataset.full;
      lightboxImg.alt = card.dataset.caption || '';
      lightboxCaption.textContent = card.dataset.caption || '';
      lightbox.hidden = false;
    });
  });

  document.getElementById('lightbox-close').addEventListener('click', () => {
    lightbox.hidden = true;
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      lightbox.hidden = true;
      closeModal();
    }
  });

  renderAll();
})();

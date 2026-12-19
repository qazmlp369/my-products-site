(() => {
  'use strict';

  const SCOPE_CATEGORIES = [
    { name: '用户临时文件', warn: false },
    { name: '旧安装残留', warn: false },
    { name: '浏览器网页缓存', warn: false },
    { name: '常用软件纯缓存', warn: false },
    { name: '系统视图缓存', warn: false },
    { name: '诊断与崩溃日志', warn: false },
    { name: '应用更新残留', warn: false },
    { name: '图形着色器缓存', warn: true },
    { name: '开发包管理缓存', warn: true },
  ];

  const INITIAL_CACHE_ITEMS = [
    { id: 'c1', name: '用户临时文件 (Temp)', detail: '342 个超过 24 小时的临时与日志文件', sizeMb: 684, checked: true },
    { id: 'c2', name: 'Edge / Chrome 网页缓存', detail: '518 个网页图片与脚本静态缓存', sizeMb: 462, checked: true },
    { id: 'c3', name: '常用软件纯缓存 (VS Code / 飞书)', detail: 'GPUCache 与 Code Cache 可再生目录', sizeMb: 386, checked: true },
    { id: 'c4', name: '应用升级残留 (SquirrelTemp)', detail: '16 个已完成升级的历史安装包', sizeMb: 274, checked: true },
    { id: 'c5', name: 'DirectX / NVIDIA 着色器缓存', detail: '9 个可自动重建的图形缓存', sizeMb: 148, checked: false },
  ];

  const INITIAL_DEEP_ITEMS = [
    { id: 'd1', name: '系统休眠文件 (hiberfil.sys)', detail: '关闭休眠立刻释放，可随时一键恢复，绝不碰个人文件', sizeMb: 12697, checked: true },
    { id: 'd2', name: 'Windows 更新下载缓存', detail: 'SoftwareDistribution\\Download 旧系统更新安装包', sizeMb: 1640, checked: true },
    { id: 'd3', name: '系统临时目录与蓝屏转储', detail: 'Windows\\Temp、Minidump 与旧 CBS 日志', sizeMb: 428, checked: true },
    { id: 'd4', name: '显卡旧驱动安装包 (NVIDIA / AMD)', detail: '仅清理历史解压安装包，不影响当前显卡驱动', sizeMb: 392, checked: true },
    { id: 'd5', name: 'DISM 官方组件精简 (WinSxS)', detail: '系统自带 StartComponentCleanup 清理旧补丁备份', sizeMb: 2450, checked: false },
  ];

  const INITIAL_LARGE_FILES = [
    { id: 'l1', name: '2026_旅行航拍原片.mp4', path: '视频 · Videos', sizeMb: 2480, checked: true },
    { id: 'l2', name: '设计素材归档_合集.zip', path: '下载 · Downloads', sizeMb: 1620, checked: true },
    { id: 'l3', name: '安装包_旧版SDK.iso', path: '下载 · Downloads', sizeMb: 1140, checked: true },
    { id: 'l4', name: '项目演示录屏_高清.mkv', path: '桌面 · Desktop', sizeMb: 890, checked: false },
  ];

  const TOP_APPS = [
    { name: 'Visual Studio / Build Tools', sizeGb: 9.4, pct: 92 },
    { name: '微信本地聊天数据', sizeGb: 7.8, pct: 76 },
    { name: 'Docker Desktop 镜像缓存', sizeGb: 6.2, pct: 61 },
    { name: 'Adobe Photoshop 2025', sizeGb: 4.5, pct: 44 },
  ];

  const INITIAL_EMPTY_RESULTS = [
    { id: 'e1', name: '旧项目归档\\空子目录 (折叠 3 层)', path: 'C:\\Users\\Demo\\Documents\\旧项目归档', checked: true },
    { id: 'e2', name: '临时解压包_2025', path: 'C:\\Users\\Demo\\Downloads\\临时解压包_2025', checked: true },
    { id: 'e3', name: '未命名文件夹 (2)', path: 'C:\\Users\\Demo\\Desktop\\未命名文件夹 (2)', checked: true },
    { id: 'e4', name: '导出素材缓存\\空目录', path: 'C:\\Users\\Demo\\Pictures\\导出素材缓存', checked: true },
  ];

  function clone(v) {
    return JSON.parse(JSON.stringify(v));
  }

  function formatSize(mb) {
    if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`;
    return `${Math.round(mb)} MB`;
  }

  let state = createInitialState();
  let timer = null;

  function createInitialState() {
    return {
      theme: 'light', // light | dark
      mode: 'cache',  // cache | deep | large | empty
      phase: 'idle',  // idle | running | results
      drawerOpen: false,
      largeTab: 'files',
      progress: 0,
      logs: [],
      freeGb: 205.0,
      totalGb: 475.0,
      releasedMbTotal: 0,
      cacheItems: clone(INITIAL_CACHE_ITEMS),
      deepItems: clone(INITIAL_DEEP_ITEMS),
      largeFiles: clone(INITIAL_LARGE_FILES),
      emptyResults: clone(INITIAL_EMPTY_RESULTS),
      emptyScanned: false,
      statusText: '待机中 · 点击下方按钮体验扫描或深度清理',
    };
  }

  const els = {
    simWindow: document.getElementById('sim-window'),
    themeIndicator: document.getElementById('theme-indicator'),
    themeIcon: document.getElementById('sim-theme-icon'),
    statusDot: document.getElementById('sim-status-dot'),
    statusText: document.getElementById('sim-status-text'),
    workspace: document.getElementById('sim-workspace'),
    modalBackdrop: document.getElementById('sim-modal-backdrop'),
    modal: document.getElementById('sim-modal'),
  };

  function clearTimer() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function setStatus(text, busy = false) {
    state.statusText = text;
    els.statusText.textContent = text;
    els.statusDot.classList.toggle('busy', busy);
  }

  function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    renderAll();
  }

  function switchMode(mode) {
    clearTimer();
    state.mode = mode;
    state.phase = 'idle';
    const hints = {
      cache: '待机中 · 9 大类安全白名单，绝不误碰个人文件',
      deep: '深度大扫除 · 休眠文件与系统缓存最高可释 17+ GB',
      large: 'C 盘瘦身 · 大文件三步防丢转存 D 盘与软件排行',
      empty: '空文件夹整理 · 自动跳过 .git 与 node_modules',
    };
    setStatus(hints[mode], false);
    renderAll();
  }

  function updateChrome() {
    els.simWindow.dataset.theme = state.theme;
    els.themeIndicator.textContent = state.theme === 'light' ? '银白液态玻璃 · 浅色' : '深空黑曜玻璃 · 深色';
    els.themeIcon.innerHTML = state.theme === 'light'
      ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
      : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/>';
    els.statusText.textContent = state.statusText;
    document.querySelectorAll('.mac-nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
  }

  function runAnimatedTask(steps, onDone) {
    clearTimer();
    state.phase = 'running';
    state.progress = 8;
    state.logs = [steps[0]];
    setStatus('正在执行任务，请稍候…', true);
    renderWorkspace();

    let idx = 1;
    timer = setInterval(() => {
      if (idx < steps.length) {
        state.logs.push(steps[idx]);
        state.progress = Math.min(96, Math.round(((idx + 1) / steps.length) * 95));
        idx += 1;
        renderWorkspace();
      } else {
        clearTimer();
        state.progress = 100;
        onDone();
      }
    }, 240);
  }

  function startCacheScan() {
    switchMode('cache');
    runAnimatedTask(
      [
        '[安全校验] 锁定 System32 / Program Files / 个人文档 / 浏览器登录态',
        '[扫描] 用户临时文件 (AppData\\Local\\Temp)...',
        '[扫描] Edge / Chrome 网页静态缓存...',
        '[扫描] VS Code / 飞书 / 钉钉纯缓存目录...',
        '[完成] 共发现可安全释放缓存，等待确认勾选',
      ],
      () => {
        state.phase = 'results';
        setStatus('扫描完成 · 核对清单后可选择回收站或直删', false);
        renderAll();
      }
    );
  }

  function openModal(html) {
    els.modal.innerHTML = html;
    els.modalBackdrop.hidden = false;
  }

  function closeModal() {
    els.modalBackdrop.hidden = true;
    els.modal.innerHTML = '';
  }

  function renderCacheView() {
    if (state.phase === 'running') {
      els.workspace.innerHTML = `
        <div class="sim-console">
          <strong>正在高速扫描安全白名单… (${state.progress}%)</strong>
          <div class="sim-progress-track"><div class="sim-progress-fill" style="width:${state.progress}%"></div></div>
          <div class="sim-log-box">${state.logs.map((l) => `<div>${l}</div>`).join('')}</div>
        </div>
      `;
      return;
    }

    if (state.phase === 'results') {
      const checked = state.cacheItems.filter((i) => i.checked);
      const totalMb = checked.reduce((s, i) => s + i.sizeMb, 0);
      els.workspace.innerHTML = `
        <div class="sim-list-card">
          ${state.cacheItems.map((item) => `
            <label class="sim-row">
              <span class="sim-row-left">
                <input type="checkbox" data-cache-id="${item.id}" ${item.checked ? 'checked' : ''} />
                <span class="sim-row-text">
                  <strong>${item.name}</strong>
                  <small>${item.detail}</small>
                </span>
              </span>
              <span class="sim-row-size tnum">${formatSize(item.sizeMb)}</span>
            </label>
          `).join('')}
        </div>
        <div class="sim-action-bar">
          <div class="sim-action-summary">已选 <strong>${checked.length}</strong> 项 · 预计释放 <strong class="tnum">${formatSize(totalMb)}</strong></div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="sim-btn-soft" id="sim-back-home">返回</button>
            <button type="button" class="sim-btn-primary" id="sim-clean-cache" ${totalMb === 0 ? 'disabled' : ''}>开始清理</button>
          </div>
        </div>
      `;
      return;
    }

    const usedPct = ((state.totalGb - state.freeGb) / state.totalGb) * 100;
    const radius = 40;
    const circ = 2 * Math.PI * radius;
    const offset = circ * (1 - usedPct / 100);

    els.workspace.innerHTML = `
      <div class="sim-hero-card">
        <div class="sim-ring-wrap">
          <svg class="sim-ring-svg" viewBox="0 0 102 102">
            <defs>
              <linearGradient id="simRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#1b88ff"/>
                <stop offset="100%" stop-color="#06b6d4"/>
              </linearGradient>
            </defs>
            <circle class="sim-ring-track" cx="51" cy="51" r="${radius}"></circle>
            <circle class="sim-ring-fill" cx="51" cy="51" r="${radius}" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
          </svg>
          <div class="sim-ring-center">
            <strong class="tnum">${state.freeGb.toFixed(1)} GB</strong>
            <span>已用 ${usedPct.toFixed(1)}%</span>
          </div>
        </div>

        <h3 class="sim-hero-title">${state.releasedMbTotal > 0 ? `本次已释放 ${formatSize(state.releasedMbTotal)}` : 'C: 盘状态健康，随时释放冗余缓存'}</h3>
        <p class="sim-hero-sub">仅扫描 9 大类安全白名单目录，硬拦截系统与个人文档；如需释放 10～30 GB，可切换到左侧「深度大扫除」。</p>

        <div class="sim-disk-pills">
          <span class="sim-disk-pill tnum">C: 已用 ${usedPct.toFixed(1)}%</span>
          <span class="sim-disk-pill tnum">D: 已用 63.7%</span>
          <span class="sim-disk-pill">4 重红线保护</span>
        </div>

        <div class="sim-cta-row">
          <button type="button" class="sim-btn-primary" id="sim-start-scan">立即扫描临时缓存</button>
          <button type="button" class="sim-btn-soft" id="sim-goto-deep">⚡ 深度大扫除 →</button>
        </div>
      </div>

      <div class="sim-drawer">
        <button type="button" class="sim-drawer-head" id="sim-toggle-drawer">
          <span>安全扫描白名单（9 大类）· 绝对保护禁区（4 类）</span>
          <span>${state.drawerOpen ? '收起 ▴' : '展开 ▾'}</span>
        </button>
        ${state.drawerOpen ? `
          <div class="sim-drawer-body">
            ${SCOPE_CATEGORIES.map((c) => `
              <div class="sim-scope-chip">
                <span>${c.name}</span>
                <span class="sim-dot ${c.warn ? 'warn' : ''}"></span>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderDeepView() {
    if (state.phase === 'running') {
      els.workspace.innerHTML = `
        <div class="sim-console">
          <strong>正在通过单次 UAC 授权执行深度大扫除… (${state.progress}%)</strong>
          <div class="sim-progress-track"><div class="sim-progress-fill" style="width:${state.progress}%"></div></div>
          <div class="sim-log-box">${state.logs.map((l) => `<div>${l}</div>`).join('')}</div>
        </div>
      `;
      return;
    }

    const checked = state.deepItems.filter((i) => i.checked && i.sizeMb > 0);
    const totalMb = checked.reduce((s, i) => s + i.sizeMb, 0);
    const hiberItem = state.deepItems.find((i) => i.id === 'd1');

    els.workspace.innerHTML = `
      <div class="sim-kpi-row">
        <div class="sim-kpi">
          <span>C 盘当前可用</span>
          <strong class="tnum">${state.freeGb.toFixed(1)} GB</strong>
        </div>
        <div class="sim-kpi">
          <span>预计深度释放</span>
          <strong class="tnum" style="color:var(--w-accent);">${formatSize(totalMb)}</strong>
        </div>
        <div class="sim-kpi">
          <span>休眠文件状态</span>
          <strong class="tnum">${hiberItem && hiberItem.sizeMb > 0 ? formatSize(hiberItem.sizeMb) : '已释放'}</strong>
        </div>
      </div>

      <div class="sim-list-card">
        ${state.deepItems.map((item) => `
          <label class="sim-row">
            <span class="sim-row-left">
              <input type="checkbox" data-deep-id="${item.id}" ${item.checked && item.sizeMb > 0 ? 'checked' : ''} ${item.sizeMb === 0 ? 'disabled' : ''} />
              <span class="sim-row-text">
                <strong>${item.name}</strong>
                <small>${item.sizeMb === 0 ? '已完成清理' : item.detail}</small>
              </span>
            </span>
            <span class="sim-row-size tnum">${item.sizeMb === 0 ? '0 B' : formatSize(item.sizeMb)}</span>
          </label>
        `).join('')}
      </div>

      <div class="sim-action-bar">
        <div class="sim-action-summary">已勾选 <strong>${checked.length}</strong> 项 · 零个人数据风险</div>
        <button type="button" class="sim-btn-primary" id="sim-run-deep" ${totalMb === 0 ? 'disabled' : ''}>查看影响并深度清理</button>
      </div>
    `;
  }

  function renderLargeView() {
    if (state.phase === 'running') {
      els.workspace.innerHTML = `
        <div class="sim-console">
          <strong>正在安全转存至 D 盘（复制 → 校验一致 → 原文件入回收站）… (${state.progress}%)</strong>
          <div class="sim-progress-track"><div class="sim-progress-fill" style="width:${state.progress}%"></div></div>
          <div class="sim-log-box">${state.logs.map((l) => `<div>${l}</div>`).join('')}</div>
        </div>
      `;
      return;
    }

    const segHtml = `
      <div class="sim-seg">
        <button type="button" data-large-tab="files" class="${state.largeTab === 'files' ? 'active' : ''}">C 盘大文件转存</button>
        <button type="button" data-large-tab="apps" class="${state.largeTab === 'apps' ? 'active' : ''}">高占用软件排行</button>
      </div>
    `;

    if (state.largeTab === 'apps') {
      els.workspace.innerHTML = `
        ${segHtml}
        <div class="sim-list-card">
          ${TOP_APPS.map((a) => `
            <div class="sim-row" style="cursor:default;">
              <div class="sim-row-text" style="flex:1;">
                <strong>${a.name}</strong>
                <div class="sim-app-bar"><i style="width:${a.pct}%"></i></div>
              </div>
              <span class="sim-row-size tnum">${a.sizeGb.toFixed(1)} GB</span>
            </div>
          `).join('')}
        </div>
      `;
      return;
    }

    const checked = state.largeFiles.filter((i) => i.checked);
    const totalMb = checked.reduce((s, i) => s + i.sizeMb, 0);

    els.workspace.innerHTML = `
      ${segHtml}
      <div class="sim-list-card">
        ${state.largeFiles.length === 0
          ? '<div class="sim-row"><div class="sim-row-text"><strong>选中大文件已全部安全转存至 D 盘</strong><small>原文件已移入回收站，核对无误后可清空回收站。</small></div></div>'
          : state.largeFiles.map((f) => `
            <label class="sim-row">
              <span class="sim-row-left">
                <input type="checkbox" data-large-id="${f.id}" ${f.checked ? 'checked' : ''} />
                <span class="sim-row-text">
                  <strong>${f.name}</strong>
                  <small>${f.path}</small>
                </span>
              </span>
              <span class="sim-row-size tnum">${formatSize(f.sizeMb)}</span>
            </label>
          `).join('')}
      </div>
      <div class="sim-action-bar">
        <div class="sim-action-summary">已选 <strong>${checked.length}</strong> 个 · 预计腾出 <strong class="tnum">${formatSize(totalMb)}</strong></div>
        <button type="button" class="sim-btn-primary" id="sim-move-large" ${totalMb === 0 ? 'disabled' : ''}>安全转存到 D 盘</button>
      </div>
    `;
  }

  function renderEmptyView() {
    if (!state.emptyScanned) {
      els.workspace.innerHTML = `
        <div class="sim-hero-card">
          <h3 class="sim-hero-title">整理用户目录中的冗余空文件夹</h3>
          <p class="sim-hero-sub">自动保护 .git、node_modules 与系统软链接，套娃空目录自动折叠为顶层一项展示。</p>
          <div class="sim-disk-pills">
            <span class="sim-disk-pill">桌面</span>
            <span class="sim-disk-pill">下载</span>
            <span class="sim-disk-pill">文档</span>
            <span class="sim-disk-pill">图片</span>
          </div>
          <button type="button" class="sim-btn-primary" id="sim-scan-empty">扫描空文件夹</button>
        </div>
      `;
      return;
    }

    const checked = state.emptyResults.filter((i) => i.checked);
    els.workspace.innerHTML = `
      <div class="sim-list-card">
        ${state.emptyResults.length === 0
          ? '<div class="sim-row"><div class="sim-row-text"><strong>空文件夹已全部清理干净</strong><small>所有已删空目录均已安全移入 Windows 回收站。</small></div></div>'
          : state.emptyResults.map((e) => `
            <label class="sim-row">
              <span class="sim-row-left">
                <input type="checkbox" data-empty-id="${e.id}" ${e.checked ? 'checked' : ''} />
                <span class="sim-row-text">
                  <strong>${e.name}</strong>
                  <small>${e.path}</small>
                </span>
              </span>
              <span class="sim-row-size">空目录</span>
            </label>
          `).join('')}
      </div>
      <div class="sim-action-bar">
        <div class="sim-action-summary">已选 <strong>${checked.length}</strong> 个空目录</div>
        <button type="button" class="sim-btn-primary" id="sim-clean-empty" ${checked.length === 0 ? 'disabled' : ''}>移入回收站</button>
      </div>
    `;
  }

  function renderWorkspace() {
    if (state.mode === 'cache') renderCacheView();
    else if (state.mode === 'deep') renderDeepView();
    else if (state.mode === 'large') renderLargeView();
    else renderEmptyView();
  }

  function renderAll() {
    updateChrome();
    renderWorkspace();
  }

  // 事件委托
  els.workspace.addEventListener('click', (e) => {
    const t = e.target;
    if (t.id === 'sim-start-scan') startCacheScan();
    if (t.id === 'sim-goto-deep') switchMode('deep');
    if (t.id === 'sim-toggle-drawer' || t.closest('#sim-toggle-drawer')) {
      state.drawerOpen = !state.drawerOpen;
      renderWorkspace();
    }
    if (t.id === 'sim-back-home') {
      state.phase = 'idle';
      setStatus('待机中 · 点击下方按钮体验扫描或深度清理', false);
      renderAll();
    }
    if (t.id === 'sim-clean-cache') {
      const checked = state.cacheItems.filter((i) => i.checked);
      const totalMb = checked.reduce((s, i) => s + i.sizeMb, 0);
      openModal(`
        <h4>确认清理 ${formatSize(totalMb)} 缓存？</h4>
        <p>所有选中项均为白名单安全缓存。默认推荐使用 120 项微批引擎移入回收站，随时可还原。</p>
        <div class="sim-modal-actions">
          <button type="button" class="sim-btn-soft" data-modal-close>取消</button>
          <button type="button" class="sim-btn-primary" data-confirm-cache>移入回收站并释放</button>
        </div>
      `);
    }
    if (t.id === 'sim-run-deep') {
      const checked = state.deepItems.filter((i) => i.checked && i.sizeMb > 0);
      const totalMb = checked.reduce((s, i) => s + i.sizeMb, 0);
      openModal(`
        <h4>深度大扫除影响确认 (${formatSize(totalMb)})</h4>
        <p>本次仅清理系统可再生缓存与休眠文件，绝不触碰任何个人文档、照片或软件配置。确认后仅弹一次 UAC 管理员授权。</p>
        <div class="sim-modal-actions">
          <button type="button" class="sim-btn-soft" data-modal-close>取消</button>
          <button type="button" class="sim-btn-primary" data-confirm-deep>确认并深度清理</button>
        </div>
      `);
    }
    if (t.dataset.largeTab) {
      state.largeTab = t.dataset.largeTab;
      renderWorkspace();
    }
    if (t.id === 'sim-move-large') {
      const checked = state.largeFiles.filter((i) => i.checked);
      const totalMb = checked.reduce((s, i) => s + i.sizeMb, 0);
      runAnimatedTask(
        [
          '[1/3] 流式复制选中大文件至 D:\\SaoSaoTransfer\\...',
          '[2/3] 逐字节校验目标文件完整性一致...',
          '[3/3] 将 C 盘原文件安全移入回收站...',
        ],
        () => {
          state.largeFiles = state.largeFiles.filter((i) => !i.checked);
          state.freeGb += totalMb / 1024;
          state.releasedMbTotal += totalMb;
          state.phase = 'idle';
          setStatus(`转存完成 · 已为 C 盘腾出 ${formatSize(totalMb)}`, false);
          renderAll();
        }
      );
    }
    if (t.id === 'sim-scan-empty') {
      state.emptyScanned = true;
      setStatus('已发现 4 个可安全整理的空目录', false);
      renderAll();
    }
    if (t.id === 'sim-clean-empty') {
      const count = state.emptyResults.filter((i) => i.checked).length;
      state.emptyResults = state.emptyResults.filter((i) => !i.checked);
      setStatus(`已将 ${count} 个空目录安全移入回收站`, false);
      renderAll();
    }
  });

  els.workspace.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.cacheId) {
      const item = state.cacheItems.find((i) => i.id === t.dataset.cacheId);
      if (item) item.checked = t.checked;
      renderWorkspace();
    }
    if (t.dataset.deepId) {
      const item = state.deepItems.find((i) => i.id === t.dataset.deepId);
      if (item) item.checked = t.checked;
      renderWorkspace();
    }
    if (t.dataset.largeId) {
      const item = state.largeFiles.find((i) => i.id === t.dataset.largeId);
      if (item) item.checked = t.checked;
      renderWorkspace();
    }
    if (t.dataset.emptyId) {
      const item = state.emptyResults.find((i) => i.id === t.dataset.emptyId);
      if (item) item.checked = t.checked;
      renderWorkspace();
    }
  });

  els.modalBackdrop.addEventListener('click', (e) => {
    const t = e.target;
    if (t === els.modalBackdrop || t.hasAttribute('data-modal-close')) {
      closeModal();
      return;
    }
    if (t.hasAttribute('data-confirm-cache')) {
      const checked = state.cacheItems.filter((i) => i.checked);
      const totalMb = checked.reduce((s, i) => s + i.sizeMb, 0);
      closeModal();
      runAnimatedTask(
        [
          '[引擎] 启动 120 项微批高速回收站引擎...',
          '[清理] 正在安全移入 Windows 回收站...',
          `[完成] 成功释放 ${formatSize(totalMb)}，所有个人数据完好无损`,
        ],
        () => {
          state.cacheItems = state.cacheItems.filter((i) => !i.checked);
          state.freeGb += totalMb / 1024;
          state.releasedMbTotal += totalMb;
          state.phase = 'idle';
          setStatus(`清理完成 · 本次已释放 ${formatSize(totalMb)}`, false);
          renderAll();
        }
      );
    }
    if (t.hasAttribute('data-confirm-deep')) {
      const checked = state.deepItems.filter((i) => i.checked && i.sizeMb > 0);
      const totalMb = checked.reduce((s, i) => s + i.sizeMb, 0);
      closeModal();
      runAnimatedTask(
        [
          '[UAC] 已通过单次管理员提权校验...',
          '[执行] powercfg /h off 释放系统休眠文件 (hiberfil.sys)...',
          '[执行] 清理 Windows 更新下载缓存与系统临时转储...',
          `[完成] 深度大扫除成功释放 ${formatSize(totalMb)} 空间`,
        ],
        () => {
          state.deepItems.forEach((i) => {
            if (i.checked) {
              i.sizeMb = 0;
              i.checked = false;
            }
          });
          state.freeGb += totalMb / 1024;
          state.releasedMbTotal += totalMb;
          state.phase = 'idle';
          setStatus(`深度大扫除完成 · 实打实腾出 ${formatSize(totalMb)}`, false);
          renderAll();
        }
      );
    }
  });

  document.querySelectorAll('.mac-nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchMode(btn.dataset.mode));
  });

  document.getElementById('sim-theme-btn').addEventListener('click', toggleTheme);
  document.getElementById('btn-top-theme').addEventListener('click', toggleTheme);
  document.getElementById('btn-hero-theme').addEventListener('click', toggleTheme);
  document.getElementById('btn-top-scan').addEventListener('click', () => {
    document.getElementById('preview-stage').scrollIntoView({ behavior: 'smooth', block: 'center' });
    startCacheScan();
  });
  document.getElementById('btn-hero-scan').addEventListener('click', startCacheScan);
  document.getElementById('btn-top-deep').addEventListener('click', () => {
    document.getElementById('preview-stage').scrollIntoView({ behavior: 'smooth', block: 'center' });
    switchMode('deep');
  });

  function resetDemo() {
    clearTimer();
    const curTheme = state.theme;
    state = createInitialState();
    state.theme = curTheme;
    renderAll();
  }

  document.getElementById('btn-reset-demo').addEventListener('click', resetDemo);
  document.getElementById('sim-reset-btn').addEventListener('click', resetDemo);

  renderAll();
})();

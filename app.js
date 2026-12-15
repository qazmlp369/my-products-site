(() => {
  'use strict';

  // 兜底数据（当直接双击本地 index.html 走 file:// 协议无法 fetch 时自动生效）
  const FALLBACK_MANIFEST = {
    studio: {
      name: 'XP Studio',
      subtitle: 'XP STUDIO · 原创实用软件',
      wechat: 'XPv9010',
      qqGroup: '1090290768',
    },
    products: [
      {
        id: 'daily-tally',
        name: '日常账本',
        version: 'v1.3.2',
        status: 'live',
        platforms: ['Android'],
        accent: '#24A683',
        softBg: '#E8F6F0',
        icon: 'tally',
        tagline: '付完款自动记账，不用手填',
        badges: [
          { text: '无感记账：小米 / vivo / OPPO', tone: 'mint' },
          { text: '荣耀：仅支持手动截屏记账', tone: 'warn' },
        ],
        summary: '平时自用的安卓记账软件，无广告无会员。小米、vivo、OPPO 实测支持微信与支付宝无感自动记账（已修复支付宝碰一下立减重复入账）；荣耀支持手动截屏单图多笔与多图离线识账。已开启代码混淆瘦身至 24.3 MB，支持 App 内检查更新直装覆盖。',
        highlights: [
          '无感自动记账：小米 / 红米、vivo、OPPO 实测可用（立减自动修正实付）',
          '荣耀暂不支持无感记账，支持手动截屏与选图离线识账',
          '支持 App 内检查更新，已下载安装包自动缓存校验直装不重复耗流量',
          '正式签名 + R8 混淆瘦身至 24.3 MB · 免费云同步 · 无广告',
        ],
        entryUrl: './apps/daily-tally/',
        entryLabel: '在线交互体验',
        downloadUrl: 'https://wwbdc.lanzoub.com/ikXUn4ju9uyh',
        downloadCode: '7vjn',
        downloadLabel: '国内免登录下载 (24.3 MB · 码 7vjn)',
        updatedAt: '2026-12-09',
      },
      {
        id: 'c-drive-cleaner',
        name: '扫扫团子 · C盘清理',
        version: 'v2.0.1',
        status: 'live',
        platforms: ['Windows'],
        accent: '#2563EB',
        softBg: '#EAF1FF',
        icon: 'cleaner',
        tagline: '扫清 C 盘冗余缓存与大文件，绝不误碰重要资料',
        badges: [
          { text: 'Windows 10/11 64位', tone: 'mint' },
          { text: '4重红线保护 · 可还原', tone: '' },
        ],
        summary: '平时自用的 Windows 桌面 C 盘清理与瘦身工具，无广告无后台常驻。只读扫描白名单目录，支持 120 项微批高速回收站与 24 路并发彻底删除双模式，还能把 C 盘大文件校验后安全转存到 D 盘。',
        highlights: [
          '4 重红线硬拦截系统、程序本体、个人文档与浏览器登录态',
          '支持 120 项微批高速移入回收站与 24 路并发彻底删除自由选择',
          'C 盘大文件三步防丢转存 D 盘，并附带 C 盘高占用软件排行',
          '内置云境浅色 / 黑曜深色双主题，可安装至 D 盘、无后台常驻',
        ],
        entryUrl: './apps/c-drive-cleaner/',
        entryLabel: '查看演示与介绍',
        downloadUrl: 'https://github.com/qazmlp369/my-products-site/releases/download/c-drive-cleaner-v2.0.1/c-drive-cleaner-v2.0.1-setup.exe',
        downloadLabel: '下载安装包 (96.9 MB)',
        updatedAt: '2026-12-08',
      },
      {
        id: 'birthday-card',
        name: '拾光礼匣 · 生日小展厅',
        version: 'v1.0.0',
        status: 'live',
        platforms: ['Web', 'Android'],
        accent: '#8C3B38',
        softBg: '#F5EDE4',
        icon: 'default',
        iconPath: './apps/birthday-card/icon.svg',
        tagline: '把照片、礼盒、三层蛋糕和长信放进一间 3D 生日小展厅',
        badges: [
          { text: '手机 / 电脑浏览器直开', tone: 'mint' },
          { text: '端到端加密 · 3 天自动销毁', tone: '' },
        ],
        summary: '高定美术馆手工棉纸风 3D 生日电子贺卡。支持 3D 扇形叠卡/胶片流/纵深转场 3 种画册动效、原地翻面读手记、可拆手工礼盒与刮刮卡、三层高定立体法甜蛋糕 5 支烛火吹灭许愿与漫天礼花、无黑边邮件立即/定时直发与隐私回信，链接端到端加密且最多保存 3 天自动清理。',
        highlights: [
          'Swiper 3D 扇形叠卡、电影胶片流与纵深转场（仅制作者可选），轻点照片原地 180° 翻看背面手记',
          '4K 三层高定立体法甜蛋糕 + 5 支高低错落蜡烛，支持划过/点击/麦克风真实吹灭并绽放漫天礼花',
          '无黑边纯白棉纸邮件模板，支持 QQ 邮箱立即/定时发送与隐私脱敏双向回信，进门自动柔和配乐',
          'AES-GCM 256-bit 端到端加密封存，定时发送等待期不计入有效期，发出后保存 3 天自动销毁',
        ],
        entryUrl: './apps/birthday-card/',
        entryLabel: '立即在线制作 / 打开展厅',
        downloadUrl: '',
        downloadLabel: '网页版打开即用（安卓版 10.8 MB 即将上架）',
        updatedAt: '2026-12-13',
      },
    ],
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /** 高定 Squircle 应用图标（为每款产品提供精致矢量，支持自定义 iconPath） */
  function renderAppIcon(p) {
    if (p.iconPath) {
      return `<img src="${escapeHtml(p.iconPath)}" alt="" />`;
    }
    if (p.icon === 'tally') {
      return `
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <linearGradient id="tallyBg" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#EFFBF5"/>
              <stop offset="100%" stop-color="#DAF4E7"/>
            </linearGradient>
            <linearGradient id="tallyBody" x1="20" y1="14" x2="80" y2="86" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#6CE0BE"/>
              <stop offset="100%" stop-color="#36B893"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#tallyBg)"/>
          <path d="M50 18C33 18 20 35 20 57c0 17 11 27 30 27s30-10 30-27C80 35 67 18 50 18Z" fill="url(#tallyBody)"/>
          <circle cx="39" cy="49" r="4.2" fill="#1B1D21"/>
          <circle cx="61" cy="49" r="4.2" fill="#1B1D21"/>
          <path d="M44 59c2.2 2.4 9.8 2.4 12 0" stroke="#1B1D21" stroke-width="3" stroke-linecap="round" fill="none"/>
          <circle cx="74" cy="74" r="15" fill="#1D1D1F"/>
          <text x="74" y="80" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="800" font-family="sans-serif">¥</text>
        </svg>
      `;
    }
    if (p.icon === 'cleaner') {
      return `
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <linearGradient id="cleanerBg" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#2563EB"/>
              <stop offset="100%" stop-color="#0EA5E9"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#cleanerBg)"/>
          <path d="M50 22l6.2 17.8L74 46l-17.8 6.2L50 70l-6.2-17.8L26 46l17.8-6.2L50 22Z" fill="#FFFFFF"/>
          <circle cx="71" cy="71" r="6" fill="#BAE6FD"/>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <rect width="100" height="100" fill="#1D1D1F"/>
        <rect x="24" y="24" width="22" height="22" rx="6" fill="#FFFFFF"/>
        <rect x="54" y="24" width="22" height="22" rx="6" fill="rgba(255,255,255,0.45)"/>
        <rect x="24" y="54" width="22" height="22" rx="6" fill="rgba(255,255,255,0.45)"/>
        <circle cx="65" cy="65" r="11" fill="#FFFFFF"/>
      </svg>
    `;
  }

  /** 为每款产品渲染专属 Apple 风格视觉陈列舞台 */
  function renderProductStage(p) {
    if (p.id === 'daily-tally') {
      return `
        <a class="visual-tally-link" href="${escapeHtml(p.entryUrl)}" aria-label="打开日常账本在线交互体验">
          <div class="iphone-shell">
            <span class="iphone-btn-side left-1" aria-hidden="true"></span>
            <span class="iphone-btn-side left-2" aria-hidden="true"></span>
            <span class="iphone-btn-side right-1" aria-hidden="true"></span>
            <div class="iphone-screen">
              <div class="iphone-statusbar" aria-hidden="true">
                <span class="sb-time">14:28</span>
                <span class="sb-island"></span>
                <span class="sb-icons">
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor"><rect x="0" y="6" width="2.2" height="4" rx="0.8"/><rect x="3.5" y="4.2" width="2.2" height="5.8" rx="0.8"/><rect x="7" y="2.2" width="2.2" height="7.8" rx="0.8"/><rect x="10.5" y="0" width="2.2" height="10" rx="0.8"/></svg>
                  <svg width="18" height="10" viewBox="0 0 18 10" fill="none"><rect x="0.6" y="1" width="14.2" height="8" rx="2.2" stroke="currentColor" stroke-width="1.2"/><rect x="2.2" y="2.6" width="10.4" height="4.8" rx="1" fill="currentColor"/><path d="M16.2 3.4v3.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>
                </span>
              </div>

              <div class="tally-toast-banner">
                <div class="tally-toast-top">
                  <span class="tally-toast-source"><i class="live-dot"></i>支付宝碰一下 · 自动入账</span>
                  <span class="tally-toast-tag">立减修正</span>
                </div>
                <div class="tally-toast-main">
                  <div class="tally-toast-merchant">
                    <strong>校园超市</strong>
                    <span>日用百货 · 刚刚</span>
                  </div>
                  <div class="tally-toast-price">-¥4.85</div>
                </div>
              </div>

              <div class="tally-ledger-card">
                <div class="tally-ledger-head">
                  <span>12月支出</span>
                  <span class="tally-ledger-book">默认账本</span>
                </div>
                <div class="tally-ledger-total">¥757.70</div>
                <div class="tally-budget-track" aria-hidden="true">
                  <span class="tally-budget-fill"></span>
                </div>
                <div class="tally-budget-meta">
                  <span>预算 ¥2,000</span>
                  <span>剩余 62%</span>
                </div>
              </div>

              <div class="tally-feed-card">
                <div class="tally-feed-head">今天</div>
                <div class="tally-feed-row">
                  <span class="feed-dot" style="background:#10B981"></span>
                  <div class="feed-info">
                    <strong>校园超市</strong>
                    <span>日用 · 11:58</span>
                  </div>
                  <span class="feed-amt">-4.85</span>
                </div>
                <div class="tally-feed-row">
                  <span class="feed-dot" style="background:#F59E0B"></span>
                  <div class="feed-info">
                    <strong>瑞幸咖啡</strong>
                    <span>饮品 · 09:16</span>
                  </div>
                  <span class="feed-amt">-9.90</span>
                </div>
                <div class="tally-feed-row">
                  <span class="feed-dot" style="background:#3B82F6"></span>
                  <div class="feed-info">
                    <strong>地铁出行</strong>
                    <span>交通 · 08:32</span>
                  </div>
                  <span class="feed-amt">-4.00</span>
                </div>
              </div>
            </div>
          </div>
        </a>
      `;
    }

    if (p.id === 'c-drive-cleaner') {
      return `
        <div class="mock-desktop-wrap" data-cleaner-preview>
          <div class="mock-desktop-bar">
            <span class="win-dots" aria-hidden="true">
              <i style="background:#FF5F56"></i>
              <i style="background:#FFBD2E"></i>
              <i style="background:#27C93F"></i>
            </span>
            <button type="button" class="theme-toggle-chip" data-toggle-cleaner-theme>切换黑曜深色</button>
          </div>
          <a href="${escapeHtml(p.entryUrl)}" class="mock-desktop-shots" style="display:block;" aria-label="查看扫扫团子桌面预览">
            <img src="./apps/c-drive-cleaner/assets/shot-frost-home.jpg" alt="扫扫团子云境浅色界面" loading="lazy" />
            <img class="shot-dark" src="./apps/c-drive-cleaner/assets/shot-obsidian-home.jpg" alt="扫扫团子黑曜深色界面" loading="lazy" />
          </a>
        </div>
      `;
    }

    if (p.id === 'birthday-card') {
      return `
        <a href="${escapeHtml(p.entryUrl)}" class="mock-gallery-stage" style="text-decoration:none;" aria-label="进入拾光礼匣 3D 生日小展厅">
          <div class="gallery-card-stack">
            <div class="gallery-polaroid back-left" aria-hidden="true"></div>
            <div class="gallery-polaroid back-right" aria-hidden="true"></div>
            <div class="gallery-polaroid front">
              <div class="gallery-front-top">
                <span>GALLERY · 3D</span>
                <span>AES-256</span>
              </div>
              <div class="gallery-front-center">
                <img src="./apps/birthday-card/icon.svg" alt="" />
                <div>
                  <div class="gallery-front-title">拾光礼匣</div>
                  <div class="gallery-front-sub">3D 扇形叠卡 · 三层蛋糕 · 双向回信</div>
                </div>
              </div>
              <div class="gallery-front-bar">
                <span>手工棉纸风展厅</span>
                <span>3 天后自动销毁</span>
              </div>
            </div>
          </div>
        </a>
      `;
    }

    // 未来新产品若提供 previewImage 则自动展示视窗图，否则优雅展示核心亮点列表
    if (p.previewImage) {
      return `
        <a href="${escapeHtml(p.entryUrl || '#')}" class="mock-desktop-wrap" style="display:block;text-decoration:none;">
          <div class="mock-desktop-shots">
            <img src="${escapeHtml(p.previewImage)}" alt="${escapeHtml(p.name)}" loading="lazy" />
          </div>
        </a>
      `;
    }
    const items = (p.highlights || []).slice(0, 3).map((h) => `<li>${escapeHtml(h)}</li>`).join('');
    return `
      <div class="mock-generic-stage">
        <ul>${items}</ul>
      </div>
    `;
  }

  let manifest = FALLBACK_MANIFEST;
  let currentPlatform = 'all';
  let toastTimer = null;
  let revealObserver = null;

  function showToast(text) {
    const el = document.getElementById('apple-toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function copyWechat() {
    const wx = (manifest.studio && manifest.studio.wechat) || 'XPv9010';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(wx).catch(() => {});
    }
    showToast(`已复制微信号 ${wx}`);
  }

  function copyQqGroup() {
    const qq = (manifest.studio && manifest.studio.qqGroup) || '1090290768';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(qq).catch(() => {});
    }
    showToast(`已复制 QQ 学习交流群号 ${qq}`);
  }

  /** 更新分段控制器底层物理滑块位置 */
  function syncSegmentedIndicator() {
    const bar = document.getElementById('filter-bar');
    const indicator = document.getElementById('segmented-indicator');
    const active = bar && bar.querySelector('.seg-btn.active');
    if (!bar || !indicator || !active) return;
    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.transform = `translateX(${active.offsetLeft - 4}px)`;
  }

  /** 绑定卡片微光跟踪与滚动入场渐现 */
  function attachCardInteractions() {
    if (revealObserver) revealObserver.disconnect();
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
      );
      reveals.forEach((el) => revealObserver.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('in-view'));
    }

    document.querySelectorAll('.stage-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  /** 打开 Apple 风格 Quick Look 快速详情浮层 */
  function openQuickLook(productId) {
    const p = (manifest.products || []).find((item) => item.id === productId);
    if (!p) return;
    const backdrop = document.getElementById('ql-backdrop');
    const dialog = document.getElementById('ql-dialog');
    const badges = (p.badges || []).map((b) => {
      const cls = b.tone === 'mint' ? ' tone-mint' : (b.tone === 'warn' ? ' tone-warn' : '');
      return `<span class="spec-chip${cls}">${escapeHtml(b.text)}</span>`;
    }).join('');
    const highlights = (p.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join('');

    dialog.innerHTML = `
      <div class="ql-head">
        <div class="ql-head-left">
          <div class="squircle-icon" style="background:${escapeHtml(p.softBg || '#F5F5F7')};">${renderAppIcon(p)}</div>
          <div>
            <h2 class="ql-title" id="ql-title">${escapeHtml(p.name)}</h2>
            <p class="ql-sub">${escapeHtml(p.version || '')} · ${(p.platforms || []).map(escapeHtml).join(' / ')}</p>
          </div>
        </div>
        <button type="button" class="ql-close" id="ql-close-btn" aria-label="关闭">×</button>
      </div>
      ${badges ? `<div class="spec-chips" style="margin-bottom:14px;">${badges}</div>` : ''}
      <p class="ql-summary">${escapeHtml(p.summary)}</p>
      ${highlights ? `<ul class="ql-list">${highlights}</ul>` : ''}
      <div class="ql-footer">
        <span class="ql-meta">${p.updatedAt ? `最近更新：${escapeHtml(p.updatedAt)}` : ''}</span>
        <div class="stage-actions" style="gap:12px;">
          ${p.entryUrl ? `<a class="apple-btn-primary" href="${escapeHtml(p.entryUrl)}">${escapeHtml(p.entryLabel || '打开页面')}</a>` : ''}
          ${p.downloadUrl ? `<a class="apple-link-cta" href="${escapeHtml(p.downloadUrl)}"${p.downloadCode ? ` target="_blank" rel="noopener noreferrer" data-download-code="${escapeHtml(p.downloadCode)}"` : ''}>${escapeHtml(p.downloadLabel || '立即下载')}<span class="chev">›</span></a>` : ''}
        </div>
      </div>
    `;
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('ql-close-btn').addEventListener('click', closeQuickLook);
  }

  function closeQuickLook() {
    const backdrop = document.getElementById('ql-backdrop');
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /** 打开 Apple 风格「鼓励作者 / 请喝杯咖啡」双收款码放大浮层 */
  function openSupportModal(initialMethod = 'wechat') {
    const backdrop = document.getElementById('ql-backdrop');
    const dialog = document.getElementById('ql-dialog');
    const channels = {
      wechat: {
        label: '微信支付',
        src: './assets/donate-wechat.jpg',
        caption: '打开微信扫一扫（手机端可直接长按识别）· Sean Peng(*鹏)',
      },
      alipay: {
        label: '支付宝',
        src: './assets/donate-alipay.jpg',
        caption: '打开支付宝扫一扫（手机端可直接保存后识别）· *鹏',
      },
    };
    let current = initialMethod === 'alipay' ? 'alipay' : 'wechat';

    function renderSupportDialog() {
      const ch = channels[current];
      dialog.innerHTML = `
        <div class="ql-head">
          <div class="ql-head-left">
            <div class="squircle-icon" style="background:#FFF3E5;color:#9A5B1F;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>
            </div>
            <div>
              <h2 class="ql-title" id="ql-title">请作者喝杯咖啡</h2>
              <p class="ql-sub">所有软件免费无广告 · 金额随意，谢谢你的鼓励</p>
            </div>
          </div>
          <button type="button" class="ql-close" id="ql-close-btn" aria-label="关闭">×</button>
        </div>
        <div class="support-modal-body">
          <div class="support-modal-tabs" role="tablist" aria-label="选择打赏方式">
            <button type="button" class="support-tab-btn ${current === 'wechat' ? 'active' : ''}" data-pay-tab="wechat">微信支付</button>
            <button type="button" class="support-tab-btn ${current === 'alipay' ? 'active' : ''}" data-pay-tab="alipay">支付宝</button>
          </div>
          <div class="support-modal-qr">
            <img src="${ch.src}" alt="${ch.label}收款码" />
          </div>
          <p class="support-modal-caption">${ch.caption}</p>
        </div>
      `;
      document.getElementById('ql-close-btn').addEventListener('click', closeQuickLook);
      dialog.querySelectorAll('[data-pay-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          current = btn.dataset.payTab === 'alipay' ? 'alipay' : 'wechat';
          renderSupportDialog();
        });
      });
    }

    renderSupportDialog();
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function renderNavLinks(allProducts) {
    const nav = document.getElementById('nav-links');
    if (!nav) return;
    nav.innerHTML = allProducts
      .map((p) => `<a class="nav-link" href="#card-${escapeHtml(p.id)}">${escapeHtml(p.name.split(' · ')[0])}</a>`)
      .join('');
  }

  function render() {
    const grid = document.getElementById('product-grid');
    const studio = manifest.studio || FALLBACK_MANIFEST.studio;
    const allProducts = Array.isArray(manifest.products) ? manifest.products : [];

    document.getElementById('studio-name').textContent = 'XP Studio';
    document.getElementById('product-count-pill').textContent = `${allProducts.length} 款作品`;
    const wx = studio.wechat || 'XPv9010';
    const qq = studio.qqGroup || '1090290768';
    document.getElementById('footer-wx').textContent = wx;
    const footerQq = document.getElementById('footer-qq');
    if (footerQq) footerQq.textContent = qq;
    const supportQq = document.getElementById('support-qq-group');
    if (supportQq) supportQq.textContent = qq;
    renderNavLinks(allProducts);

    const list = currentPlatform === 'all'
      ? allProducts
      : allProducts.filter((p) => Array.isArray(p.platforms) && p.platforms.includes(currentPlatform));

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">该平台分类下暂时还没有作品，敬请期待后续更新。</div>`;
      return;
    }

    grid.innerHTML = list.map((p, index) => {
      const isFeatured = index === 0;
      const platforms = (p.platforms || []).join(' · ');
      const badges = (p.badges || []).slice(0, 2).map((b) => {
        const cls = b.tone === 'mint' ? ' tone-mint' : (b.tone === 'warn' ? ' tone-warn' : '');
        return `<span class="spec-chip${cls}">${escapeHtml(b.text)}</span>`;
      }).join('');

      return `
        <article class="stage-card ${isFeatured ? 'featured' : ''} reveal" id="card-${escapeHtml(p.id)}" data-product-id="${escapeHtml(p.id)}">
          <button type="button" class="quicklook-trigger" data-quicklook="${escapeHtml(p.id)}" title="查看功能详情" aria-label="查看 ${escapeHtml(p.name)} 功能详情">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
          <div class="stage-body">
            <div class="app-icon-row">
              <div class="app-icon-left">
                <div class="squircle-icon" style="background:${escapeHtml(p.softBg || '#FFFFFF')};">${renderAppIcon(p)}</div>
                <div class="meta-pill-stack">
                  <span class="ver-badge">${escapeHtml(p.version || '已上线')}</span>
                  <span class="plat-badge">${escapeHtml(platforms)}</span>
                </div>
              </div>
            </div>

            <h2 class="stage-title">${escapeHtml(p.name)}</h2>
            <p class="stage-tagline">${escapeHtml(p.tagline)}</p>
            ${badges ? `<div class="spec-chips">${badges}</div>` : ''}

            <div class="stage-actions">
              ${p.entryUrl ? `<a class="apple-btn-primary" href="${escapeHtml(p.entryUrl)}">${escapeHtml(p.entryLabel || '了解更多')}</a>` : ''}
              ${p.downloadUrl
                ? `<a class="apple-link-cta" href="${escapeHtml(p.downloadUrl)}"${p.downloadCode ? ` target="_blank" rel="noopener noreferrer" data-download-code="${escapeHtml(p.downloadCode)}"` : ''}>${escapeHtml(p.downloadLabel || '立即下载')}<span class="chev">›</span></a>`
                : `<button type="button" class="apple-link-cta" data-quicklook="${escapeHtml(p.id)}">功能亮点<span class="chev">›</span></button>`}
            </div>
          </div>

          <div class="stage-visual">
            ${renderProductStage(p)}
          </div>
        </article>
      `;
    }).join('');

    attachCardInteractions();
  }

  function bindEvents() {
    // 顶部滚动阴影状态
    const nav = document.getElementById('site-nav');
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 8);
    }, { passive: true });

    // 分段控制器切换（丝滑淡入淡出 + 弹簧滑块）
    document.getElementById('filter-bar').addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn || btn.dataset.platform === currentPlatform) return;
      currentPlatform = btn.dataset.platform;
      document.querySelectorAll('.seg-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      syncSegmentedIndicator();

      const grid = document.getElementById('product-grid');
      grid.classList.add('switching');
      setTimeout(() => {
        render();
        grid.classList.remove('switching');
      }, 150);
    });

    window.addEventListener('resize', syncSegmentedIndicator);

    // 卡片内事件委托：Quick Look 与扫扫团子浅/深主题实时预览切换
    document.getElementById('product-grid').addEventListener('click', (e) => {
      const qlBtn = e.target.closest('[data-quicklook]');
      if (qlBtn) {
        openQuickLook(qlBtn.dataset.quicklook);
        return;
      }
      const themeBtn = e.target.closest('[data-toggle-cleaner-theme]');
      if (themeBtn) {
        const wrap = themeBtn.closest('[data-cleaner-preview]');
        if (!wrap) return;
        const isDark = wrap.classList.toggle('is-dark');
        themeBtn.textContent = isDark ? '切换云境浅色' : '切换黑曜深色';
      }
    });

    // 全局点击带提取码的网盘下载链接时，自动复制提取码并弹出提示
    document.addEventListener('click', (e) => {
      const dl = e.target.closest('a[data-download-code]');
      if (!dl) return;
      const code = dl.dataset.downloadCode;
      if (code && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).catch(() => {});
      }
      if (code) {
        showToast(`已复制提取码 ${code}，跳转后粘贴即可高速下载`);
      }
    });

    // Quick Look 关闭
    document.getElementById('ql-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'ql-backdrop') closeQuickLook();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeQuickLook();
    });

    // 复制微信 & QQ 学习交流群
    document.getElementById('btn-copy-wx').addEventListener('click', copyWechat);
    document.getElementById('footer-wx-btn').addEventListener('click', copyWechat);
    ['btn-copy-qq-group', 'btn-support-copy-qq', 'footer-qq-btn'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', copyQqGroup);
    });

    // 鼓励作者 / 放大查看收款码
    const supportBtn = document.getElementById('btn-open-support');
    if (supportBtn) {
      supportBtn.addEventListener('click', () => openSupportModal('wechat'));
    }
    document.querySelectorAll('[data-support-zoom]').forEach((tile) => {
      tile.addEventListener('click', () => openSupportModal(tile.dataset.supportZoom));
    });
  }

  const SUPABASE_RELEASES_URL = 'https://mhwedkyksbdryvljljoc.supabase.co/rest/v1/app_releases?select=version_name,download_url,created_at&active=eq.true&order=version_code.desc&limit=1';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_9unlwIjRpeahxEP7VaqpmQ_pc10ETRc';

  async function syncDailyTallyLatestRelease() {
    try {
      const resp = await fetch(SUPABASE_RELEASES_URL, {
        headers: { apikey: SUPABASE_PUBLISHABLE_KEY },
        cache: 'no-store',
      });
      if (!resp.ok) return;
      const rows = await resp.json();
      const latest = Array.isArray(rows) ? rows[0] : null;
      if (!latest || !latest.version_name || !latest.download_url) return;
      if (!/^https:\/\//i.test(latest.download_url)) return;
      const target = (manifest.products || []).find((p) => p.id === 'daily-tally');
      if (!target) return;
      target.version = String(latest.version_name).trim();
      const latestDl = String(latest.download_url).trim();
      // 若远端仍指向 Supabase Storage 限流直链，保留本地高速蓝奏云分流入口，避免继续消耗免费额度
      if (!/supabase\.co\/storage\//i.test(latestDl)) {
        target.downloadUrl = latestDl;
        delete target.downloadCode;
      }
      if (typeof latest.created_at === 'string' && latest.created_at.length >= 10) {
        target.updatedAt = latest.created_at.slice(0, 10);
      }
      render();
    } catch (_) {
      // 网络异常时静默使用静态兜底版本
    }
  }

  async function init() {
    bindEvents();
    try {
      const resp = await fetch('./products.json', { cache: 'no-store' });
      if (resp.ok) {
        const data = await resp.json();
        if (data && Array.isArray(data.products)) {
          manifest = data;
        }
      }
    } catch (_) {
      // file:// 本地直接打开时使用内置兜底数据
    }
    render();
    requestAnimationFrame(syncSegmentedIndicator);
    syncDailyTallyLatestRelease();
  }

  init();
})();

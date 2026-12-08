(() => {
  'use strict';

  // 兜底数据（当直接双击本地 index.html 走 file:// 协议无法 fetch 时自动生效）
  const FALLBACK_MANIFEST = {
    studio: {
      name: 'XP 产品空间',
      subtitle: '轻量、高颜值、零广告的实用工具集合',
      wechat: 'XPv9010',
    },
    products: [
      {
        id: 'daily-tally',
        name: '日常账本（轻记）',
        version: 'v1.2.0',
        status: 'live',
        platforms: ['Android'],
        accent: '#24A683',
        softBg: '#DFF7EF',
        icon: 'tally',
        tagline: '花钱不操心，账本自己帮你记好',
        badges: [
          { text: '无感记账：小米 / 红米', tone: 'mint' },
          { text: 'vivo / OPPO / 荣耀：仅手动截屏记账', tone: 'warn' },
        ],
        summary: '薄荷青雾治愈界面与 120Hz 丝滑交互。无感付款页自动记账目前仅实测支持小米/红米；vivo、OPPO、荣耀暂不支持无感记账，推荐使用手动截屏单图多笔与多图离线批量识账，配轻记悬浮弹窗与免费云同步。',
        highlights: [
          '无感自动记账：目前仅实测支持小米 / 红米（微信/支付宝）',
          'vivo / OPPO / 荣耀暂不支持无感记账，仅支持手动截屏记账',
          '支持单图账单列表 / 双卡凭证 & 多选 20 图离线批量识账',
          '轻记悬浮入账弹窗（一键撤销）· 免费云同步 · 零广告',
        ],
        entryUrl: './apps/daily-tally/',
        entryLabel: '在线交互体验',
        downloadUrl: 'https://github.com/qazmlp369/my-products-site/releases/download/daily-tally-v1.2.0/daily-tally-v1.2.0.apk',
        downloadLabel: '下载安卓极速版 (.apk · 33.1 MB)',
        updatedAt: '2026-12-08',
      },
      {
        id: 'c-drive-cleaner',
        name: 'C盘空间清理工具',
        version: '筹备中',
        status: 'coming-soon',
        platforms: ['Windows'],
        accent: '#4F7DF3',
        softBg: '#E8F0FF',
        icon: 'cleaner',
        tagline: '安全深度扫描，一键释放爆满的系统盘空间',
        summary: '面向 Windows 系统盘红条痛点打造的轻量无广告清理工具，支持空间占用可视化、系统垃圾安全白名单清理与大文件精准搬家，告别流氓全家桶。',
        highlights: [
          '严格系统安全白名单，绝不误删重要文件',
          '大文件、缓存与微信/QQ 冗余目录一目了然',
          '纯净绿色运行，零弹窗广告、零后台常驻',
          '即将完成并接入本空间，支持直链下载',
        ],
        entryUrl: './apps/c-drive-cleaner/',
        entryLabel: '查看预告页',
        downloadUrl: '',
        downloadLabel: '开发中 · 敬请期待',
        updatedAt: '2026-12-08',
      },
    ],
  };

  function productIconSvg(kind, accent = '#24A683') {
    if (kind === 'tally') {
      return `
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <linearGradient id="hubTallyG" x1="20" y1="10" x2="80" y2="90" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#76E4C5"/>
              <stop offset="100%" stop-color="#4CC6A3"/>
            </linearGradient>
          </defs>
          <path d="M50 14C31 14 18 33 18 57c0 18 12 29 32 29s32-11 32-29C82 33 69 14 50 14Z" fill="url(#hubTallyG)"/>
          <circle cx="38" cy="48" r="4.5" fill="#1B1D21"/>
          <circle cx="62" cy="48" r="4.5" fill="#1B1D21"/>
          <circle cx="75" cy="75" r="16" fill="#1B1D21"/>
          <text x="75" y="81" text-anchor="middle" fill="#FFF" font-size="18" font-weight="800" font-family="sans-serif">¥</text>
        </svg>
      `;
    }
    if (kind === 'cleaner') {
      return `
        <svg viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3"/>
          <path d="M3 14h18"/>
          <circle cx="16.5" cy="16.5" r="1" fill="${accent}" stroke="none"/>
          <path d="M7.5 9.5h5"/>
          <path d="M15.5 8l1 1.5L18 8"/>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="7" height="7" rx="2"/>
        <rect x="13" y="4" width="7" height="7" rx="2"/>
        <rect x="4" y="13" width="7" height="7" rx="2"/>
        <circle cx="16.5" cy="16.5" r="3.5"/>
      </svg>
    `;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let manifest = FALLBACK_MANIFEST;
  let currentPlatform = 'all';

  function render() {
    const grid = document.getElementById('product-grid');
    const studio = manifest.studio || FALLBACK_MANIFEST.studio;
    const allProducts = Array.isArray(manifest.products) ? manifest.products : [];

    document.getElementById('studio-name').textContent = studio.name || 'XP 产品空间';
    document.getElementById('studio-sub').textContent = studio.subtitle || '';
    document.getElementById('product-count-pill').textContent = `${allProducts.length} 款产品`;
    const wx = studio.wechat || 'XPv9010';
    document.getElementById('btn-copy-wx').textContent = `微信交流：${wx}`;
    document.getElementById('footer-wx').textContent = wx;

    const list = currentPlatform === 'all'
      ? allProducts
      : allProducts.filter((p) => Array.isArray(p.platforms) && p.platforms.includes(currentPlatform));

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">该平台分类下暂时还没有产品，敬请期待后续更新。</div>`;
      return;
    }

    grid.innerHTML = list.map((p) => {
      const isLive = p.status === 'live';
      const accent = p.accent || '#24A683';
      const softBg = p.softBg || '#DFF7EF';
      const iconHtml = p.iconPath
        ? `<img src="${escapeHtml(p.iconPath)}" alt="" style="width:32px;height:32px;object-fit:contain;" />`
        : productIconSvg(p.icon, accent);
      const platforms = (p.platforms || []).map((pl) => `<span class="platform-tag">${escapeHtml(pl)}</span>`).join('');
      const badges = (p.badges || []).map((b) => {
        const tone = b.tone === 'mint' ? ' tag-mint' : (b.tone === 'warn' ? ' tag-warn' : '');
        return `<span class="platform-tag${tone}">${escapeHtml(b.text)}</span>`;
      }).join('');
      const highlights = (p.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join('');

      return `
        <article class="product-card" data-product-id="${escapeHtml(p.id)}">
          <div>
            <div class="card-head">
              <div class="card-title-group">
                <div class="product-icon" style="background:${escapeHtml(softBg)};">${iconHtml}</div>
                <div>
                  <h2 class="card-name">${escapeHtml(p.name)}</h2>
                  <p class="card-tagline">${escapeHtml(p.tagline)}</p>
                </div>
              </div>
              <span class="status-badge ${isLive ? 'live' : 'coming'}">
                <span class="status-dot"></span>
                ${isLive ? `已上线 · ${escapeHtml(p.version || '')}` : escapeHtml(p.version || '筹备中')}
              </span>
            </div>

            <div class="platform-row">
              ${platforms}
              ${p.updatedAt ? `<span class="platform-tag">更新于 ${escapeHtml(p.updatedAt)}</span>` : ''}
              ${badges}
            </div>

            <p class="card-summary">${escapeHtml(p.summary)}</p>
            ${highlights ? `<ul class="highlights">${highlights}</ul>` : ''}
          </div>

          <div class="card-actions">
            ${p.entryUrl ? `<a class="btn-primary" href="${escapeHtml(p.entryUrl)}">${escapeHtml(p.entryLabel || '查看详情')} →</a>` : ''}
            ${p.downloadUrl
              ? `<a class="btn-secondary" href="${escapeHtml(p.downloadUrl)}">${escapeHtml(p.downloadLabel || '立即下载')}</a>`
              : `<span class="btn-secondary btn-disabled">${escapeHtml(p.downloadLabel || '开发中')}</span>`}
          </div>
        </article>
      `;
    }).join('');
  }

  function bindEvents() {
    document.getElementById('filter-bar').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      currentPlatform = btn.dataset.platform;
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
      render();
    });

    const wxBtn = document.getElementById('btn-copy-wx');
    wxBtn.addEventListener('click', () => {
      const wx = (manifest.studio && manifest.studio.wechat) || 'XPv9010';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(wx).catch(() => {});
      }
      const old = wxBtn.textContent;
      wxBtn.textContent = `已复制微信：${wx} ✓`;
      setTimeout(() => (wxBtn.textContent = old), 2000);
    });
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
  }

  init();
})();

(() => {
  'use strict';

  // 兜底数据（当直接双击本地 index.html 走 file:// 协议无法 fetch 时自动生效）
  const FALLBACK_MANIFEST = {
    studio: {
      name: 'XP 的软件页',
      subtitle: '平时自己做的一些小工具',
      wechat: 'XPv9010',
    },
    products: [
      {
        id: 'daily-tally',
        name: '日常账本',
        version: 'v1.3.1',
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
        summary: '平时自用的安卓记账软件，无广告无会员。小米、vivo、OPPO 实测支持微信与支付宝无感自动记账（已修复支付宝碰一下立减重复入账）；荣耀支持手动截屏单图多笔与多图离线识账。已开启代码混淆瘦身至 24.3 MB，支持 App 内检查更新覆盖安装。',
        highlights: [
          '无感自动记账：小米 / 红米、vivo、OPPO 实测可用（立减自动修正实付）',
          '荣耀暂不支持无感记账，支持手动截屏与选图离线识账',
          '支持 App 内检查更新（启动检测 + 关于页一键覆盖安装）',
          '正式签名 + R8 混淆瘦身至 24.3 MB · 免费云同步 · 无广告',
        ],
        entryUrl: './apps/daily-tally/',
        entryLabel: '查看演示与介绍',
        downloadUrl: 'https://mhwedkyksbdryvljljoc.supabase.co/storage/v1/object/public/releases/daily-tally-v1.3.1.apk?download=daily-tally-v1.3.1.apk',
        downloadLabel: '国内免登录下载 (24.3 MB)',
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
        tagline: '把照片、礼盒、吹蜡烛和长信放进一间 3D 生日小展厅',
        badges: [
          { text: '手机 / 电脑浏览器直开', tone: 'mint' },
          { text: '端到端加密 · 3 天自动销毁', tone: '' },
        ],
        summary: '高定美术馆手工棉纸风 3D 生日电子贺卡。支持 360° 环形转筒/魔方/叠牌/长廊 4 种 3D 照片墙切换与隐藏趣味小彩蛋、可拆手工礼盒、吹蜡烛许愿放礼花、收卡人双向回信，链接端到端加密且最多保存 3 天自动清理。',
        highlights: [
          '3D 环形转筒、立体魔方、拍立得叠牌与美术馆长廊 4 种照片切换 + 隐藏小彩蛋',
          '支持点击/划过/麦克风真实吹灭蜡烛、绽放礼花、手刮秘密纸条与导出棉纸票根',
          '支持 QQ 邮箱立即/定时发送与双向回信，手机浏览器与电脑大屏全端自适应',
          'AES-GCM 256-bit 端到端加密封存，最多保存 3 天到期自动删除保护隐私',
        ],
        entryUrl: './apps/birthday-card/',
        entryLabel: '立即在线制作 / 打开展厅',
        downloadUrl: '',
        downloadLabel: '网页版打开即用（安卓版持续优化中）',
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
      target.downloadUrl = String(latest.download_url).trim();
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
    syncDailyTallyLatestRelease();
  }

  init();
})();

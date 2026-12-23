(() => {
  'use strict';

  const STORAGE_KEY = 'daily_tally_web_preview_v4';

  // ===== 1:1 复刻 App 原生 TallyVectors.kt 圆润矢量路径（24x24 viewBox） =====
  const VECTORS = {
    search: {
      sw: 2,
      d: 'M11 4.5 A6.5 6.5 0 1 0 11 17.5 A6.5 6.5 0 1 0 11 4.5 M16 16 L20 20',
    },
    calendar: {
      sw: 1.9,
      d: 'M6 5 H18 Q20 5 20 7 V18 Q20 20 18 20 H6 Q4 20 4 18 V7 Q4 5 6 5 Z M8 3 V6.5 M16 3 V6.5 M4 10 H20',
    },
    photoScan: {
      sw: 1.9,
      d: 'M6 5 H18 Q20 5 20 7 V17 Q20 19 18 19 H6 Q4 19 4 17 V7 Q4 5 6 5 Z M5 16 L9.5 11.5 L13 15 M12 14 L15 11 L19 15.5 M9 9 H9.05',
    },
    edit: {
      sw: 1.9,
      d: 'M4 20 H8 L19 9 L15 5 L4 16 Z',
    },
    chevronDown: { sw: 2, d: 'M6 9 L12 15 L18 9' },
    chevronLeft: { sw: 2, d: 'M15 6 L9 12 L15 18' },
    chevronRight: { sw: 2, d: 'M9 6 L15 12 L9 18' },
    backspace: {
      sw: 2,
      d: 'M9 6 H19 Q21 6 21 8 V16 Q21 18 19 18 H9 L3.5 12 Z M12 9.5 L16.5 14.5 M16.5 9.5 L12 14.5',
    },
    dining: {
      sw: 2,
      d: 'M7 3.5 V10 Q7 12.2 9 12.2 V20.5 M11 3.5 V10 M16.5 3.5 V20.5 M16.5 3.5 Q19.8 5 19.8 9.2 Q19.8 12.5 16.5 12.5',
    },
    shopping: {
      sw: 2,
      d: 'M6 8.5 H18 L19 19.5 H5 Z M9 8.5 V7 A3 3 0 0 1 15 7 V8.5',
    },
    transport: {
      sw: 2,
      d: 'M6.5 4.5 H17.5 Q19 4.5 19 6.5 V15.5 Q19 17 17.5 17 H6.5 Q5 17 5 15.5 V6.5 Q5 4.5 6.5 4.5 Z M5 12 H19 M8 17 V19.5 M16 17 V19.5 M8.5 14.5 H8.6 M15.5 14.5 H15.6',
    },
    entertainment: {
      sw: 2,
      d: 'M7.5 7.5 H16.5 A4.5 4.5 0 0 1 16.5 16.5 H7.5 A4.5 4.5 0 0 1 7.5 7.5 Z M8.5 10 V14 M6.5 12 H10.5 M15 11 H15.1 M17.2 13 H17.3',
    },
    clothing: {
      sw: 2,
      d: 'M8.5 4.5 L12 6.5 L15.5 4.5 L20 7.5 L18 11.2 L16 10.2 V19.5 H8 V10.2 L6 11.2 L4 7.5 Z',
    },
    bolt: {
      sw: 2,
      d: 'M13 3.5 L5.5 13.5 H11.5 L10.5 20.5 L18.5 10.5 H12.5 Z',
    },
    medical: {
      sw: 2,
      d: 'M5.5 7.5 H18.5 Q20 7.5 20 9 V18 Q20 19.5 18.5 19.5 H5.5 Q4 19.5 4 18 V9 Q4 7.5 5.5 7.5 Z M9 7.5 V5.5 H15 V7.5 M12 11 V16 M9.5 13.5 H14.5',
    },
    education: {
      sw: 2,
      d: 'M12 4.5 L3 9 L12 13.5 L21 9 Z M6.5 11 V16.2 Q12 19.2 17.5 16.2 V11',
    },
    phone: {
      sw: 2,
      d: 'M8.5 3.5 H15.5 Q17 3.5 17 5 V19 Q17 20.5 15.5 20.5 H8.5 Q7 20.5 7 19 V5 Q7 3.5 8.5 3.5 Z M11 17.2 H13',
    },
    travel: {
      sw: 2,
      d: 'M20.5 4.5 L3.5 10.5 L10 13 L12.5 19.5 Z M10 13 L20.5 4.5',
    },
    moreDots: {
      fill: true,
      d: 'M7 10.4 A1.6 1.6 0 1 0 7 13.6 A1.6 1.6 0 1 0 7 10.4 M12 10.4 A1.6 1.6 0 1 0 12 13.6 A1.6 1.6 0 1 0 12 10.4 M17 10.4 A1.6 1.6 0 1 0 17 13.6 A1.6 1.6 0 1 0 17 10.4',
    },
    wallet: {
      sw: 2,
      d: 'M5.5 6 H18.5 Q20 6 20 7.5 V17.5 Q20 19 18.5 19 H5.5 Q4 19 4 17.5 V7.5 Q4 6 5.5 6 Z M15.5 12.5 H19.5',
    },
    gift: {
      sw: 2,
      d: 'M4.5 9.5 H19.5 V19.5 H4.5 Z M12 9.5 V19.5 M4.5 13.5 H19.5 M12 9.5 Q8.5 5 7.5 7.5 Q7 9.5 12 9.5 M12 9.5 Q15.5 5 16.5 7.5 Q17 9.5 12 9.5',
    },
    savings: {
      sw: 2,
      d: 'M12 4 L14.5 9.2 L20 10 L16 14 L17 19.5 L12 16.8 L7 19.5 L8 14 L4 10 L9.5 9.2 Z',
    },
    book: {
      sw: 2,
      d: 'M5.5 4.5 H19 V18.5 H6.5 Q4.5 18.5 4.5 20 V6 Q4.5 4.5 6 4.5 M8.5 9 H15.5',
    },
    cloudUp: {
      sw: 2,
      d: 'M6.5 17.5 H18 A3.5 3.5 0 0 0 18.5 10.6 A5 5 0 0 0 8.8 9.2 A3.8 3.8 0 0 0 6.5 17.5 Z M12 11.5 V17.5 M9.5 14 L12 11.5 L14.5 14',
    },
    info: {
      sw: 2,
      d: 'M12 3.8 A8.2 8.2 0 1 0 12 20.2 A8.2 8.2 0 1 0 12 3.8 M12 11 V16.2 M12 7.8 H12.1',
    },
    flame: {
      sw: 2,
      d: 'M12 3.5 C15.2 6.8 17.5 9.4 17.5 13.2 A5.5 5.5 0 0 1 6.5 13.2 C6.5 10.5 8.2 8.6 9.6 7.2 C9.6 9 10.8 10.1 12 10.1 C12 7.6 11.6 5.5 12 3.5 Z',
    },
  };

  // 底部 4 Tab 1:1 复刻 App 的实心选中 + 线框未选双态矢量图标
  const NAV_ICONS = {
    home: {
      outlined: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5 L12 4 L20 10.5 V19 Q20 20.2 18.8 20.2 H5.2 Q4 20.2 4 19 Z"/></svg>',
      filled: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.5 L3.5 10.5 V19 Q3.5 20.5 5 20.5 H9.5 V15.2 Q9.5 13.5 12 13.5 Q14.5 13.5 14.5 15.2 V20.5 H19 Q20.5 20.5 20.5 19 V10.5 Z"/></svg>',
    },
    bills: {
      outlined: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.8 H17 Q19.2 3.8 19.2 6 V18 Q19.2 20.2 17 20.2 H7 Q4.8 20.2 4.8 18 V6 Q4.8 3.8 7 3.8 Z M8.5 8.8 H15.5 M8.5 12.2 H15.5 M8.5 15.6 H12.5"/></svg>',
      filled: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M7 3.5 H17 Q19.5 3.5 19.5 6 V18 Q19.5 20.5 17 20.5 H7 Q4.5 20.5 4.5 18 V6 Q4.5 3.5 7 3.5 Z"/><path fill="none" stroke="#1B1D21" stroke-width="1.9" stroke-linecap="round" d="M8.5 8.8 H15.5 M8.5 12.2 H15.5 M8.5 15.6 H12.8"/></svg>',
    },
    stats: {
      outlined: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.8 A8.2 8.2 0 1 0 12 20.2 A8.2 8.2 0 1 0 12 3.8 M12 3.8 V12 H20.2"/></svg>',
      filled: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 3.5 A8.5 8.5 0 1 0 12 20.5 A8.5 8.5 0 1 0 12 3.5 Z"/><path fill="#1B1D21" d="M12 12 V5.6 A6.4 6.4 0 0 1 18.4 12 Z"/></svg>',
    },
    mine: {
      outlined: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4.6 A3.6 3.6 0 1 0 12 11.8 A3.6 3.6 0 1 0 12 4.6 M5.5 19.6 Q6.5 14.4 12 14.4 Q17.5 14.4 18.5 19.6"/></svg>',
      filled: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4.5 A3.8 3.8 0 1 0 12 12.1 A3.8 3.8 0 1 0 12 4.5 Z M5 19.8 Q6 14 12 14 Q18 14 19 19.8 Z"/></svg>',
    },
  };

  // 1:1 复刻 App TallyIcons.kt 配色（accent + softBg）
  const APP_ICONS = {
    autoRecord: { vector: 'bolt', color: '#24A683', bg: '#DFF7EF' },
    budget: { vector: 'wallet', color: '#D9941E', bg: '#FFF2D6' },
    ledger: { vector: 'book', color: '#7C65E5', bg: '#EEEAFE' },
    backup: { vector: 'cloudUp', color: '#3E92E6', bg: '#E5F2FF' },
    about: { vector: 'info', color: '#DA9722', bg: '#FFF3D8' },
    calendar: { vector: 'calendar', color: '#F8C35C', bg: '#FFF5DD' },
    photoScan: { vector: 'photoScan', color: '#7C65E5', bg: '#EFEAFE' },
    dining: { vector: 'dining', color: '#F37D87', bg: '#FFE8EA' },
    shared: { vector: 'book', color: '#E0657D', bg: '#FFEBF0' },
    webShare: { vector: 'phone', color: '#2F80ED', bg: '#E8F2FF' },
  };

  const CATEGORIES = {
    dining: { key: 'dining', label: '餐饮', type: 'expense', vector: 'dining', bg: '#FFE8EA', color: '#F37D87' },
    shopping: { key: 'shopping', label: '购物', type: 'expense', vector: 'shopping', bg: '#EFEAFE', color: '#9C83F6' },
    transport: { key: 'transport', label: '交通', type: 'expense', vector: 'transport', bg: '#E5F3FF', color: '#4FA9F5' },
    entertainment: { key: 'entertainment', label: '娱乐', type: 'expense', vector: 'entertainment', bg: '#E2F8F1', color: '#5AD4B3' },
    clothing: { key: 'clothing', label: '服饰', type: 'expense', vector: 'clothing', bg: '#E6F5FD', color: '#61B9E8' },
    daily: { key: 'daily', label: '日用', type: 'expense', vector: 'bolt', bg: '#FFF4D8', color: '#F2B649' },
    medical: { key: 'medical', label: '医疗', type: 'expense', vector: 'medical', bg: '#E3F8F5', color: '#4ECBB8' },
    education: { key: 'education', label: '教育', type: 'expense', vector: 'education', bg: '#F0EBFE', color: '#9B7EF5' },
    communication: { key: 'communication', label: '通讯', type: 'expense', vector: 'phone', bg: '#FFEEE3', color: '#F59B69' },
    travel: { key: 'travel', label: '旅行', type: 'expense', vector: 'travel', bg: '#E3F6FC', color: '#58C4E8' },
    other: { key: 'other', label: '其他', type: 'expense', vector: 'moreDots', bg: '#FFF3D9', color: '#EBB047' },
    salary: { key: 'salary', label: '工资', type: 'income', vector: 'wallet', bg: '#E2F8F1', color: '#3CC29E' },
    red_packet: { key: 'red_packet', label: '红包', type: 'income', vector: 'gift', bg: '#FFE8EA', color: '#F37D87' },
    other_income: { key: 'other_income', label: '其他收入', type: 'income', vector: 'savings', bg: '#EFEAFE', color: '#9C83F6' },
  };

  function vectorSvg(name, color = 'currentColor') {
    const v = VECTORS[name];
    if (!v) return '';
    if (v.fill) {
      return `<svg viewBox="0 0 24 24" fill="${color}" aria-hidden="true"><path d="${v.d}"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${v.sw || 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${v.d}"/></svg>`;
  }

  function tallyIconBox(vector, bg, color, sizePx = 38) {
    return `<span class="tally-icon-box" style="width:${sizePx}px;height:${sizePx}px;background:${bg};color:${color};">${vectorSvg(vector, 'currentColor')}</span>`;
  }

  function catIconBox(cat, sizePx = 38) {
    return tallyIconBox(cat.vector, cat.bg, cat.color, sizePx);
  }

  function appIconBox(key, sizePx = 38) {
    const ic = APP_ICONS[key] || APP_ICONS.autoRecord;
    return tallyIconBox(ic.vector, ic.bg, ic.color, sizePx);
  }

  const EXPENSE_KEYS = ['dining', 'shopping', 'transport', 'entertainment', 'clothing', 'daily', 'medical', 'education', 'communication', 'travel', 'other'];
  const INCOME_KEYS = ['salary', 'red_packet', 'other_income'];
  const WEEK_BEAD_COLORS = ['#A385F7', '#F37B89', '#A78BFA', '#F8BC66', '#F7C65E', '#B4E157', '#5FD3BC'];
  const WEEK_LABELS = ['一', '二', '三', '四', '五', '六', '日'];

  const AUTO_SIM_SCENARIOS = [
    {
      channel: '付款页免截图识别',
      source: 'wechat',
      sourceLabel: '微信支付',
      record: { type: 'expense', category: 'dining', note: '微信 · 瑞幸咖啡（付款码免截图秒记）', amountCents: 1850, auto: true, source: 'wechat' },
    },
    {
      channel: '付款页免截图识别',
      source: 'alipay',
      sourceLabel: '支付宝碰一下',
      record: { type: 'expense', category: 'daily', note: '支付宝 · 罗森便利店（碰一下自动入账）', amountCents: 1290, auto: true, source: 'alipay' },
    },
    {
      channel: '收款码自动识别',
      source: 'wechat',
      sourceLabel: '微信收款码',
      record: { type: 'income', category: 'other_income', note: '微信 · SeanPeng（个人收款码到账）', amountCents: 6600, auto: true, source: 'wechat' },
    },
    {
      channel: '微信支付通知记账',
      source: 'wechat',
      sourceLabel: '微信支付通知',
      record: { type: 'expense', category: 'dining', note: '微信 · 蜜雪冰城（通知自动入账）', amountCents: 900, auto: true, source: 'wechat' },
    },
  ];

  function buildBatchSamples() {
    const now = new Date();
    const mk = (daysAgo, hour, min) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - daysAgo, hour, min, 0).getTime();
    return {
      list: {
        title: '单张微信账单列表（6 笔）',
        imageCount: 1,
        duplicateSkipped: 0,
        items: [
          { type: 'expense', category: 'dining', note: '微信 · 零食很忙', amountCents: 3437, recordedAt: mk(0, 16, 17), source: 'wechat', checked: true },
          { type: 'expense', category: 'transport', note: '微信 · 长沙公交', amountCents: 200, recordedAt: mk(0, 16, 3), source: 'wechat', checked: true },
          { type: 'expense', category: 'daily', note: '微信 · 时浩时光校园超市', amountCents: 450, recordedAt: mk(0, 17, 36), source: 'wechat', checked: true },
          { type: 'expense', category: 'other', note: '微信转账 · 熊鹏', amountCents: 1200, recordedAt: mk(0, 21, 23), source: 'wechat', checked: true },
          { type: 'income', category: 'other_income', note: '微信转账 · 来自熊鹏', amountCents: 5000, recordedAt: mk(0, 20, 55), source: 'wechat', checked: true },
          { type: 'expense', category: 'dining', note: '微信 · 蜜雪冰城', amountCents: 850, recordedAt: mk(1, 14, 15), source: 'wechat', checked: true },
        ],
      },
      multi: {
        title: '多张图合并（3 张图 · 自动去重）',
        imageCount: 3,
        duplicateSkipped: 1,
        items: [
          { type: 'expense', category: 'other', note: '微信 · That\'s right（图1 支付凭证）', amountCents: 1580, recordedAt: mk(0, 19, 24), source: 'wechat', checked: true },
          { type: 'income', category: 'other_income', note: '微信 · 收款到账（图1 暗色双卡）', amountCents: 2000, recordedAt: mk(0, 19, 24), source: 'wechat', checked: true },
          { type: 'expense', category: 'dining', note: '支付宝 · 肯德基（图2 碰一下截图）', amountCents: 3990, recordedAt: mk(0, 12, 35), source: 'alipay', checked: true },
          { type: 'expense', category: 'transport', note: '支付宝 · 地铁出行（图3 账单列表）', amountCents: 400, recordedAt: mk(1, 8, 30), source: 'alipay', checked: true },
        ],
      },
    };
  }

  function mascotSvg(mood = 'mint') {
    const configs = {
      mint: {
        c1: '#76E4C5', c2: '#4CC6A3', shadow: 'rgba(45,120,98,0.14)',
        face: `
          <ellipse cx="29" cy="54" rx="5.5" ry="3.1" fill="rgba(255,148,162,0.48)"/>
          <ellipse cx="71" cy="54" rx="5.5" ry="3.1" fill="rgba(255,148,162,0.48)"/>
          <circle cx="38" cy="46" r="5.2" fill="#FFF"/><circle cx="62" cy="46" r="5.2" fill="#FFF"/>
          <circle cx="38.6" cy="46" r="2.7" fill="#1B1D21"/><circle cx="62.6" cy="46" r="2.7" fill="#1B1D21"/>
          <circle cx="39.7" cy="44.8" r="1.1" fill="#FFF"/><circle cx="63.7" cy="44.8" r="1.1" fill="#FFF"/>
          <path d="M40 55C40 63 44.5 66.5 50 66.5C55.5 66.5 60 63 60 55Z" fill="#3B2026"/>
          <ellipse cx="50" cy="63" rx="5.6" ry="2.4" fill="#F27285"/>
        `,
      },
      coral: {
        c1: '#FA9099', c2: '#EC6A76', shadow: 'rgba(180,68,82,0.14)',
        face: `
          <circle cx="38" cy="47" r="5.5" fill="none" stroke="#FFF" stroke-width="2.4" stroke-dasharray="14 4"/>
          <circle cx="62" cy="47" r="5.5" fill="none" stroke="#FFF" stroke-width="2.4" stroke-dasharray="14 4"/>
          <line x1="44" y1="62" x2="56" y2="62" stroke="#4D2129" stroke-width="3" stroke-linecap="round"/>
        `,
      },
      lavender: {
        c1: '#8B94F6', c2: '#6B74E4', shadow: 'rgba(85,95,180,0.16)',
        face: `
          <line x1="31" y1="48" x2="43" y2="48" stroke="#1F2233" stroke-width="2.7" stroke-linecap="round"/>
          <line x1="57" y1="48" x2="69" y2="48" stroke="#1F2233" stroke-width="2.7" stroke-linecap="round"/>
          <path d="M34.2 48a2.8 2.8 0 0 0 5.6 0Z" fill="#1F2233"/>
          <path d="M60.2 48a2.8 2.8 0 0 0 5.6 0Z" fill="#1F2233"/>
          <line x1="45" y1="59" x2="55" y2="59" stroke="#1F2233" stroke-width="2.7" stroke-linecap="round"/>
        `,
      },
      mango: {
        c1: '#FFD470', c2: '#F4B84A', shadow: 'rgba(195,140,40,0.16)',
        face: `
          <circle cx="38" cy="48" r="3.4" fill="#2A2116"/><circle cx="62" cy="48" r="3.4" fill="#2A2116"/>
          <circle cx="39.2" cy="46.8" r="1.1" fill="#FFF"/><circle cx="63.2" cy="46.8" r="1.1" fill="#FFF"/>
          <path d="M39 58c2-3.5 4.5-3.5 6.5 0s4.5 3.2 6.5 0 4.5-3.5 6.5 0 3.2 2.2 4.5 0" fill="none" stroke="#4D3518" stroke-width="2.6" stroke-linecap="round"/>
        `,
      },
    };
    const cfg = configs[mood] || configs.mint;
    const gid = `mg_${mood}_${Math.random().toString(36).slice(2, 7)}`;
    return `
      <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="${gid}" x1="24" y1="12" x2="78" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${cfg.c1}"/>
            <stop offset="100%" stop-color="${cfg.c2}"/>
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="91" rx="28" ry="4.6" fill="${cfg.shadow}"/>
        <path d="M50 13C28 13 16 33 16 58c0 19 13 30 34 30s34-11 34-30C84 33 72 13 50 13Z" fill="url(#${gid})"/>
        <path d="M36 22c4-4 11-4.5 17-3.5" fill="none" stroke="rgba(255,255,255,0.52)" stroke-width="3.8" stroke-linecap="round"/>
        ${cfg.face}
      </svg>
    `;
  }

  const DORM_QUICK_TAGS = [
    { label: '⚡ 电费', note: '寝室电费充值', category: 'daily' },
    { label: '💧 桶装水', note: '寝室桶装水两桶', category: 'daily' },
    { label: '🧻 抽纸日用', note: '维达抽纸整箱', category: 'daily' },
    { label: '🌐 网费', note: '校园宽带月费', category: 'communication' },
    { label: '🍲 寝室聚餐', note: '寝室一起吃火锅', category: 'dining' },
    { label: '🧹 清洁公用', note: '垃圾袋和清洁用品', category: 'daily' },
  ];

  const EGG_QUIPS = [
    '今天也很自律呀 ✨',
    '记完这笔就去休息吧~',
    'AA 算账交给我！',
    '省下一杯奶茶钱 🧋',
    '再戳我就要变圆啦！',
  ];

  function buildSeedState() {
    const now = new Date();
    const mkTime = (daysAgo, hour, minute) => {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - daysAgo, hour, minute, 0);
      return d.getTime();
    };
    return {
      nickname: '元气记账官',
      activeLedgerId: 'default',
      activeSharedLedgerId: 'shared_dorm',
      announcementRead: false,
      ledgers: [
        { id: 'default', name: '默认账本', budgetCents: 250000 },
        { id: 'travel', name: '周末出游', budgetCents: 120000 },
      ],
      sharedLedgers: [
        {
          id: 'shared_dorm',
          name: '302 寝室公费本',
          scene: 'dorm',
          emoji: '🏠',
          inviteCode: 'D30288',
          budgetCents: 80000,
          allowMemberEdit: true,
          members: [
            { id: 'me', name: '我', role: '房主', mood: 'mint', bg: '#E3F8F0', color: '#147A5E' },
            { id: 'chen', name: '室友小陈', role: '成员', mood: 'mango', bg: '#FFF3DA', color: '#B86A0B' },
            { id: 'wang', name: '室友老王', role: '成员', mood: 'lavender', bg: '#EFEAFE', color: '#644CD2' },
            { id: 'jie', name: '室友阿杰', role: '成员', mood: 'coral', bg: '#FFEBEF', color: '#C84364' },
          ],
        },
        {
          id: 'shared_couple',
          name: '甜蜜双人小账本',
          scene: 'couple',
          emoji: '💕',
          inviteCode: 'X87MRQ',
          budgetCents: 200000,
          allowMemberEdit: true,
          members: [
            { id: 'me', name: '我', role: '房主', mood: 'mint', bg: '#E3F8F0', color: '#147A5E' },
            { id: 'baobao', name: '宝宝', role: '成员', mood: 'coral', bg: '#FFEBEF', color: '#D4476B' },
          ],
        },
      ],
      settings: {
        pageAutoEnabled: true,
        screenshotAutoEnabled: true,
        notifyAutoEnabled: true,
        popupEnabled: true,
      },
      simIndex: 0,
      mascotOverride: null,
      diagnostics: [
        `${formatTime(mkTime(0, 12, 8))} · 微信支付 · 已自动入账 -¥24.50（付款页识别）`,
        `${formatTime(mkTime(0, 8, 42))} · 支付宝 · 已自动入账 -¥4.00（碰一下直读）`,
        `${formatTime(mkTime(1, 18, 25))} · 截屏识账 · 已批量入账 3 笔（跳过 1 笔重复）`,
      ],
      records: [
        { id: 101, ledgerId: 'default', type: 'expense', category: 'dining', note: '微信 · 瑞幸拿铁+三明治', amountCents: 2450, recordedAt: mkTime(0, 12, 8), auto: true, source: 'wechat' },
        { id: 102, ledgerId: 'default', type: 'expense', category: 'transport', note: '支付宝 · 地铁乘车码', amountCents: 400, recordedAt: mkTime(0, 8, 42), auto: true, source: 'alipay' },
        { id: 103, ledgerId: 'default', type: 'expense', category: 'dining', note: '微信 · 美团外卖盖浇饭', amountCents: 2680, recordedAt: mkTime(1, 18, 25), auto: true, source: 'wechat' },
        { id: 104, ledgerId: 'default', type: 'expense', category: 'daily', note: '全家便利店纸巾和矿泉水', amountCents: 1990, recordedAt: mkTime(1, 14, 10), auto: false, source: null },
        { id: 105, ledgerId: 'default', type: 'expense', category: 'shopping', note: '京东自营蓝牙鼠标', amountCents: 15900, recordedAt: mkTime(2, 21, 15), auto: false, source: null },
        { id: 106, ledgerId: 'default', type: 'expense', category: 'entertainment', note: '周末电影票两张', amountCents: 8800, recordedAt: mkTime(3, 19, 30), auto: false, source: null },
        { id: 107, ledgerId: 'default', type: 'expense', category: 'dining', note: '和朋友吃潮汕牛肉火锅', amountCents: 16800, recordedAt: mkTime(4, 19, 50), auto: false, source: null },
        { id: 108, ledgerId: 'default', type: 'expense', category: 'communication', note: '支付宝 · 中国移动话费充值', amountCents: 5000, recordedAt: mkTime(5, 11, 20), auto: true, source: 'alipay' },
        { id: 109, ledgerId: 'default', type: 'income', category: 'salary', note: '本月兼职与补贴到账', amountCents: 280000, recordedAt: mkTime(6, 9, 30), auto: false, source: null },
        { id: 110, ledgerId: 'default', type: 'expense', category: 'clothing', note: '优衣库基础款卫衣', amountCents: 19900, recordedAt: mkTime(6, 16, 40), auto: false, source: null },
        { id: 111, ledgerId: 'travel', type: 'expense', category: 'travel', note: '高铁往返车票', amountCents: 28600, recordedAt: mkTime(2, 10, 0), auto: false, source: null },
        { id: 112, ledgerId: 'travel', type: 'expense', category: 'dining', note: '景区特色小吃街', amountCents: 7600, recordedAt: mkTime(2, 13, 20), auto: false, source: null },
      ],
      sharedRecords: [
        { id: 501, ledgerId: 'shared_dorm', memberId: 'me', type: 'expense', category: 'daily', note: '寝室电费充值（12月）', amountCents: 12000, recordedAt: mkTime(0, 19, 30), source: null },
        { id: 502, ledgerId: 'shared_dorm', memberId: 'chen', type: 'expense', category: 'daily', note: '寝室桶装水两桶（iPhone 网页版记账）', amountCents: 3200, recordedAt: mkTime(0, 14, 15), source: null },
        { id: 503, ledgerId: 'shared_dorm', memberId: 'wang', type: 'expense', category: 'daily', note: '维达抽纸整箱 + 垃圾袋', amountCents: 4590, recordedAt: mkTime(1, 20, 10), source: null },
        { id: 504, ledgerId: 'shared_dorm', memberId: 'me', type: 'expense', category: 'dining', note: '期末寝室火锅聚餐', amountCents: 18600, recordedAt: mkTime(2, 20, 45), source: null },
        { id: 505, ledgerId: 'shared_dorm', memberId: 'jie', type: 'expense', category: 'communication', note: '校园宽带续费', amountCents: 6000, recordedAt: mkTime(4, 11, 20), source: null },
        { id: 601, ledgerId: 'shared_couple', memberId: 'me', type: 'expense', category: 'entertainment', note: '周末双人 IMAX 电影票', amountCents: 9600, recordedAt: mkTime(0, 18, 20), source: null },
        { id: 602, ledgerId: 'shared_couple', memberId: 'baobao', type: 'expense', category: 'dining', note: '日式炭火烤肉双人餐（iPhone 网页版）', amountCents: 21800, recordedAt: mkTime(1, 19, 40), source: null },
        { id: 603, ledgerId: 'shared_couple', memberId: 'me', type: 'expense', category: 'dining', note: '瑞幸生椰拿铁两杯', amountCents: 2980, recordedAt: mkTime(2, 15, 10), source: null },
        { id: 604, ledgerId: 'shared_couple', memberId: 'baobao', type: 'expense', category: 'shopping', note: '周末游乐园纪念徽章', amountCents: 12800, recordedAt: mkTime(3, 16, 5), source: null },
      ],
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.records) && Array.isArray(parsed.ledgers) && parsed.ledgers.length && Array.isArray(parsed.sharedLedgers)) {
          parsed.settings = Object.assign(
            { pageAutoEnabled: true, screenshotAutoEnabled: true, notifyAutoEnabled: true, popupEnabled: true },
            parsed.settings || {}
          );
          return parsed;
        }
      }
    } catch (_) {}
    return buildSeedState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  let state = loadState();
  const ui = {
    tab: 'home',
    homePeriod: 'month',
    selectedWeekIdx: 6,
    billsMode: 'personal',
    billsMonth: null,
    sharedMemberFilter: 'all',
    statsType: 'expense',
    statsScope: 'month',
    selectedWaveIdx: null,
    editor: null,
    datePicker: null,
    batchModal: null,
    popupTimer: null,
    popupContext: null,
    eggBubble: '',
    eggBubbleTimer: null,
  };

  function formatMoney(cents) {
    const abs = Math.abs(cents || 0) / 100;
    return abs.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function formatCompact(cents) {
    const yuan = Math.abs(cents || 0) / 100;
    if (yuan >= 10000) return `¥${(yuan / 10000).toFixed(2)}万`;
    return `¥${formatMoney(cents)}`;
  }

  function formatTime(ts) {
    const d = new Date(ts);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function dateKey(ts) {
    const d = new Date(ts);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function dayLabel(key) {
    const now = new Date();
    const today = dateKey(now.getTime());
    const yesterday = dateKey(now.getTime() - 86400000);
    if (key === today) return '今天';
    if (key === yesterday) return '昨天';
    const [y, m, d] = key.split('-');
    if (Number(y) !== now.getFullYear()) return `${y}年${Number(m)}月${Number(d)}日`;
    return `${Number(m)}月${Number(d)}日`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function activeLedger() {
    return state.ledgers.find((l) => l.id === state.activeLedgerId) || state.ledgers[0];
  }

  function activeSharedLedger() {
    return (state.sharedLedgers || []).find((l) => l.id === state.activeSharedLedgerId) || (state.sharedLedgers || [])[0] || null;
  }

  function ledgerRecords() {
    return state.records
      .filter((r) => r.ledgerId === state.activeLedgerId)
      .sort((a, b) => b.recordedAt - a.recordedAt || b.id - a.id);
  }

  function sharedLedgerRecords(ledgerId) {
    return (state.sharedRecords || [])
      .filter((r) => r.ledgerId === ledgerId)
      .sort((a, b) => b.recordedAt - a.recordedAt || b.id - a.id);
  }

  // 与真机 SharedLedgerSettlement.kt 同源的纯整型分最少转账次数 AA 算法
  function computeAaSettlement(ledger, records) {
    const members = ledger.members || [];
    const expenses = records.filter((r) => r.type === 'expense');
    const totalCents = expenses.reduce((s, r) => s + r.amountCents, 0);
    const count = Math.max(1, members.length);
    const avgCents = Math.round(totalCents / count);
    const paidMap = {};
    members.forEach((m) => (paidMap[m.id] = 0));
    expenses.forEach((r) => {
      const mid = r.memberId in paidMap ? r.memberId : members[0]?.id;
      if (mid) paidMap[mid] += r.amountCents;
    });
    const rows = members.map((m) => ({
      member: m,
      paidCents: paidMap[m.id] || 0,
      netCents: (paidMap[m.id] || 0) - avgCents,
    }));
    const creditors = rows.filter((x) => x.netCents > 0).map((x) => ({ member: x.member, rem: x.netCents })).sort((a, b) => b.rem - a.rem);
    const debtors = rows.filter((x) => x.netCents < 0).map((x) => ({ member: x.member, rem: -x.netCents })).sort((a, b) => b.rem - a.rem);
    const transfers = [];
    let ci = 0;
    let di = 0;
    while (ci < creditors.length && di < debtors.length) {
      const amt = Math.min(creditors[ci].rem, debtors[di].rem);
      if (amt > 0) {
        transfers.push({ from: debtors[di].member, to: creditors[ci].member, amountCents: amt });
      }
      creditors[ci].rem -= amt;
      debtors[di].rem -= amt;
      if (creditors[ci].rem <= 0) ci += 1;
      if (debtors[di].rem <= 0) di += 1;
    }
    return { totalCents, avgCents, rows, transfers };
  }

  function openAnnouncementOverlay() {
    const overlay = document.getElementById('announce-overlay');
    if (!overlay) return;
    overlay.classList.remove('flying');
    overlay.innerHTML = `
      <div class="announce-card" id="announce-card">
        <div class="announce-hero">
          <div class="announce-hero-egg">${mascotSvg('mint')}</div>
          <div>
            <span class="announce-tag">✨ 小蛋来信 · v1.5.1</span>
            <h3 class="announce-title">日常账本 v1.5.1 重磅上线 🎉</h3>
          </div>
        </div>
        <div class="announce-body">
          <div class="announce-letter">全新 v1.5.1 正式版来啦！本次重点新增：

1. 全新「多钱包账户与资产管理」：微信、支付宝、银行卡、信用卡/花呗、房贷车贷一屏管清，自动记账支持智能扣款与悬浮卡原地换账户。
2. 离线识图升级高清双模型 + 像素级小数点复核，攻克浅色字体吞小数点误读；统计页点分类直看账单明细，支持修改导入账单金额与关联网购返现。
3. 根治覆盖更新无障碍假活并修复灵动岛/拼多多外部支付漏记，同时保留情侣/寝室共享账本与苹果网页互通版！</div>
          <a href="#download-section" class="announce-cta" id="announce-download-btn">立即更新 v1.5.1 正式版</a>
          <div class="announce-subhint">若当前为 v1.2.0 或更早版本请先云同步后卸载旧版再装</div>
          <div class="announce-foot">
            <span>收起后飞入首页右上角，随时可重看</span>
            <button type="button" class="announce-dismiss-btn" id="announce-dismiss-btn">收起</button>
          </div>
        </div>
      </div>
    `;
    overlay.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => overlay.classList.add('open'));
    document.getElementById('announce-dismiss-btn').addEventListener('click', dismissAnnouncementWithFlight);
    document.getElementById('announce-download-btn').addEventListener('click', dismissAnnouncementWithFlight);
    overlay.onclick = (e) => {
      if (e.target === overlay) dismissAnnouncementWithFlight();
    };
  }

  function dismissAnnouncementWithFlight() {
    const overlay = document.getElementById('announce-overlay');
    const card = document.getElementById('announce-card');
    if (!overlay || !card || overlay.classList.contains('flying')) return;
    state.announcementRead = true;
    saveState();

    const dock = document.getElementById('announce-dock-pill');
    if (dock && ui.tab === 'home') {
      const cr = card.getBoundingClientRect();
      const dr = dock.getBoundingClientRect();
      const dx = (dr.left + dr.width / 2) - (cr.left + cr.width / 2);
      const dy = (dr.top + dr.height / 2) - (cr.top + cr.height / 2);
      overlay.classList.add('flying');
      card.style.transform = `translate(${dx}px, ${dy - 14}px) scale(0.14) rotate(8deg)`;
      card.style.opacity = '0.08';
      setTimeout(() => {
        overlay.classList.remove('open', 'flying');
        overlay.setAttribute('aria-hidden', 'true');
        overlay.innerHTML = '';
        renderHome();
        const freshDock = document.getElementById('announce-dock-pill');
        if (freshDock) {
          freshDock.classList.remove('dock-pulse');
          void freshDock.offsetWidth;
          freshDock.classList.add('dock-pulse');
        }
      }, 390);
    } else {
      overlay.classList.remove('open', 'flying');
      overlay.setAttribute('aria-hidden', 'true');
      overlay.innerHTML = '';
      renderHome();
    }
  }

  function getLast7Days() {
    const now = new Date();
    const list = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const jsDay = d.getDay();
      const cnIdx = jsDay === 0 ? 6 : jsDay - 1;
      list.push({
        key: dateKey(d.getTime()),
        date: d,
        dayNum: d.getDate(),
        weekLabel: WEEK_LABELS[cnIdx],
        color: WEEK_BEAD_COLORS[cnIdx],
        isToday: i === 0,
      });
    }
    return list;
  }

  function currentMonthRecords(records) {
    const now = new Date();
    return records.filter((r) => {
      const d = new Date(r.recordedAt);
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    });
  }

  function anyAutoEnabled() {
    const s = state.settings;
    return !!(s.pageAutoEnabled || s.screenshotAutoEnabled || s.notifyAutoEnabled);
  }

  function renderSourceBadge(r) {
    if (r.source === 'wechat') return '<span class="source-pill wechat">微信</span>';
    if (r.source === 'alipay') return '<span class="source-pill alipay">支付宝</span>';
    if (r.auto) return '<span class="source-pill auto">自动记账</span>';
    return '';
  }

  function cleanDisplayNote(r) {
    let text = r.note || '未填写备注';
    if (r.source === 'wechat') text = text.replace(/^微信\s*·\s*/, '');
    if (r.source === 'alipay') text = text.replace(/^支付宝\s*·\s*/, '');
    return text;
  }

  // ===== 轻记悬浮入账确认弹窗（1:1 复刻 AutoRecordPopupManager，支持真撤销） =====
  function hideTallyPopup() {
    const el = document.getElementById('tally-popup');
    if (el) el.classList.remove('show');
    clearTimeout(ui.popupTimer);
    ui.popupContext = null;
  }

  function schedulePopupAutoHide(ms = 4600) {
    clearTimeout(ui.popupTimer);
    ui.popupTimer = setTimeout(() => hideTallyPopup(), ms);
  }

  function showTallyPopup({
    brandText = '轻记已自动入账',
    title,
    subtitle,
    amountText = '',
    amountType = 'expense',
    hint = '约 4.5 秒自动收起',
    undoIds = [],
    undoLabel = '撤销',
    showView = true,
    iconHtml = '',
  }) {
    const el = document.getElementById('tally-popup');
    if (!el) return;
    ui.popupContext = { undoIds };
    el.innerHTML = `
      <div class="tp-head">
        <span class="tp-brand"><span class="tp-dot"></span>${escapeHtml(brandText)}</span>
        <button type="button" class="tp-close" data-popup-action="close" aria-label="关闭弹窗">✕</button>
      </div>
      <div class="tp-main">
        ${iconHtml ? iconHtml : ''}
        <div class="tp-left">
          <div class="tp-title">${escapeHtml(title)}</div>
          <div class="tp-sub">${escapeHtml(subtitle)}</div>
        </div>
        ${amountText ? `<div class="tp-amt tnum ${amountType}">${escapeHtml(amountText)}</div>` : ''}
      </div>
      ${(undoIds.length || showView) ? `
        <div class="tp-actions">
          <span class="tp-hint">${escapeHtml(hint)}</span>
          <div class="tp-btn-group">
            ${undoIds.length ? `<button type="button" class="tp-btn undo" data-popup-action="undo">${escapeHtml(undoLabel)}</button>` : ''}
            ${showView ? `<button type="button" class="tp-btn view" data-popup-action="view">查看账单</button>` : ''}
          </div>
        </div>
      ` : ''}
    `;
    el.classList.add('show');
    schedulePopupAutoHide(undoIds.length ? 5200 : 3400);
  }

  // ===== 渲染：首页 =====
  function renderHome() {
    const el = document.getElementById('page-home');
    const ledger = activeLedger();
    const all = ledgerRecords();
    const now = new Date();
    const monthRecs = currentMonthRecords(all);
    const days7 = getLast7Days();
    const dayExpenseMap = {};
    days7.forEach((d) => (dayExpenseMap[d.key] = 0));
    all.forEach((r) => {
      const k = dateKey(r.recordedAt);
      if (r.type === 'expense' && k in dayExpenseMap) {
        dayExpenseMap[k] += r.amountCents;
      }
    });

    const selectedDay = days7[ui.selectedWeekIdx] || days7[6];
    let scopeRecords = monthRecs;
    let periodLabel = `${now.getMonth() + 1}月累计支出`;
    if (ui.homePeriod === 'week') {
      const keys = new Set(days7.map((d) => d.key));
      scopeRecords = all.filter((r) => keys.has(dateKey(r.recordedAt)));
      periodLabel = '近7日累计支出';
    } else if (ui.homePeriod === 'day') {
      scopeRecords = all.filter((r) => dateKey(r.recordedAt) === selectedDay.key);
      periodLabel = `${selectedDay.isToday ? '今日' : `${selectedDay.date.getMonth() + 1}月${selectedDay.dayNum}日`}支出`;
    }

    const expCents = scopeRecords.filter((r) => r.type === 'expense').reduce((s, r) => s + r.amountCents, 0);
    const incCents = scopeRecords.filter((r) => r.type === 'income').reduce((s, r) => s + r.amountCents, 0);
    const monthExp = monthRecs.filter((r) => r.type === 'expense').reduce((s, r) => s + r.amountCents, 0);

    const budget = ledger.budgetCents || 0;
    const budgetRatio = budget > 0 ? Math.min(100, Math.round((monthExp / budget) * 100)) : 0;
    const budgetOver = budget > 0 && monthExp > budget;

    const autoMood = budgetOver ? 'coral' : monthExp > budget * 0.78 && budget > 0 ? 'mango' : 'mint';
    const mood = state.mascotOverride || autoMood;
    const moodCopy = {
      mint: { title: '薄荷开心团 · 自动记账守护中', text: '付完款自动弹出轻记确认卡，也可点下方试试批量识账！' },
      coral: { title: '珊瑚晕晕团 · 预算亮红灯啦', text: '这个月稍微有点超支哦，点击预算卡片可随时调整月上限。' },
      lavender: { title: '芋泥思考团 · 正在帮你分析', text: '去「统计」页消费解剖室，一眼看清头号花销大户。' },
      mango: { title: '芒果好奇团 · 记账打卡中', text: '微信付款码、收款码、账单列表截屏都能离线自动记好。' },
    }[mood];

    const maxDayCents = Math.max(1, ...days7.map((d) => dayExpenseMap[d.key]));
    const recent = all.slice(0, 4);

    el.innerHTML = `
      <div class="app-top-bar" style="align-items:flex-start;">
        <button type="button" class="pill-btn" data-action="open-ledgers">
          <span class="tp-dot" style="box-shadow:none;"></span>
          <span>${escapeHtml(ledger.name)}</span>
          <span class="icon-svg-inline" style="width:13px;height:13px;color:var(--text-secondary);">${vectorSvg('chevronDown')}</span>
        </button>
        <div class="home-header-right">
          <div style="display:flex;gap:6px;">
            <button type="button" class="icon-circle-btn" data-action="open-calendar" title="记账日历" aria-label="记账日历">${vectorSvg('calendar')}</button>
            <button type="button" class="icon-circle-btn" data-action="open-search" title="搜索账单" aria-label="搜索账单">${vectorSvg('search')}</button>
          </div>
          <button type="button" class="announce-dock-pill" id="announce-dock-pill" data-action="open-announcement" title="点击打开小蛋来信公告，收起时体验飞行动画">
            <span class="announce-dock-egg">${mascotSvg('mint')}</span>
            <span>公告</span>
            ${state.announcementRead ? '' : '<span class="announce-unread-dot" aria-hidden="true"></span>'}
          </button>
        </div>
      </div>

      <div class="greeting-block">
        <h2 class="greeting-title">轻盈记录每一天</h2>
        <p class="greeting-sub">${now.getFullYear()}年${now.getMonth() + 1}月 · 本月已记 ${monthRecs.length} 笔</p>
      </div>

      <div class="tally-card strong">
        <div class="pulse-head">
          <div>
            <div class="pulse-label">${periodLabel}</div>
            <div class="pulse-amount tnum">¥${formatMoney(expCents)}</div>
            <div class="pulse-sub-row tnum">
              <span>收入 <span class="inc">+¥${formatMoney(incCents)}</span></span>
              <span>结余 <strong>¥${formatMoney(incCents - expCents)}</strong></span>
            </div>
          </div>
          <div class="segmented-pill">
            <button type="button" class="${ui.homePeriod === 'month' ? 'active' : ''}" data-period="month">月</button>
            <button type="button" class="${ui.homePeriod === 'week' ? 'active' : ''}" data-period="week">周</button>
            <button type="button" class="${ui.homePeriod === 'day' ? 'active' : ''}" data-period="day">日</button>
          </div>
        </div>

        <div class="week-beads">
          ${days7.map((d, idx) => {
            const amt = dayExpenseMap[d.key];
            return `
              <button type="button" class="bead-btn ${idx === ui.selectedWeekIdx ? 'selected' : ''}" data-week-idx="${idx}">
                <span class="bead-day">${d.isToday ? '今' : d.weekLabel}</span>
                <span class="bead-dot" style="background:${d.color}">${d.dayNum}</span>
                <span class="bead-amt tnum">${amt > 0 ? `¥${Math.round(amt / 100)}` : '·'}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="bento-2">
        <div class="tally-card mini-card" data-action="open-budget">
          <div class="mini-title">
            <span>月度预算</span>
            <span style="color:${budgetOver ? 'var(--budget-warn)' : 'var(--mint-deep)'}">${budget > 0 ? `${budgetRatio}%` : '未设'}</span>
          </div>
          <div class="mini-val tnum" style="color:${budgetOver ? 'var(--budget-warn)' : 'var(--text-primary)'}">
            ${budget > 0 ? (budgetOver ? `超 ¥${formatMoney(monthExp - budget)}` : `余 ¥${formatMoney(budget - monthExp)}`) : '点击设定'}
          </div>
          <div class="mini-sub">${budget > 0 ? `月上限 ¥${formatMoney(budget)}` : '设置后自动预警'}</div>
          <div class="progress-track">
            <div class="progress-fill ${budgetOver ? 'warn' : ''}" style="width:${budget > 0 ? budgetRatio : 12}%"></div>
          </div>
        </div>

        <div class="tally-card mini-card" data-action="goto-stats">
          <div class="mini-title">
            <span>近7日脉冲</span>
            <span>↗</span>
          </div>
          <div class="mini-val tnum">¥${formatMoney(days7.reduce((s, d) => s + dayExpenseMap[d.key], 0))}</div>
          <div class="mini-bars">
            ${days7.map((d) => {
              const h = Math.max(16, Math.round((dayExpenseMap[d.key] / maxDayCents) * 100));
              return `<span class="mini-bar" style="height:${h}%;background:${d.color}"></span>`;
            }).join('')}
          </div>
        </div>
      </div>

      <div class="tally-card mascot-card">
        <div class="mascot-wrap" data-action="cycle-mascot" title="点我切换元气团子表情">${mascotSvg(mood)}</div>
        <div class="mascot-copy">
          <div class="mascot-title">${moodCopy.title}</div>
          <div class="mascot-text">${moodCopy.text}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="sim-chip" data-action="goto-shared-bills" style="background:#FFF0F3;color:#D4476B;">
              ♥ 情侣/寝室共享
            </button>
            <button type="button" class="sim-chip" data-action="simulate-auto">
              <span class="icon-svg-inline" style="width:12px;height:12px;">${vectorSvg('bolt')}</span> 弹出入账卡
            </button>
            <button type="button" class="sim-chip" data-action="open-batch-scan" style="background:var(--lavender-soft);color:var(--lavender-deep);">
              <span class="icon-svg-inline" style="width:12px;height:12px;">${vectorSvg('photoScan')}</span> 批量识账
            </button>
          </div>
        </div>
      </div>

      <div class="tally-card">
        <div class="section-head" style="margin-bottom:6px;">
          <h3>最近记录</h3>
          <button type="button" class="link-btn" data-action="goto-bills">更多 &gt;</button>
        </div>
        ${recent.length ? recent.map(renderRecordRow).join('') : '<div style="text-align:center;padding:18px 0;color:var(--text-muted);font-size:12.5px;">暂无记录，点右下角 + 记一笔吧</div>'}
      </div>
    `;
  }

  function renderRecordRow(r) {
    const cat = CATEGORIES[r.category] || CATEGORIES.other;
    const sign = r.type === 'income' ? '+' : '-';
    return `
      <div class="record-row" data-edit-id="${r.id}">
        ${catIconBox(cat, 38)}
        <div class="record-meta">
          <div class="record-title">
            <span>${cat.label}</span>
            ${renderSourceBadge(r)}
          </div>
          <div class="record-note">${escapeHtml(cleanDisplayNote(r))}</div>
        </div>
        <div class="record-right">
          <div class="record-amt tnum ${r.type}">${sign}¥${formatMoney(r.amountCents)}</div>
          <div class="record-time tnum">${dayLabel(dateKey(r.recordedAt))} ${formatTime(r.recordedAt)}</div>
        </div>
      </div>
    `;
  }

  function renderSharedRecordRow(r, ledger) {
    const cat = CATEGORIES[r.category] || CATEGORIES.other;
    const sign = r.type === 'income' ? '+' : '-';
    const member = (ledger.members || []).find((m) => m.id === r.memberId) || (ledger.members || [])[0];
    const memberPill = member
      ? `<span class="member-tag" style="background:${member.bg};color:${member.color};">${escapeHtml(member.name)}</span>`
      : '';
    return `
      <div class="record-row" data-edit-shared-id="${r.id}">
        ${catIconBox(cat, 38)}
        <div class="record-meta">
          <div class="record-title">
            <span>${cat.label}</span>
            ${memberPill}
          </div>
          <div class="record-note">${escapeHtml(r.note || '未填写备注')}</div>
        </div>
        <div class="record-right">
          <div class="record-amt tnum ${r.type}">${sign}¥${formatMoney(r.amountCents)}</div>
          <div class="record-time tnum">${dayLabel(dateKey(r.recordedAt))} ${formatTime(r.recordedAt)}</div>
        </div>
      </div>
    `;
  }

  // ===== 渲染：账单（v1.4.0 我的账单 / 共享账单 双模式 1:1 复刻） =====
  function renderBills() {
    const el = document.getElementById('page-bills');
    const sharedList = state.sharedLedgers || [];
    const isShared = ui.billsMode === 'shared';

    const modeSwitchHtml = `
      <div class="bills-mode-switch" role="tablist" aria-label="个人账单与共享账单切换">
        <button type="button" class="bills-mode-btn ${!isShared ? 'active' : ''}" data-bills-mode="personal">我的账单</button>
        <button type="button" class="bills-mode-btn shared-tab ${isShared ? 'active' : ''}" data-bills-mode="shared">
          <span>♥ 共享账单</span>
          <span class="mode-count-badge">${sharedList.length}</span>
        </button>
      </div>
    `;

    if (isShared) {
      const sLedger = activeSharedLedger();
      if (!sLedger) {
        el.innerHTML = `
          <div class="app-top-bar">
            <div>
              <h2 class="greeting-title" style="font-size:20px;">账单时光</h2>
              <p class="greeting-sub">情侣 / 寝室 / 旅游多人共同记账</p>
            </div>
          </div>
          ${modeSwitchHtml}
          <div class="tally-card" style="text-align:center;padding:28px 14px;">
            <div style="width:68px;height:68px;margin:0 auto 8px;">${mascotSvg('mint')}</div>
            <div style="font-weight:800;font-size:14px;">还没有共享账本</div>
            <div style="font-size:12px;color:var(--text-muted);margin:4px 0 12px;">创建寝室公费本或情侣账本，安卓与苹果网页端实时互通</div>
            <button type="button" class="btn-ink" data-action="open-create-shared">+ 新建 / 邀请码加入</button>
          </div>
        `;
        return;
      }

      const rawShared = sharedLedgerRecords(sLedger.id);
      const filteredShared = ui.sharedMemberFilter === 'all'
        ? rawShared
        : rawShared.filter((r) => r.memberId === ui.sharedMemberFilter);

      const sExp = filteredShared.filter((r) => r.type === 'expense').reduce((s, r) => s + r.amountCents, 0);
      const memberCnt = Math.max(1, (sLedger.members || []).length);
      const perPerson = Math.round(sExp / memberCnt);

      const groups = new Map();
      filteredShared.forEach((r) => {
        const k = dateKey(r.recordedAt);
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k).push(r);
      });

      el.innerHTML = `
        <div class="app-top-bar">
          <div>
            <h2 class="greeting-title" style="font-size:20px;">账单时光</h2>
            <p class="greeting-sub">${escapeHtml(sLedger.name)} · ${memberCnt} 人共同记账 · 安卓/苹果互通</p>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="icon-circle-btn" data-action="open-shared-invite" title="邀请 TA / 苹果网页入口" aria-label="邀请">
              <span style="font-size:13px;font-weight:900;">码</span>
            </button>
            <button type="button" class="icon-circle-btn" data-action="open-shared-aa" title="一键 AA 算账" aria-label="AA算账">
              <span style="font-size:11.5px;font-weight:900;">AA</span>
            </button>
          </div>
        </div>

        ${modeSwitchHtml}

        <div class="shared-ledger-strip">
          ${sharedList.map((sl) => `
            <button type="button" class="shared-ledger-pill ${sl.id === sLedger.id ? 'active' : ''}" data-shared-ledger="${sl.id}">
              <span>${sl.emoji || '📒'} ${escapeHtml(sl.name)}</span>
              <span class="shared-pill-members">${(sl.members || []).length}人</span>
            </button>
          `).join('')}
          <button type="button" class="shared-ledger-pill add-pill" data-action="open-create-shared">+ 新建 / 加入</button>
        </div>

        <div class="shared-quick-grid">
          <button type="button" class="shared-quick-btn invite" data-action="open-shared-invite">💌 邀请 TA</button>
          <button type="button" class="shared-quick-btn aa" data-action="open-shared-aa">🧮 AA 算账</button>
          <button type="button" class="shared-quick-btn manage" data-action="open-shared-manage">⚙️ 管理账本</button>
        </div>

        <div class="chip-row">
          <button type="button" class="filter-chip ${ui.sharedMemberFilter === 'all' ? 'active' : ''}" data-shared-member="all">全部成员 (${rawShared.length})</button>
          ${(sLedger.members || []).map((m) => `
            <button type="button" class="filter-chip ${ui.sharedMemberFilter === m.id ? 'active' : ''}" data-shared-member="${m.id}">
              ${escapeHtml(m.name)}
            </button>
          `).join('')}
        </div>

        <div class="bento-2">
          <div class="tally-card strong">
            <div class="mini-title"><span>共同支出</span><span style="color:var(--coral-deep)">${filteredShared.length} 笔</span></div>
            <div class="mini-val tnum">¥${formatMoney(sExp)}</div>
            <div class="mini-sub">${sLedger.budgetCents > 0 ? `共同预算 ¥${formatMoney(sLedger.budgetCents)}` : '自动记账默认不入共享本'}</div>
          </div>
          <div class="tally-card strong mini-card" data-action="open-shared-aa">
            <div class="mini-title"><span>当前人均 AA</span><span style="color:var(--mint-deep)">去算账 ↗</span></div>
            <div class="mini-val tnum" style="color:var(--mint-deep)">¥${formatMoney(perPerson)}</div>
            <div class="mini-sub">点击一键生成最少转账清单</div>
          </div>
        </div>

        ${groups.size === 0 ? `
          <div class="tally-card" style="text-align:center;padding:24px 14px;">
            <div style="width:58px;height:58px;margin:0 auto 6px;">${mascotSvg('mango')}</div>
            <div style="font-weight:800;font-size:13.5px;">该成员暂未记账</div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">点右下角「+」即可快速记入「${escapeHtml(sLedger.name)}」</div>
          </div>
        ` : Array.from(groups.entries()).map(([k, list]) => {
          const dayExp = list.filter((r) => r.type === 'expense').reduce((s, r) => s + r.amountCents, 0);
          return `
            <div class="tally-card">
              <div class="day-group-head">
                <span>${dayLabel(k)} <span style="color:var(--text-muted);font-weight:500;">(${k.slice(5)})</span></span>
                <span class="tnum">共支 ¥${formatMoney(dayExp)}</span>
              </div>
              ${list.map((item) => renderSharedRecordRow(item, sLedger)).join('')}
            </div>
          `;
        }).join('')}
      `;
      return;
    }

    const all = ledgerRecords();
    const now = new Date();
    const filtered = ui.billsMonth == null
      ? all
      : all.filter((r) => new Date(r.recordedAt).getMonth() + 1 === ui.billsMonth);

    const exp = filtered.filter((r) => r.type === 'expense').reduce((s, r) => s + r.amountCents, 0);
    const inc = filtered.filter((r) => r.type === 'income').reduce((s, r) => s + r.amountCents, 0);

    const groups = new Map();
    filtered.forEach((r) => {
      const k = dateKey(r.recordedAt);
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(r);
    });

    const curM = now.getMonth() + 1;
    const months = [null];
    for (let m = curM; m >= Math.max(1, curM - 5); m--) months.push(m);

    el.innerHTML = `
      <div class="app-top-bar">
        <div>
          <h2 class="greeting-title" style="font-size:20px;">账单时光</h2>
          <p class="greeting-sub">共 ${filtered.length} 笔 · 点击条目编辑或右上角选图识账</p>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="icon-circle-btn" data-action="open-batch-scan" title="选图批量识账" aria-label="选图批量识账">${vectorSvg('photoScan')}</button>
          <button type="button" class="icon-circle-btn" data-action="open-calendar" aria-label="日历">${vectorSvg('calendar')}</button>
          <button type="button" class="icon-circle-btn" data-action="open-search" aria-label="搜索">${vectorSvg('search')}</button>
        </div>
      </div>

      ${modeSwitchHtml}

      <div class="chip-row">
        ${months.map((m) => `
          <button type="button" class="filter-chip ${ui.billsMonth === m ? 'active' : ''}" data-bill-month="${m === null ? 'all' : m}">
            ${m === null ? '全部月份' : `${m}月`}
          </button>
        `).join('')}
      </div>

      <div class="bento-2">
        <div class="tally-card strong">
          <div class="mini-title"><span>支出合计</span><span style="color:var(--coral-deep)">OUT</span></div>
          <div class="mini-val tnum">¥${formatMoney(exp)}</div>
        </div>
        <div class="tally-card strong">
          <div class="mini-title"><span>收入合计</span><span style="color:var(--mint-deep)">IN</span></div>
          <div class="mini-val tnum" style="color:var(--mint-deep)">¥${formatMoney(inc)}</div>
        </div>
      </div>

      ${groups.size === 0 ? `
        <div class="tally-card" style="text-align:center;padding:30px 14px;">
          <div style="width:68px;height:68px;margin:0 auto 8px;">${mascotSvg('mango')}</div>
          <div style="font-weight:800;font-size:14px;">这个月还没有账单哦</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">点右上角选图图标试试批量识账，或点右下角「+」记一笔</div>
        </div>
      ` : Array.from(groups.entries()).map(([k, list]) => {
        const dayExp = list.filter((r) => r.type === 'expense').reduce((s, r) => s + r.amountCents, 0);
        const dayInc = list.filter((r) => r.type === 'income').reduce((s, r) => s + r.amountCents, 0);
        return `
          <div class="tally-card">
            <div class="day-group-head">
              <span>${dayLabel(k)} <span style="color:var(--text-muted);font-weight:500;">(${k.slice(5)})</span></span>
              <span class="tnum">${dayExp > 0 ? `支 ¥${formatMoney(dayExp)}` : ''}${dayExp > 0 && dayInc > 0 ? ' · ' : ''}${dayInc > 0 ? `收 ¥${formatMoney(dayInc)}` : ''}</span>
            </div>
            ${list.map(renderRecordRow).join('')}
          </div>
        `;
      }).join('')}
    `;
  }

  // ===== 渲染：统计（消费解剖室） =====
  function renderStats() {
    const el = document.getElementById('page-stats');
    const ledger = activeLedger();
    const all = ledgerRecords();
    const base = ui.statsScope === 'month' ? currentMonthRecords(all) : all;
    const typed = base.filter((r) => r.type === ui.statsType);
    const total = typed.reduce((s, r) => s + r.amountCents, 0);

    const catMap = {};
    typed.forEach((r) => {
      catMap[r.category] = (catMap[r.category] || 0) + r.amountCents;
    });
    const ranked = Object.entries(catMap)
      .map(([k, cents]) => ({ cat: CATEGORIES[k] || CATEGORIES.other, cents, pct: total > 0 ? Math.round((cents / total) * 100) : 0 }))
      .sort((a, b) => b.cents - a.cents);

    const days7 = getLast7Days();
    const points = days7.map((d) => {
      const cents = typed.filter((r) => dateKey(r.recordedAt) === d.key).reduce((s, r) => s + r.amountCents, 0);
      return { label: d.isToday ? '今天' : `${d.dayNum}日`, cents };
    });
    const maxPt = Math.max(100, ...points.map((p) => p.cents));
    const coords = points.map((p, i) => ({
      x: 18 + (i * (304 / 6)),
      y: 92 - Math.round((p.cents / maxPt) * 68),
      ...p,
    }));

    let linePath = `M ${coords[0].x} ${coords[0].y}`;
    for (let i = 0; i < coords.length - 1; i++) {
      const cx = (coords[i].x + coords[i + 1].x) / 2;
      linePath += ` C ${cx} ${coords[i].y}, ${cx} ${coords[i + 1].y}, ${coords[i + 1].x} ${coords[i + 1].y}`;
    }
    const areaPath = `${linePath} L ${coords[coords.length - 1].x} 102 L ${coords[0].x} 102 Z`;
    const peakDay = points.reduce((best, p) => (p.cents > best.cents ? p : best), { label: '—', cents: 0 });
    const topCat = ranked[0];
    const strokeCol = ui.statsType === 'expense' ? '#735CE0' : '#1E8A6B';
    const budget = ledger.budgetCents || 0;
    const monthExp = currentMonthRecords(all).filter((r) => r.type === 'expense').reduce((s, r) => s + r.amountCents, 0);
    const budgetPct = budget > 0 ? Math.round((monthExp / budget) * 100) : 0;

    el.innerHTML = `
      <div class="app-top-bar">
        <div>
          <h2 class="greeting-title" style="font-size:20px;">消费解剖室</h2>
          <p class="greeting-sub">${topCat ? `头号占比：${topCat.cat.label}（${topCat.pct}%）` : '记录几笔后即可生成趋势洞察'}</p>
        </div>
        <div class="segmented-pill">
          <button type="button" class="${ui.statsType === 'expense' ? 'active' : ''}" data-stats-type="expense">支出</button>
          <button type="button" class="${ui.statsType === 'income' ? 'active' : ''}" data-stats-type="income">收入</button>
        </div>
      </div>

      <div class="tally-card strong">
        <div class="pulse-head" style="align-items:center;">
          <div>
            <div class="pulse-label">${ui.statsScope === 'month' ? '本月' : '全部'}${ui.statsType === 'expense' ? '总支出' : '总收入'}</div>
            <div class="pulse-amount tnum" style="font-size:26px;">¥${formatMoney(total)}</div>
          </div>
          <div class="segmented-pill">
            <button type="button" class="${ui.statsScope === 'month' ? 'active' : ''}" data-stats-scope="month">本月</button>
            <button type="button" class="${ui.statsScope === 'all' ? 'active' : ''}" data-stats-scope="all">全部</button>
          </div>
        </div>

        <svg class="wave-svg" viewBox="0 0 340 112" aria-label="近7日趋势曲线">
          <defs>
            <linearGradient id="waveGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${strokeCol}" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="${strokeCol}" stop-opacity="0.01"/>
            </linearGradient>
          </defs>
          <path d="${areaPath}" fill="url(#waveGrad)"/>
          <path d="${linePath}" fill="none" stroke="${strokeCol}" stroke-width="3" stroke-linecap="round"/>
          ${coords.map((c, i) => `
            <circle cx="${c.x}" cy="${c.y}" r="${ui.selectedWaveIdx === i ? 6 : 4}" fill="#FFF" stroke="${strokeCol}" stroke-width="2.5" data-wave-idx="${i}" style="cursor:pointer"/>
            <text x="${c.x}" y="110" text-anchor="middle" font-size="9.5" fill="#8C9499" font-weight="600">${c.label}</text>
          `).join('')}
        </svg>
        <div style="text-align:center;font-size:11px;color:var(--text-secondary);">
          ${ui.selectedWaveIdx != null && coords[ui.selectedWaveIdx]
            ? `${coords[ui.selectedWaveIdx].label}：¥${formatMoney(coords[ui.selectedWaveIdx].cents)}`
            : '点击波形节点可查看当日金额'}
        </div>
      </div>

      <div class="anatomy-grid">
        <div class="tally-card" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div class="mini-title"><span>头号大户</span><span>${topCat ? `${topCat.pct}%` : '—'}</span></div>
          <div style="width:60px;height:60px;margin:6px auto;">${mascotSvg('lavender')}</div>
          <div style="display:flex;align-items:center;gap:8px;">
            ${topCat ? catIconBox(topCat.cat, 30) : ''}
            <div>
              <div style="font-size:14.5px;font-weight:900;">${topCat ? topCat.cat.label : '暂无数据'}</div>
              <div class="mini-sub tnum">${topCat ? `¥${formatMoney(topCat.cents)}` : '快去记一笔'}</div>
            </div>
          </div>
        </div>
        <div class="anatomy-right">
          <div class="tally-card">
            <div class="mini-title">
              <span>单日峰值</span>
              <span class="icon-svg-inline" style="color:var(--coral-deep);">${vectorSvg('flame')}</span>
            </div>
            <div class="mini-val tnum" style="font-size:16px;">¥${formatMoney(peakDay.cents)}</div>
            <div class="mini-sub">${peakDay.label}</div>
          </div>
          <div class="tally-card mini-card" data-action="open-budget">
            <div class="mini-title"><span>月预算进度</span><span>↗</span></div>
            <div class="mini-val tnum" style="font-size:16px;color:${budgetPct > 100 ? 'var(--budget-warn)' : 'var(--mint-deep)'}">
              ${budget > 0 ? `${budgetPct}%` : '未设置'}
            </div>
            <div class="mini-sub">${budget > 0 ? `上限 ¥${formatMoney(budget)}` : '点击设定'}</div>
          </div>
        </div>
      </div>

      <div class="tally-card">
        <div class="section-head" style="margin-bottom:6px;">
          <h3>分类占比明细</h3>
          <span style="font-size:11.5px;color:var(--text-muted);">${ranked.length} 个分类</span>
        </div>
        ${ranked.length ? ranked.map((item) => `
          <div class="cat-rank-row">
            ${catIconBox(item.cat, 34)}
            <div class="cat-rank-bar-wrap">
              <div class="cat-rank-top">
                <span>${item.cat.label} <span style="color:var(--text-muted);font-weight:600;">${item.pct}%</span></span>
                <span class="tnum">¥${formatMoney(item.cents)}</span>
              </div>
              <div class="cat-rank-track">
                <div class="cat-rank-fill" style="width:${Math.max(5, item.pct)}%;background:${item.cat.color}"></div>
              </div>
            </div>
          </div>
        `).join('') : '<div style="text-align:center;padding:16px 0;color:var(--text-muted);font-size:12px;">当前区间暂无分类记录</div>'}
      </div>
    `;
  }

  // ===== 渲染：我的 =====
  function renderMine() {
    const el = document.getElementById('page-mine');
    const ledger = activeLedger();
    const all = ledgerRecords();
    const monthRecs = currentMonthRecords(all);
    const totalExp = all.filter((r) => r.type === 'expense').reduce((s, r) => s + r.amountCents, 0);
    const activeChannels = [
      state.settings.pageAutoEnabled && '付款页',
      state.settings.screenshotAutoEnabled && '截屏批量',
      state.settings.notifyAutoEnabled && '通知',
    ].filter(Boolean);

    el.innerHTML = `
      <div class="tally-card strong mine-profile">
        <div style="width:52px;height:52px;flex-shrink:0;">${mascotSvg('mint')}</div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:16px;font-weight:900;display:flex;align-items:center;gap:6px;">
            <span>${escapeHtml(state.nickname)}</span>
            <button type="button" class="link-btn" style="padding:2px;display:inline-flex;" data-action="edit-nickname" aria-label="编辑昵称">
              <span class="icon-svg-inline" style="width:13px;height:13px;">${vectorSvg('edit')}</span>
            </button>
          </div>
          <div style="font-size:11.5px;color:var(--mint-deep);font-weight:700;margin-top:2px;display:flex;align-items:center;gap:4px;">
            <span class="icon-svg-inline" style="width:13px;height:13px;">${vectorSvg('cloudUp')}</span>
            <span>云同步已开 · ${(state.sharedLedgers || []).length} 个共享账本互通中</span>
          </div>
        </div>
      </div>

      <div class="tally-card">
        <div class="mine-stats-3">
          <div class="mine-stat-item">
            <div class="mine-stat-val tnum">${all.length}</div>
            <div class="mine-stat-lbl">累计笔数</div>
          </div>
          <div class="mine-stat-item">
            <div class="mine-stat-val tnum">${formatCompact(totalExp)}</div>
            <div class="mine-stat-lbl">累计支出</div>
          </div>
          <div class="mine-stat-item">
            <div class="mine-stat-val tnum">${monthRecs.length}</div>
            <div class="mine-stat-lbl">本月笔数</div>
          </div>
        </div>
      </div>

      <div class="section-head"><h3>我的工具箱</h3></div>
      <div class="bento-2">
        <div class="tally-card tool-tile" data-action="open-autorecord">
          <div class="tool-tile-top">
            ${appIconBox('autoRecord', 36)}
            <div class="mini-switch ${anyAutoEnabled() ? 'on' : ''}"><span></span></div>
          </div>
          <div>
            <div style="font-size:13.5px;font-weight:800;">自动记账</div>
            <div style="font-size:11px;color:${activeChannels.length ? 'var(--mint-deep)' : 'var(--text-muted)'};font-weight:700;">
              ${activeChannels.length ? `${activeChannels.join('·')}守护中` : '点击配置开关'}
            </div>
          </div>
        </div>

        <div class="tally-card tool-tile" data-action="open-budget">
          <div class="tool-tile-top">
            ${appIconBox('budget', 36)}
            <span style="color:var(--text-muted);font-size:13px;">↗</span>
          </div>
          <div>
            <div style="font-size:13.5px;font-weight:800;">预算设置</div>
            <div style="font-size:11px;color:var(--text-secondary);">
              ${ledger.budgetCents > 0 ? `每月 ¥${formatMoney(ledger.budgetCents)}` : '点击设定月上限'}
            </div>
          </div>
        </div>

        <div class="tally-card tool-tile" data-action="open-ledgers">
          <div class="tool-tile-top">
            ${appIconBox('ledger', 36)}
            <span style="color:var(--text-muted);font-size:13px;">↗</span>
          </div>
          <div>
            <div style="font-size:13.5px;font-weight:800;">账本管理</div>
            <div style="font-size:11px;color:var(--text-secondary);">共享 ${(state.sharedLedgers || []).length} · 个人 ${state.ledgers.length}</div>
          </div>
        </div>

        <div class="tally-card tool-tile" data-action="export-json">
          <div class="tool-tile-top">
            ${appIconBox('backup', 36)}
            <span style="color:var(--text-muted);font-size:13px;">↗</span>
          </div>
          <div>
            <div style="font-size:13.5px;font-weight:800;">备份与恢复</div>
            <div style="font-size:11px;color:var(--text-secondary);">导出当前演示 JSON</div>
          </div>
        </div>
      </div>

      <div class="tally-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer;" data-action="open-about">
        <div style="display:flex;align-items:center;gap:10px;">
          ${appIconBox('about', 34)}
          <div>
            <div style="font-size:13.5px;font-weight:800;">关于轻记 · v1.4.0</div>
            <div style="font-size:11px;color:var(--text-secondary);">纯净零广告 · 检查更新 / QQ群与作者微信</div>
          </div>
        </div>
        <span class="icon-svg-inline" style="color:var(--text-muted);">${vectorSvg('chevronRight')}</span>
      </div>

      <div class="tally-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:13.5px;font-weight:800;">下载真机 v1.4.0 正式版</div>
          <div style="font-size:11px;color:var(--text-secondary);">体验付款页秒记、共享账本与苹果网页互通</div>
        </div>
        <a href="#download-section" class="pill-btn dark" style="text-decoration:none;flex-shrink:0;">去下载 ↓</a>
      </div>
    `;
  }

  function updateNavIcons() {
    document.querySelectorAll('.dock-item').forEach((btn) => {
      const tab = btn.dataset.tab;
      const active = tab === ui.tab;
      btn.classList.toggle('active', active);
      const iconWrap = btn.querySelector('.dock-icon');
      if (iconWrap && NAV_ICONS[tab]) {
        iconWrap.innerHTML = active ? NAV_ICONS[tab].filled : NAV_ICONS[tab].outlined;
      }
    });
  }

  function renderAll() {
    document.getElementById('app-shell').dataset.tab = ui.tab;
    document.querySelectorAll('.tab-page').forEach((p) => {
      p.classList.toggle('active', p.id === `page-${ui.tab}`);
    });
    updateNavIcons();
    renderHome();
    renderBills();
    renderStats();
    renderMine();
  }

  function getEditorMascotMood(ed) {
    if (ed.type === 'income') return 'mint';
    const v = Number(ed.amountStr);
    if (!Number.isFinite(v) || v <= 0) return 'mango';
    if (v <= 50) return 'mint';
    if (v <= 200) return 'lavender';
    return 'coral';
  }

  function getAllTargetLedgers() {
    const personal = state.ledgers.map((l) => ({ kind: 'personal', id: l.id, name: l.name, emoji: '🔒' }));
    const shared = (state.sharedLedgers || []).map((l) => ({ kind: 'shared', id: l.id, name: l.name, emoji: l.emoji || '♥' }));
    return [...personal, ...shared];
  }

  // ===== 抽屉：记一笔 / 编辑（v1.4.0 防呆选本 + 寝室快捷填 + 柔彩选中 + 蛋蛋互动） =====
  function openRecordSheet(record = null, isSharedRecord = false) {
    const defaultShared = ui.tab === 'bills' && ui.billsMode === 'shared' && activeSharedLedger();
    ui.editor = record
      ? {
          id: record.id,
          targetKind: isSharedRecord ? 'shared' : 'personal',
          targetLedgerId: record.ledgerId,
          type: record.type,
          category: record.category,
          amountStr: (record.amountCents / 100).toFixed(2).replace(/\.00$/, ''),
          note: record.note || '',
          recordedAt: record.recordedAt,
        }
      : {
          id: null,
          targetKind: defaultShared ? 'shared' : 'personal',
          targetLedgerId: defaultShared ? defaultShared.id : state.activeLedgerId,
          type: 'expense',
          category: 'dining',
          amountStr: '',
          note: '',
          recordedAt: Date.now(),
        };
    renderRecordSheet();
    openOverlay('sheet');
  }

  function renderRecordSheet() {
    const ed = ui.editor;
    const keys = ed.type === 'expense' ? EXPENSE_KEYS : INCOME_KEYS;
    if (!keys.includes(ed.category)) ed.category = keys[0];
    const activeCat = CATEGORIES[ed.category];
    const dateChipText = dayLabel(dateKey(ed.recordedAt));
    const allTargets = getAllTargetLedgers();
    const curTarget = allTargets.find((t) => t.kind === ed.targetKind && t.id === ed.targetLedgerId) || allTargets[0];
    const isSharedTarget = curTarget && curTarget.kind === 'shared';
    const eggMood = getEditorMascotMood(ed);

    const sheet = document.getElementById('app-sheet');
    sheet.innerHTML = `
      <div class="sheet-handle"></div>
      <div class="sheet-top">
        <div style="display:flex;align-items:center;gap:6px;min-width:0;">
          <div class="segmented-pill">
            <button type="button" class="${ed.type === 'expense' ? 'active' : ''}" data-ed-type="expense">支出</button>
            <button type="button" class="${ed.type === 'income' ? 'active' : ''}" data-ed-type="income">收入</button>
          </div>
          ${!ed.id ? `
            <button type="button" class="ledger-pick-pill ${isSharedTarget ? 'is-shared' : ''}" data-cycle-target-ledger="1" title="点击切换记入的个人/共享账本">
              <span>${curTarget.emoji} ${escapeHtml(curTarget.name)}</span>
              <span>▾</span>
            </button>
          ` : ''}
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-shrink:0;">
          ${ed.id ? '<button type="button" class="link-btn" style="color:var(--coral-deep);" data-ed-delete="1">删除</button>' : ''}
          <button type="button" class="link-btn" data-close-overlay="1">取消</button>
        </div>
      </div>

      <div class="amount-display">
        <div>
          <div style="display:flex;align-items:center;gap:5px;font-size:11.5px;font-weight:700;color:${activeCat.color};">
            <span style="width:6px;height:6px;border-radius:50%;background:${activeCat.color};display:inline-block;"></span>
            <span>${activeCat.label}${isSharedTarget ? ' · 记入共享账本' : ''}</span>
          </div>
          <div class="amount-big tnum" style="color:${ed.type === 'income' ? 'var(--mint-deep)' : 'var(--ink)'}">
            ¥${ed.amountStr || '0.00'}
          </div>
        </div>
        <div class="egg-interactive" id="editor-egg" data-poke-egg="1" style="width:46px;height:46px;flex-shrink:0;" title="戳一戳小蛋触发互动彩蛋">
          ${ui.eggBubble ? `<span class="egg-speech-bubble">${escapeHtml(ui.eggBubble)}</span>` : ''}
          ${mascotSvg(eggMood)}
        </div>
      </div>

      <div class="cat-grid">
        ${keys.map((k) => {
          const c = CATEGORIES[k];
          return `
            <button type="button" class="cat-pick ${ed.category === k ? 'active' : ''}" data-ed-cat="${k}" style="--cat-bg:${c.bg};--cat-accent:${c.color};">
              ${catIconBox(c, 32)}
              <span>${c.label}</span>
            </button>
          `;
        }).join('')}
      </div>

      ${isSharedTarget && ed.type === 'expense' ? `
        <div class="dorm-quick-row">
          ${DORM_QUICK_TAGS.map((t, idx) => `
            <button type="button" class="dorm-quick-chip" data-dorm-quick="${idx}">${t.label}</button>
          `).join('')}
        </div>
      ` : ''}

      <div class="note-date-row">
        <span style="font-size:11.5px;font-weight:700;color:var(--text-secondary);">备注</span>
        <input class="note-input" id="ed-note-input" type="text" maxlength="24" placeholder="${isSharedTarget ? '例如：寝室电费 / 双人晚餐…' : '写一句小记，例如：冰美式…'}" value="${escapeHtml(ed.note)}" />
        <button type="button" class="date-capsule-btn" data-action="open-date-picker">${escapeHtml(dateChipText)}</button>
      </div>

      <div class="keypad">
        <button type="button" class="key-btn" data-key="1">1</button>
        <button type="button" class="key-btn" data-key="2">2</button>
        <button type="button" class="key-btn" data-key="3">3</button>
        <button type="button" class="key-btn muted" data-key="back" aria-label="退格" style="display:flex;align-items:center;justify-content:center;">
          <span class="icon-svg-inline" style="width:19px;height:19px;">${vectorSvg('backspace')}</span>
        </button>
        <button type="button" class="key-btn" data-key="4">4</button>
        <button type="button" class="key-btn" data-key="5">5</button>
        <button type="button" class="key-btn" data-key="6">6</button>
        <button type="button" class="key-btn muted" data-key="date">日期</button>
        <button type="button" class="key-btn" data-key="7">7</button>
        <button type="button" class="key-btn" data-key="8">8</button>
        <button type="button" class="key-btn" data-key="9">9</button>
        <button type="button" class="key-btn muted" data-key="clear">清零</button>
        <button type="button" class="key-btn" data-key=".">.</button>
        <button type="button" class="key-btn" data-key="0">0</button>
        <button type="button" class="key-btn" data-key="00">00</button>
        <button type="button" class="key-btn save" style="grid-row:auto;height:44px;" data-key="save">${ed.id ? '更新' : '保存'}</button>
      </div>
    `;
    const noteEl = document.getElementById('ed-note-input');
    if (noteEl) {
      noteEl.addEventListener('input', (e) => {
        if (ui.editor) ui.editor.note = e.target.value;
      });
    }
  }

  function handleKeypad(key) {
    if (!ui.editor) return;
    if (key === 'date') {
      openDatePickerSubModal();
      return;
    }
    let s = ui.editor.amountStr;
    if (key === 'back') {
      ui.editor.amountStr = s.slice(0, -1);
      renderRecordSheet();
      return;
    }
    if (key === 'clear') {
      ui.editor.amountStr = '';
      renderRecordSheet();
      return;
    }
    if (key === 'save') {
      const val = Number(ui.editor.amountStr);
      if (!Number.isFinite(val) || val <= 0) {
        showTallyPopup({
          brandText: '日常账本提示',
          title: '请先输入大于 0 的金额',
          subtitle: '点击下方数字键盘即可快速输入金额',
          showView: false,
        });
        return;
      }
      const cents = Math.round(val * 100);
      const isShared = ui.editor.targetKind === 'shared';
      const noteText = ui.editor.note.trim() || `${CATEGORIES[ui.editor.category].label}记录`;

      if (isShared) {
        if (ui.editor.id) {
          const target = (state.sharedRecords || []).find((r) => r.id === ui.editor.id);
          if (target) {
            target.type = ui.editor.type;
            target.category = ui.editor.category;
            target.note = noteText;
            target.amountCents = cents;
            target.recordedAt = ui.editor.recordedAt;
          }
        } else {
          state.sharedRecords.unshift({
            id: Date.now(),
            ledgerId: ui.editor.targetLedgerId,
            memberId: 'me',
            type: ui.editor.type,
            category: ui.editor.category,
            note: noteText,
            amountCents: cents,
            recordedAt: ui.editor.recordedAt,
            source: null,
          });
          state.activeSharedLedgerId = ui.editor.targetLedgerId;
          ui.tab = 'bills';
          ui.billsMode = 'shared';
        }
        const sl = (state.sharedLedgers || []).find((x) => x.id === ui.editor.targetLedgerId);
        showTallyPopup({
          brandText: `已同步至「${sl ? sl.name : '共享账本'}」✨`,
          title: `${CATEGORIES[ui.editor.category].label} · ${noteText}`,
          subtitle: '安卓 App 与 iPhone 网页版成员均已可见',
          amountText: `${ui.editor.type === 'income' ? '+' : '-'}¥${formatMoney(cents)}`,
          amountType: ui.editor.type,
          showView: false,
          iconHtml: catIconBox(CATEGORIES[ui.editor.category], 34),
        });
      } else if (ui.editor.id) {
        const target = state.records.find((r) => r.id === ui.editor.id);
        if (target) {
          target.type = ui.editor.type;
          target.category = ui.editor.category;
          target.note = noteText;
          target.amountCents = cents;
          target.recordedAt = ui.editor.recordedAt;
        }
      } else {
        state.records.unshift({
          id: Date.now(),
          ledgerId: ui.editor.targetLedgerId || state.activeLedgerId,
          type: ui.editor.type,
          category: ui.editor.category,
          note: noteText,
          amountCents: cents,
          recordedAt: ui.editor.recordedAt,
          auto: false,
          source: null,
        });
      }
      saveState();
      closeOverlays();
      renderAll();
      return;
    }
    if (key === '.') {
      if (s.includes('.')) return;
      ui.editor.amountStr = s ? `${s}.` : '0.';
    } else {
      const next = s === '0' ? key : s + key;
      const parts = next.split('.');
      if (parts[0].length > 7) return;
      if (parts[1] && parts[1].length > 2) return;
      ui.editor.amountStr = next;
    }
    renderRecordSheet();
  }

  // ===== 二级弹窗：全机型自适应日期选择弹窗 =====
  function openDatePickerSubModal() {
    if (!ui.editor) return;
    const d = new Date(ui.editor.recordedAt);
    ui.datePicker = {
      viewYear: d.getFullYear(),
      viewMonth: d.getMonth(),
      selectedYear: d.getFullYear(),
      selectedMonth: d.getMonth(),
      selectedDay: d.getDate(),
    };
    renderDatePickerSubModal();
    openSubModal();
  }

  function renderDatePickerSubModal() {
    const dp = ui.datePicker;
    if (!dp) return;
    const now = new Date();
    const daysInMonth = new Date(dp.viewYear, dp.viewMonth + 1, 0).getDate();
    const firstWeekday = (new Date(dp.viewYear, dp.viewMonth, 1).getDay() + 6) % 7;
    const box = document.getElementById('app-submodal');
    box.innerHTML = `
      <div class="dp-head">
        <div>
          <div style="font-size:11px;color:var(--text-secondary);font-weight:600;">选择记账日期</div>
          <div style="font-size:16px;font-weight:900;margin-top:2px;">${dp.selectedYear}年${dp.selectedMonth + 1}月${dp.selectedDay}日</div>
        </div>
        <button type="button" class="date-capsule-btn" data-dp-action="today">今天</button>
      </div>
      <div class="dp-nav">
        <span>${dp.viewYear}年${dp.viewMonth + 1}月</span>
        <div class="dp-nav-btns">
          <button type="button" class="dp-nav-btn" data-dp-action="prev" aria-label="上个月" style="display:inline-flex;align-items:center;justify-content:center;">
            <span class="icon-svg-inline" style="width:14px;height:14px;">${vectorSvg('chevronLeft')}</span>
          </button>
          <button type="button" class="dp-nav-btn" data-dp-action="next" aria-label="下个月" style="display:inline-flex;align-items:center;justify-content:center;">
            <span class="icon-svg-inline" style="width:14px;height:14px;">${vectorSvg('chevronRight')}</span>
          </button>
        </div>
      </div>
      <div class="dp-grid" style="margin-bottom:4px;font-size:10.5px;color:var(--text-muted);font-weight:700;">
        ${WEEK_LABELS.map((w) => `<span>${w}</span>`).join('')}
      </div>
      <div class="dp-grid">
        ${Array(firstWeekday).fill('<div></div>').join('')}
        ${Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const isSelected = dp.viewYear === dp.selectedYear && dp.viewMonth === dp.selectedMonth && day === dp.selectedDay;
          const isToday = dp.viewYear === now.getFullYear() && dp.viewMonth === now.getMonth() && day === now.getDate();
          return `<button type="button" class="dp-day ${isSelected ? 'active' : ''} ${isToday ? 'today' : ''}" data-dp-day="${day}">${day}</button>`;
        }).join('')}
      </div>
      <div class="dp-footer">
        <button type="button" class="btn-soft" style="padding:7px 14px;font-size:12px;" data-dp-action="cancel">取消</button>
        <button type="button" class="btn-ink" style="padding:7px 18px;font-size:12px;" data-dp-action="confirm">确定</button>
      </div>
    `;
    box.querySelectorAll('[data-dp-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        dp.selectedYear = dp.viewYear;
        dp.selectedMonth = dp.viewMonth;
        dp.selectedDay = Number(btn.dataset.dpDay);
        renderDatePickerSubModal();
      });
    });
    box.querySelectorAll('[data-dp-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.dpAction;
        if (act === 'cancel') return closeSubModal();
        if (act === 'today') {
          const t = new Date();
          dp.viewYear = dp.selectedYear = t.getFullYear();
          dp.viewMonth = dp.selectedMonth = t.getMonth();
          dp.selectedDay = t.getDate();
          return renderDatePickerSubModal();
        }
        if (act === 'prev' || act === 'next') {
          const shift = act === 'prev' ? -1 : 1;
          const nextDate = new Date(dp.viewYear, dp.viewMonth + shift, 1);
          dp.viewYear = nextDate.getFullYear();
          dp.viewMonth = nextDate.getMonth();
          const maxD = new Date(dp.viewYear, dp.viewMonth + 1, 0).getDate();
          dp.selectedYear = dp.viewYear;
          dp.selectedMonth = dp.viewMonth;
          dp.selectedDay = Math.min(dp.selectedDay, maxD);
          return renderDatePickerSubModal();
        }
        if (act === 'confirm' && ui.editor) {
          const prev = new Date(ui.editor.recordedAt);
          const merged = new Date(dp.selectedYear, dp.selectedMonth, dp.selectedDay, prev.getHours(), prev.getMinutes(), prev.getSeconds());
          ui.editor.recordedAt = merged.getTime();
          closeSubModal();
          renderRecordSheet();
        }
      });
    });
  }

  // ===== 弹窗：截屏批量识账（单图账单列表 / 多图合并自动去重） =====
  function openBatchScanModal(sampleKey = 'list') {
    const samples = buildBatchSamples();
    const sample = samples[sampleKey] || samples.list;
    ui.batchModal = {
      sampleKey,
      imageCount: sample.imageCount,
      duplicateSkipped: sample.duplicateSkipped,
      items: sample.items.map((x) => ({ ...x })),
      editingCatIdx: -1,
    };
    renderBatchScanModal();
    openOverlay('modal');
    if (window.innerWidth <= 960) {
      document.getElementById('preview-stage').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function renderBatchScanModal() {
    const bm = ui.batchModal;
    if (!bm) return;
    const selected = bm.items.filter((i) => i.checked);
    const expSum = selected.filter((i) => i.type === 'expense').reduce((s, i) => s + i.amountCents, 0);
    const incSum = selected.filter((i) => i.type === 'income').reduce((s, i) => s + i.amountCents, 0);
    const allChecked = bm.items.length > 0 && selected.length === bm.items.length;

    const summaryParts = [];
    if (bm.imageCount > 1) summaryParts.push(`共 ${bm.imageCount} 张图`);
    summaryParts.push(`已选 ${selected.length}/${bm.items.length} 笔`);
    if (expSum > 0) summaryParts.push(`支出 ¥${formatMoney(expSum)}`);
    if (incSum > 0) summaryParts.push(`收入 ¥${formatMoney(incSum)}`);

    const modal = document.getElementById('app-modal');
    modal.innerHTML = `
      <div class="sheet-top" style="margin-bottom:4px;">
        <strong style="font-size:15px;">识图批量入账 · ${bm.items.length} 笔</strong>
        <button type="button" class="date-capsule-btn" id="batch-toggle-all">${allChecked ? '全不选' : '全选'}</button>
      </div>
      <div style="font-size:11px;color:var(--text-secondary);">${summaryParts.join(' · ')}</div>
      ${bm.duplicateSkipped > 0 ? `<div style="font-size:10.5px;color:var(--mint-deep);font-weight:700;margin-top:2px;">✓ 跨图翻页重叠已自动去重 ${bm.duplicateSkipped} 笔</div>` : ''}

      <div class="batch-sample-tabs">
        <button type="button" class="batch-sample-btn ${bm.sampleKey === 'list' ? 'active' : ''}" data-batch-sample="list">单张微信账单列表</button>
        <button type="button" class="batch-sample-btn ${bm.sampleKey === 'multi' ? 'active' : ''}" data-batch-sample="multi">多张图合并去重</button>
      </div>

      <div class="batch-list">
        ${bm.items.map((item, idx) => {
          const cat = CATEGORIES[item.category] || CATEGORIES.other;
          const sign = item.type === 'income' ? '+' : '-';
          const catOptions = item.type === 'income' ? INCOME_KEYS : EXPENSE_KEYS;
          return `
            <div class="batch-item ${item.checked ? '' : 'unchecked'}">
              <div class="batch-row-main">
                <button type="button" class="batch-check" data-batch-check="${idx}" aria-label="勾选">${item.checked ? '✓' : ''}</button>
                <div class="batch-meta">
                  <div class="batch-note">${escapeHtml(item.note)}</div>
                  <div class="batch-sub">
                    <button type="button" class="batch-cat-chip" data-batch-cat-toggle="${idx}">${cat.label} ▾</button>
                    <span class="tnum">${dayLabel(dateKey(item.recordedAt))} ${formatTime(item.recordedAt)}</span>
                  </div>
                </div>
                <div class="batch-amt tnum ${item.type}">${sign}¥${formatMoney(item.amountCents)}</div>
              </div>
              ${bm.editingCatIdx === idx ? `
                <div class="batch-cat-picker">
                  ${catOptions.map((ck) => {
                    const opt = CATEGORIES[ck];
                    const active = item.category === ck;
                    return `
                      <button type="button" class="batch-cat-opt ${active ? 'active' : ''}" data-batch-set-cat="${idx}:${ck}" style="display:inline-flex;align-items:center;gap:4px;">
                        <span class="icon-svg-inline" style="width:12px;height:12px;color:${active ? '#fff' : opt.color};">${vectorSvg(opt.vector)}</span>
                        <span>${opt.label}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>

      <div class="batch-footer">
        <button type="button" class="btn-soft" style="padding:7px 14px;font-size:12px;" data-close-overlay="1">取消</button>
        <button type="button" class="btn-ink" id="batch-confirm-btn" style="padding:7px 16px;font-size:12px;${selected.length ? '' : 'opacity:0.45;pointer-events:none;'}">
          确认入账 ${selected.length} 笔
        </button>
      </div>
    `;

    document.getElementById('batch-toggle-all').addEventListener('click', () => {
      const next = !allChecked;
      bm.items.forEach((it) => (it.checked = next));
      renderBatchScanModal();
    });
    modal.querySelectorAll('[data-batch-sample]').forEach((btn) => {
      btn.addEventListener('click', () => openBatchScanModal(btn.dataset.batchSample));
    });
    modal.querySelectorAll('[data-batch-check]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.batchCheck);
        bm.items[i].checked = !bm.items[i].checked;
        renderBatchScanModal();
      });
    });
    modal.querySelectorAll('[data-batch-cat-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.batchCatToggle);
        bm.editingCatIdx = bm.editingCatIdx === i ? -1 : i;
        renderBatchScanModal();
      });
    });
    modal.querySelectorAll('[data-batch-set-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [iStr, ck] = btn.dataset.batchSetCat.split(':');
        bm.items[Number(iStr)].category = ck;
        bm.editingCatIdx = -1;
        renderBatchScanModal();
      });
    });
    document.getElementById('batch-confirm-btn').addEventListener('click', () => {
      const chosen = bm.items.filter((i) => i.checked);
      if (!chosen.length) return;
      const baseId = Date.now();
      const insertedIds = [];
      let expTotal = 0;
      let incTotal = 0;
      chosen.forEach((it, idx) => {
        const id = baseId + idx;
        insertedIds.push(id);
        if (it.type === 'expense') expTotal += it.amountCents;
        else incTotal += it.amountCents;
        state.records.unshift({
          id,
          ledgerId: state.activeLedgerId,
          type: it.type,
          category: it.category,
          note: it.note,
          amountCents: it.amountCents,
          recordedAt: it.recordedAt,
          auto: true,
          source: it.source,
        });
      });
      const dupMsg = bm.duplicateSkipped > 0 ? `（跳过 ${bm.duplicateSkipped} 笔重复）` : '';
      state.diagnostics.unshift(`${formatTime(Date.now())} · 批量识账 · 已批量入账 ${chosen.length} 笔${dupMsg}`);
      state.diagnostics = state.diagnostics.slice(0, 6);
      saveState();
      closeOverlays();
      ui.tab = 'bills';
      renderAll();

      const summaryParts2 = [];
      if (expTotal > 0) summaryParts2.push(`支出 ¥${formatMoney(expTotal)}`);
      if (incTotal > 0) summaryParts2.push(`收入 ¥${formatMoney(incTotal)}`);
      if (bm.duplicateSkipped > 0) summaryParts2.push(`已去重 ${bm.duplicateSkipped} 笔`);

      showTallyPopup({
        brandText: `轻记已批量入账 ${chosen.length} 笔`,
        title: bm.imageCount > 1 ? `已合并导入 ${bm.imageCount} 张截图账单` : '已从账单列表截屏批量入账',
        subtitle: summaryParts2.join(' · '),
        amountText: expTotal > 0 ? `-¥${formatMoney(expTotal)}` : `+¥${formatMoney(incTotal)}`,
        amountType: expTotal > 0 ? 'expense' : 'income',
        hint: '支持一键全部撤销',
        undoIds: insertedIds,
        undoLabel: '全部撤销',
        showView: true,
        iconHtml: appIconBox('photoScan', 34),
      });
    });
  }

  // ===== 弹窗：搜索 / 日历 / 自动记账 / 预算 / 账本 / 关于 =====
  function openSearchModal() {
    const modal = document.getElementById('app-modal');
    modal.innerHTML = `
      <div class="sheet-top">
        <strong style="font-size:15px;">搜索账单（支持金额前缀）</strong>
        <button type="button" class="link-btn" data-close-overlay="1">关闭</button>
      </div>
      <input type="text" class="search-input" id="search-box" placeholder="输入关键词如 微信 / 咖啡，或数字如 18 / 24.5" autofocus />
      <div id="search-results" style="margin-top:10px;max-height:330px;overflow-y:auto;"></div>
    `;
    openOverlay('modal');
    const box = document.getElementById('search-box');
    const res = document.getElementById('search-results');
    const run = () => {
      const q = box.value.trim();
      const list = ledgerRecords();
      const isNum = /^\d+(\.\d*)?$/.test(q);
      const matched = !q
        ? list.slice(0, 6)
        : list.filter((r) => {
            const cat = CATEGORIES[r.category]?.label || '';
            const amtYuan = (r.amountCents / 100).toFixed(2);
            if (isNum) return amtYuan.startsWith(q) || String(Math.floor(r.amountCents / 100)).startsWith(q);
            return (r.note || '').includes(q) || cat.includes(q);
          });
      res.innerHTML = matched.length
        ? matched.map(renderRecordRow).join('')
        : '<div style="text-align:center;padding:24px 0;color:var(--text-muted);font-size:12.5px;">没有找到匹配的账单</div>';
    };
    box.addEventListener('input', run);
    run();
  }

  function openCalendarModal() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
    const all = ledgerRecords();
    const dayMap = {};
    all.forEach((r) => {
      const d = new Date(r.recordedAt);
      if (d.getFullYear() === year && d.getMonth() === month && r.type === 'expense') {
        const day = d.getDate();
        dayMap[day] = (dayMap[day] || 0) + r.amountCents;
      }
    });
    let selectedDay = now.getDate();

    const modal = document.getElementById('app-modal');
    const render = () => {
      const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(selectedDay).padStart(2, '0')}`;
      const dayList = all.filter((r) => dateKey(r.recordedAt) === key);
      modal.innerHTML = `
        <div class="sheet-top">
          <div style="display:flex;align-items:center;gap:8px;">
            ${appIconBox('calendar', 28)}
            <strong style="font-size:15px;">${year}年${month + 1}月记账日历</strong>
          </div>
          <button type="button" class="link-btn" data-close-overlay="1">完成</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:10.5px;color:var(--text-muted);font-weight:700;">
          ${WEEK_LABELS.map((w) => `<span>${w}</span>`).join('')}
        </div>
        <div class="calendar-grid">
          ${Array(firstWeekday).fill('<div></div>').join('')}
          ${Array.from({ length: daysInMonth }, (_, i) => {
            const d = i + 1;
            const amt = dayMap[d] || 0;
            return `
              <div class="cal-cell ${d === selectedDay ? 'active' : ''}" data-cal-day="${d}">
                <span>${d}</span>
                <span class="cal-amt tnum">${amt > 0 ? `-${Math.round(amt / 100)}` : '·'}</span>
              </div>
            `;
          }).join('')}
        </div>
        <div style="margin-top:12px;border-top:1px solid var(--divider);padding-top:8px;">
          <div style="font-size:12px;font-weight:700;color:var(--text-secondary);margin-bottom:4px;">${month + 1}月${selectedDay}日明细（${dayList.length} 笔）</div>
          ${dayList.length ? dayList.map(renderRecordRow).join('') : '<div style="font-size:12px;color:var(--text-muted);padding:8px 0;">当日暂无记录</div>'}
        </div>
      `;
      modal.querySelectorAll('[data-cal-day]').forEach((cell) => {
        cell.addEventListener('click', () => {
          selectedDay = Number(cell.dataset.calDay);
          render();
        });
      });
    };
    render();
    openOverlay('modal');
  }

  function openAutoRecordModal() {
    const s = state.settings;
    const modal = document.getElementById('app-modal');
    modal.innerHTML = `
      <div class="sheet-top" style="margin-bottom:8px;">
        <div style="display:flex;align-items:center;gap:8px;">
          ${appIconBox('autoRecord', 28)}
          <strong style="font-size:16px;">自动记账</strong>
        </div>
        <button type="button" class="link-btn" data-close-overlay="1">完成</button>
      </div>

      <div class="auto-block" style="border-top:none;padding-top:2px;">
        <div class="auto-block-head">
          <div>
            <div style="font-size:13px;font-weight:800;">付款页自动识别（不截图自动记）</div>
            <div style="font-size:10.5px;font-weight:700;color:${s.pageAutoEnabled ? 'var(--mint-deep)' : 'var(--text-muted)'};">
              ${s.pageAutoEnabled ? '已开启 · 微信/支付宝付完款免截图秒记' : '关闭中'}
            </div>
          </div>
          <button type="button" class="mini-switch ${s.pageAutoEnabled ? 'on' : ''}" data-auto-toggle="pageAutoEnabled" style="border:none;cursor:pointer;"><span></span></button>
        </div>
        <p class="auto-block-desc"><strong>实测机型：</strong><strong>小米 / 红米、vivo、OPPO</strong> 支持微信与支付宝付款页无感秒记；<strong>荣耀</strong>暂不支持无感触发，请使用下方「截屏自动记账」。</p>
      </div>

      <div class="auto-block">
        <div class="auto-block-head">
          <div>
            <div style="font-size:13px;font-weight:800;">截屏自动记账（零无障碍）</div>
            <div style="font-size:10.5px;font-weight:700;color:${s.screenshotAutoEnabled ? 'var(--mint-deep)' : 'var(--text-muted)'};">
              ${s.screenshotAutoEnabled ? '已开启 · 截屏后后台离线自动入账' : '关闭中'}
            </div>
          </div>
          <button type="button" class="mini-switch ${s.screenshotAutoEnabled ? 'on' : ''}" data-auto-toggle="screenshotAutoEnabled" style="border:none;cursor:pointer;"><span></span></button>
        </div>
        <div class="auto-green-box">
          <strong>荣耀及全品牌通用：</strong>手动截屏后后台离线自动入账；支持单张账单列表、微信支付双卡凭证、滚动长截屏及相册一次多选 20 张图批量识账。
        </div>
      </div>

      <div class="auto-block">
        <div class="auto-block-head">
          <div>
            <div style="font-size:13px;font-weight:800;">通知记账（可选 · 免无障碍）</div>
            <div style="font-size:10.5px;font-weight:700;color:${s.notifyAutoEnabled ? 'var(--mint-deep)' : 'var(--text-muted)'};">
              ${s.notifyAutoEnabled ? '已开启 · 严格仅监听微信支付与支付宝通知（防陌生短信误记）' : '关闭中'}
            </div>
          </div>
          <button type="button" class="mini-switch ${s.notifyAutoEnabled ? 'on' : ''}" data-auto-toggle="notifyAutoEnabled" style="border:none;cursor:pointer;"><span></span></button>
        </div>
      </div>

      <div class="auto-block">
        <div class="auto-block-head">
          <div>
            <div style="font-size:13px;font-weight:800;">入账成功弹窗提醒</div>
            <div style="font-size:10.5px;font-weight:700;color:${s.popupEnabled ? 'var(--mint-deep)' : 'var(--text-muted)'};">
              ${s.popupEnabled ? '已开启 · 顶部轻盈弹出轻记确认卡片' : '关闭中'}
            </div>
          </div>
          <button type="button" class="mini-switch ${s.popupEnabled ? 'on' : ''}" data-auto-toggle="popupEnabled" style="border:none;cursor:pointer;"><span></span></button>
        </div>
        <p class="auto-block-desc">采用轻记奶白薄荷卡片，展示来源、分类与金额，约 4.5 秒自动收起，支持一键「撤销」或「查看账单」。</p>
        <button type="button" class="auto-action-link" id="modal-preview-popup">预览弹窗效果 &gt;</button>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
        <button type="button" class="btn-ink" style="padding:8px 10px;font-size:11.5px;" id="modal-sim-btn">
          <span class="icon-svg-inline" style="width:13px;height:13px;">${vectorSvg('bolt')}</span> 模拟付款入账
        </button>
        <button type="button" class="btn-soft" style="padding:8px 10px;font-size:11.5px;" id="modal-batch-btn">
          <span class="icon-svg-inline" style="width:13px;height:13px;">${vectorSvg('photoScan')}</span> 试玩批量识账
        </button>
      </div>

      <div style="font-size:11px;font-weight:800;margin:10px 0 5px;">最近脱敏识别状态</div>
      <div style="background:rgba(27,29,33,0.05);border-radius:12px;padding:8px 10px;font-size:10.5px;color:var(--text-secondary);display:flex;flex-direction:column;gap:4px;">
        ${state.diagnostics.slice(0, 4).map((d) => `<div>${escapeHtml(d)}</div>`).join('')}
      </div>
    `;
    openOverlay('modal');

    modal.querySelectorAll('[data-auto-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.autoToggle;
        state.settings[k] = !state.settings[k];
        saveState();
        renderMine();
        openAutoRecordModal();
      });
    });
    document.getElementById('modal-preview-popup').addEventListener('click', () => {
      closeOverlays();
      showTallyPopup({
        brandText: '轻记已自动入账（预览）',
        title: '餐饮 · 微信支付 · 瑞幸咖啡',
        subtitle: '自动入账成功，点右侧按钮可随时一键撤销',
        amountText: '-¥18.50',
        amountType: 'expense',
        hint: '预览卡片不写入账单',
        undoIds: [],
        showView: true,
        iconHtml: catIconBox(CATEGORIES.dining, 34),
      });
    });
    document.getElementById('modal-sim-btn').addEventListener('click', () => {
      closeOverlays();
      simulateAutoRecord();
    });
    document.getElementById('modal-batch-btn').addEventListener('click', () => {
      openBatchScanModal('list');
    });
  }

  function openBudgetModal() {
    const ledger = activeLedger();
    const currentYuan = ledger.budgetCents > 0 ? (ledger.budgetCents / 100).toFixed(0) : '';
    const modal = document.getElementById('app-modal');
    modal.innerHTML = `
      <div class="sheet-top">
        <div style="display:flex;align-items:center;gap:8px;">
          ${appIconBox('budget', 28)}
          <strong style="font-size:15px;">设置月度预算</strong>
        </div>
        <button type="button" class="link-btn" data-close-overlay="1">取消</button>
      </div>
      <p style="font-size:12px;color:var(--text-secondary);margin:0 0 10px;">
        为「${escapeHtml(ledger.name)}」设定月消费上限，超支时首页和元气团子会即时提醒。
      </p>
      <input type="number" class="search-input" id="budget-input" min="0" step="100" placeholder="例如 2000（留空或 0 表示不限制）" value="${currentYuan}" />
      <div style="display:flex;gap:8px;margin-top:12px;">
        <button type="button" class="btn-soft" style="flex:1;" id="budget-clear">清除预算</button>
        <button type="button" class="btn-ink" style="flex:1;" id="budget-save">保存生效</button>
      </div>
    `;
    openOverlay('modal');
    document.getElementById('budget-save').addEventListener('click', () => {
      const val = Number(document.getElementById('budget-input').value);
      ledger.budgetCents = Number.isFinite(val) && val > 0 ? Math.round(val * 100) : 0;
      state.mascotOverride = null;
      saveState();
      closeOverlays();
      renderAll();
    });
    document.getElementById('budget-clear').addEventListener('click', () => {
      ledger.budgetCents = 0;
      state.mascotOverride = null;
      saveState();
      closeOverlays();
      renderAll();
    });
  }

  function openSharedInviteModal() {
    const ledger = activeSharedLedger();
    if (!ledger) return;
    const h5Url = `https://share.xptally.dpdns.org/?code=${ledger.inviteCode}`;
    const wechatCopy = `我邀请你加入日常账本共享本「${ledger.name}」，邀请码：${ledger.inviteCode}（安卓复制后打开日常账本自动弹窗加入；iPhone/电脑点链接 3 秒登录互通：${h5Url}）`;
    const modal = document.getElementById('app-modal');
    modal.innerHTML = `
      <div class="sheet-top">
        <strong style="font-size:15px;">💌 邀请 TA 一起记账</strong>
        <button type="button" class="link-btn" data-close-overlay="1">完成</button>
      </div>
      <div style="font-size:12px;color:var(--text-secondary);">将下方口令发给微信好友或寝室群，安卓自动弹窗加入，苹果点链接直接登录：</div>
      <div class="invite-code-hero">
        <div style="font-size:11px;font-weight:700;color:#147A5E;">${ledger.emoji || '📒'} ${escapeHtml(ledger.name)} · 6位邀请码</div>
        <div class="invite-code-digits tnum">${escapeHtml(ledger.inviteCode)}</div>
        <div style="font-size:10.5px;color:#5A6E68;">苹果 / 电脑直达：share.xptally.dpdns.org/?code=${escapeHtml(ledger.inviteCode)}</div>
      </div>
      <button type="button" class="btn-ink" id="btn-copy-invite-full" style="width:100%;padding:11px;">一键复制微信邀请口令（含苹果链接）</button>
      <a href="${h5Url}" target="_blank" rel="noopener" class="btn-mint-soft" style="width:100%;margin-top:8px;padding:10px;text-align:center;">在浏览器打开真实苹果网页版 →</a>
    `;
    openOverlay('modal');
    document.getElementById('btn-copy-invite-full').addEventListener('click', (e) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(wechatCopy).catch(() => {});
      }
      e.target.textContent = '已复制口令 ✓ 快发去微信群吧';
    });
  }

  function openSharedAaModal() {
    const ledger = activeSharedLedger();
    if (!ledger) return;
    const recs = sharedLedgerRecords(ledger.id);
    const res = computeAaSettlement(ledger, recs);
    const summaryLines = [
      `【${ledger.name} · AA 结账清单】`,
      `共同总支出：¥${formatMoney(res.totalCents)}（${ledger.members.length}人，人均 ¥${formatMoney(res.avgCents)}）`,
      ...(res.transfers.length
        ? res.transfers.map((t) => `• ${t.from.name} 转给 ${t.to.name} ¥${formatMoney(t.amountCents)}`)
        : ['• 大家已经平账，无需互相转账！']),
    ].join('\n');

    const modal = document.getElementById('app-modal');
    modal.innerHTML = `
      <div class="sheet-top">
        <strong style="font-size:15px;">🧮 一键 AA 算账</strong>
        <button type="button" class="link-btn" data-close-overlay="1">完成</button>
      </div>
      <div class="bento-2" style="margin-bottom:10px;">
        <div class="tally-card" style="padding:10px 12px;">
          <div class="mini-title"><span>共同总支出</span></div>
          <div class="mini-val tnum" style="font-size:17px;">¥${formatMoney(res.totalCents)}</div>
        </div>
        <div class="tally-card" style="padding:10px 12px;">
          <div class="mini-title"><span>每人均摊</span></div>
          <div class="mini-val tnum" style="font-size:17px;color:var(--mint-deep);">¥${formatMoney(res.avgCents)}</div>
        </div>
      </div>

      <div style="font-size:11.5px;font-weight:800;margin:4px 0 6px;">最少转账结账方案</div>
      ${res.transfers.length ? res.transfers.map((t) => `
        <div class="aa-transfer-card">
          <span><strong>${escapeHtml(t.from.name)}</strong> → 转给 <strong>${escapeHtml(t.to.name)}</strong></span>
          <span class="tnum" style="color:#147A5E;font-size:14px;">¥${formatMoney(t.amountCents)}</span>
        </div>
      `).join('') : '<div class="auto-green-box" style="margin-bottom:8px;">当前收支完全持平，大家不用互相转账啦 🎉</div>'}

      <div style="font-size:11.5px;font-weight:800;margin:10px 0 4px;">各成员垫付明细</div>
      <div class="tally-card" style="padding:4px 10px;margin-bottom:10px;">
        ${res.rows.map((row) => `
          <div class="aa-member-row">
            <span><span class="member-tag" style="background:${row.member.bg};color:${row.member.color};">${escapeHtml(row.member.name)}</span></span>
            <span class="tnum" style="color:var(--text-secondary);">已付 ¥${formatMoney(row.paidCents)}</span>
            <span class="tnum" style="font-weight:800;color:${row.netCents >= 0 ? 'var(--mint-deep)' : 'var(--coral-deep)'};">
              ${row.netCents >= 0 ? `应收 +¥${formatMoney(row.netCents)}` : `应付 -¥${formatMoney(-row.netCents)}`}
            </span>
          </div>
        `).join('')}
      </div>
      <button type="button" class="btn-ink" id="btn-copy-aa-summary" style="width:100%;padding:10px;">一键复制结账单发微信群</button>
    `;
    openOverlay('modal');
    document.getElementById('btn-copy-aa-summary').addEventListener('click', (e) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summaryLines).catch(() => {});
      }
      e.target.textContent = '结账清单已复制 ✓';
    });
  }

  function openSharedManageModal() {
    const ledger = activeSharedLedger();
    if (!ledger) return;
    const modal = document.getElementById('app-modal');
    modal.innerHTML = `
      <div class="sheet-top">
        <strong style="font-size:15px;">⚙️ ${escapeHtml(ledger.name)}</strong>
        <button type="button" class="link-btn" data-close-overlay="1">完成</button>
      </div>
      <div style="font-size:11.5px;font-weight:800;color:var(--text-secondary);">账本成员（${ledger.members.length} 人 · 微信群式管理）</div>
      <div class="member-wall">
        ${ledger.members.map((m) => `
          <div class="member-wall-item">
            <div class="member-wall-egg">${mascotSvg(m.mood)}</div>
            <span>${escapeHtml(m.name)}</span>
          </div>
        `).join('')}
      </div>
      <div class="auto-block">
        <div class="auto-block-head">
          <div>
            <div style="font-size:13px;font-weight:800;">允许成员互相修改账单</div>
            <div style="font-size:10.5px;color:var(--text-secondary);">关闭后仅房主与记账人本人可修改删除</div>
          </div>
          <button type="button" class="mini-switch ${ledger.allowMemberEdit ? 'on' : ''}" id="toggle-shared-edit" style="border:none;cursor:pointer;"><span></span></button>
        </div>
      </div>
      <div class="auto-green-box" style="margin-top:8px;">
        <strong>防剧透保护默认开启：</strong>手机自动记账默认只落入你的个人默认账本，不会误把买礼物或私人开销同步进共享本。
      </div>
    `;
    openOverlay('modal');
    document.getElementById('toggle-shared-edit').addEventListener('click', () => {
      ledger.allowMemberEdit = !ledger.allowMemberEdit;
      saveState();
      openSharedManageModal();
    });
  }

  function openCreateOrJoinSharedModal() {
    const modal = document.getElementById('app-modal');
    modal.innerHTML = `
      <div class="sheet-top">
        <strong style="font-size:15px;">新建或加入共享账本</strong>
        <button type="button" class="link-btn" data-close-overlay="1">取消</button>
      </div>
      <div style="font-size:11.5px;font-weight:800;margin-bottom:6px;">一键按场景新建</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-bottom:10px;">
        <button type="button" class="shared-quick-btn aa" data-preset-shared="dorm">🏠 寝室公费</button>
        <button type="button" class="shared-quick-btn invite" data-preset-shared="couple">💕 情侣双人</button>
        <button type="button" class="shared-quick-btn manage" data-preset-shared="trip">✈️ 旅游聚会</button>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:12px;">
        <input type="text" class="search-input" id="new-shared-name" maxlength="14" placeholder="输入新共享账本名（如 毕业旅行AA本）" />
        <button type="button" class="btn-ink" id="btn-create-shared-ok" style="flex-shrink:0;">创建</button>
      </div>
      <div style="border-top:1px solid var(--divider);padding-top:10px;">
        <div style="font-size:11.5px;font-weight:800;margin-bottom:6px;">已有 6 位邀请码？立即演示加入</div>
        <div style="display:flex;gap:8px;">
          <input type="text" class="search-input" id="join-shared-code" maxlength="6" placeholder="输入任意 6 位码体验加入" />
          <button type="button" class="btn-mint-soft" id="btn-join-shared-ok" style="flex-shrink:0;">加入</button>
        </div>
      </div>
    `;
    openOverlay('modal');
    const presets = {
      dorm: { name: '405 寝室公费本', emoji: '🏠' },
      couple: { name: '恋爱日常小账本', emoji: '💕' },
      trip: { name: '川西自驾 AA 本', emoji: '✈️' },
    };
    modal.querySelectorAll('[data-preset-shared]').forEach((b) => {
      b.addEventListener('click', () => {
        const p = presets[b.dataset.presetShared];
        document.getElementById('new-shared-name').value = p.name;
      });
    });
    document.getElementById('btn-create-shared-ok').addEventListener('click', () => {
      const name = document.getElementById('new-shared-name').value.trim() || '新建共享小账本';
      const code = Math.random().toString(36).slice(2, 8).toUpperCase();
      const id = `shared_${Date.now()}`;
      state.sharedLedgers.push({
        id,
        name,
        scene: 'trip',
        emoji: '✈️',
        inviteCode: code,
        budgetCents: 150000,
        allowMemberEdit: true,
        members: [{ id: 'me', name: '我', role: '房主', mood: 'mint', bg: '#E3F8F0', color: '#147A5E' }],
      });
      state.activeSharedLedgerId = id;
      ui.tab = 'bills';
      ui.billsMode = 'shared';
      ui.sharedMemberFilter = 'all';
      saveState();
      renderAll();
      openSharedInviteModal();
    });
    document.getElementById('btn-join-shared-ok').addEventListener('click', () => {
      const code = (document.getElementById('join-shared-code').value.trim() || 'TALLY6').toUpperCase();
      const id = `shared_join_${Date.now()}`;
      state.sharedLedgers.push({
        id,
        name: `好友共享本 (${code})`,
        scene: 'couple',
        emoji: '🤝',
        inviteCode: code,
        budgetCents: 100000,
        allowMemberEdit: true,
        members: [
          { id: 'host', name: '邀请人', role: '房主', mood: 'mango', bg: '#FFF3DA', color: '#B86A0B' },
          { id: 'me', name: '我', role: '成员', mood: 'mint', bg: '#E3F8F0', color: '#147A5E' },
        ],
      });
      state.activeSharedLedgerId = id;
      ui.tab = 'bills';
      ui.billsMode = 'shared';
      ui.sharedMemberFilter = 'all';
      saveState();
      closeOverlays();
      renderAll();
      showTallyPopup({
        brandText: '已加入共享账本 ✨',
        title: `欢迎加入「好友共享本 (${code})」`,
        subtitle: '现在记一笔或点 AA 算账即可体验多人协作',
        showView: false,
      });
    });
  }

  function openLedgersModal() {
    const modal = document.getElementById('app-modal');
    modal.innerHTML = `
      <div class="sheet-top">
        <div style="display:flex;align-items:center;gap:8px;">
          ${appIconBox('ledger', 28)}
          <strong style="font-size:15px;">账本管理</strong>
        </div>
        <button type="button" class="link-btn" data-close-overlay="1">完成</button>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <span style="font-size:11.5px;font-weight:800;color:#C43B5E;">♥ 情侣 / 多人共享账本（${(state.sharedLedgers || []).length}）</span>
        <button type="button" class="link-btn" id="btn-modal-new-shared" style="color:var(--mint-deep);">+ 新建 / 加入</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:7px;margin-bottom:12px;">
        ${(state.sharedLedgers || []).map((sl) => `
          <button type="button" class="tally-card" data-open-shared-from-modal="${sl.id}" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;text-align:left;border:1px solid #E5EFEA;">
            <div>
              <div style="font-size:13px;font-weight:800;">${sl.emoji || '📒'} ${escapeHtml(sl.name)}</div>
              <div style="font-size:11px;color:var(--text-muted);">${sl.members.length} 人互通 · 邀请码 ${escapeHtml(sl.inviteCode)}</div>
            </div>
            <span style="font-size:11.5px;font-weight:800;color:var(--mint-deep);">去查看 →</span>
          </button>
        `).join('')}
      </div>
      <div style="font-size:11.5px;font-weight:800;color:var(--text-secondary);margin-bottom:6px;">🔒 个人私密账本（仅本人可见）</div>
      <div style="display:flex;flex-direction:column;gap:7px;margin-bottom:12px;">
        ${state.ledgers.map((l) => `
          <button type="button" class="tally-card" data-switch-ledger="${l.id}" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;text-align:left;border:${l.id === state.activeLedgerId ? '1.5px solid var(--ink)' : '1px solid var(--divider)'};">
            <div>
              <div style="font-size:13.5px;font-weight:800;">${escapeHtml(l.name)}</div>
              <div style="font-size:11px;color:var(--text-muted);">${state.records.filter((r) => r.ledgerId === l.id).length} 笔账单</div>
            </div>
            <span style="font-size:12px;font-weight:800;color:${l.id === state.activeLedgerId ? 'var(--mint-deep)' : 'var(--text-muted)'}">
              ${l.id === state.activeLedgerId ? '当前使用 ✓' : '切换'}
            </span>
          </button>
        `).join('')}
      </div>
      <div style="display:flex;gap:8px;">
        <input type="text" class="search-input" id="new-ledger-name" maxlength="12" placeholder="新建个人账本（如 装修账本）" />
        <button type="button" class="btn-ink" id="btn-create-ledger" style="flex-shrink:0;">新建</button>
      </div>
    `;
    openOverlay('modal');
    document.getElementById('btn-modal-new-shared').addEventListener('click', openCreateOrJoinSharedModal);
    modal.querySelectorAll('[data-open-shared-from-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeSharedLedgerId = btn.dataset.openSharedFromModal;
        ui.tab = 'bills';
        ui.billsMode = 'shared';
        ui.sharedMemberFilter = 'all';
        saveState();
        closeOverlays();
        renderAll();
      });
    });
    modal.querySelectorAll('[data-switch-ledger]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeLedgerId = btn.dataset.switchLedger;
        saveState();
        closeOverlays();
        renderAll();
      });
    });
    document.getElementById('btn-create-ledger').addEventListener('click', () => {
      const name = document.getElementById('new-ledger-name').value.trim();
      if (!name) return;
      const id = `ledger_${Date.now()}`;
      state.ledgers.push({ id, name, budgetCents: 0 });
      state.activeLedgerId = id;
      saveState();
      closeOverlays();
      renderAll();
    });
  }

  function openAboutModal() {
    const modal = document.getElementById('app-modal');
    modal.innerHTML = `
      <div class="sheet-top">
        <strong style="font-size:15px;">关于日常账本（轻记）</strong>
        <button type="button" class="link-btn" data-close-overlay="1">关闭</button>
      </div>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
        <div style="width:48px;height:48px;flex-shrink:0;">${mascotSvg('mint')}</div>
        <div>
          <div style="font-size:14.5px;font-weight:900;">日常账本 v1.4.0</div>
          <div style="font-size:11.5px;color:var(--text-secondary);">薄荷青雾轻盈自动记账 · 情侣/寝室多人共享</div>
        </div>
      </div>
      <p style="font-size:12px;color:var(--text-secondary);margin:0 0 12px;line-height:1.6;">
        支持微信/支付宝付款页免截图识别、截屏单图多笔与多图合并离线 OCR、轻记悬浮入账弹窗（一键撤销）、情侣/寝室多人共享账本与一键 AA 算账，以及苹果/电脑网页版（share.xptally.dpdns.org）实时互通。
      </p>
      <div class="auto-green-box" style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <div><strong>QQ 群：</strong>1090290768 · <strong>微信：</strong>XPv9010</div>
        <button type="button" class="date-capsule-btn" id="copy-wechat-btn" style="background:var(--ink);color:#fff;">复制微信号</button>
      </div>
    `;
    openOverlay('modal');
    document.getElementById('copy-wechat-btn').addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('XPv9010').catch(() => {});
      }
      document.getElementById('copy-wechat-btn').textContent = '已复制 ✓';
    });
  }

  function openOverlay(kind) {
    const sheetEl = document.getElementById('app-sheet');
    const modalEl = document.getElementById('app-modal');
    document.getElementById('sheet-backdrop').classList.add('open');
    const isSheet = kind === 'sheet';
    sheetEl.classList.toggle('open', isSheet);
    sheetEl.setAttribute('aria-hidden', String(!isSheet));
    modalEl.classList.toggle('open', !isSheet);
    modalEl.setAttribute('aria-hidden', String(isSheet));
  }

  function closeOverlays() {
    closeSubModal();
    document.getElementById('sheet-backdrop').classList.remove('open');
    const sheetEl = document.getElementById('app-sheet');
    const modalEl = document.getElementById('app-modal');
    sheetEl.classList.remove('open');
    sheetEl.setAttribute('aria-hidden', 'true');
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    ui.editor = null;
    ui.batchModal = null;
  }

  function openSubModal() {
    document.getElementById('submodal-backdrop').classList.add('open');
    const sub = document.getElementById('app-submodal');
    sub.classList.add('open');
    sub.setAttribute('aria-hidden', 'false');
  }

  function closeSubModal() {
    document.getElementById('submodal-backdrop').classList.remove('open');
    const sub = document.getElementById('app-submodal');
    sub.classList.remove('open');
    sub.setAttribute('aria-hidden', 'true');
    ui.datePicker = null;
  }

  function simulateAutoRecord() {
    const sc = AUTO_SIM_SCENARIOS[state.simIndex % AUTO_SIM_SCENARIOS.length];
    state.simIndex += 1;

    const newRec = {
      id: Date.now(),
      ledgerId: state.activeLedgerId,
      type: sc.record.type,
      category: sc.record.category,
      note: sc.record.note,
      amountCents: sc.record.amountCents,
      recordedAt: Date.now(),
      auto: true,
      source: sc.source,
    };
    state.records.unshift(newRec);
    const cat = CATEGORIES[newRec.category];
    const sign = newRec.type === 'income' ? '+' : '-';
    state.diagnostics.unshift(`${formatTime(Date.now())} · ${sc.sourceLabel} · 已入账 ${sign}¥${formatMoney(newRec.amountCents)}（${sc.channel}）`);
    state.diagnostics = state.diagnostics.slice(0, 6);
    saveState();

    ui.tab = 'home';
    ui.selectedWeekIdx = 6;
    renderAll();

    showTallyPopup({
      brandText: `轻记已自动入账 · ${sc.channel}`,
      title: `${cat.label} · ${cleanDisplayNote(newRec)}`,
      subtitle: `来源：${sc.sourceLabel} · 45秒跨渠道自动去重`,
      amountText: `${sign}¥${formatMoney(newRec.amountCents)}`,
      amountType: newRec.type,
      hint: '点「撤销」可立即回退',
      undoIds: [newRec.id],
      undoLabel: '撤销',
      showView: true,
      iconHtml: catIconBox(cat, 34),
    });

    if (window.innerWidth <= 960) {
      document.getElementById('preview-stage').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function exportDemoJson() {
    const blob = new Blob([JSON.stringify({ app: '日常账本', version: 'v1.4.0', exportedAt: new Date().toISOString(), ledgers: state.ledgers, records: state.records }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `daily-tally-demo-${dateKey(Date.now())}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showTallyPopup({
      brandText: '本地备份已导出',
      title: '已导出标准 JSON 账本备份',
      subtitle: `共 ${state.records.length} 笔账单，安卓端支持一键合并恢复`,
      showView: false,
      iconHtml: appIconBox('backup', 34),
    });
  }

  // ===== 全局事件绑定 =====
  function bindEvents() {
    document.querySelectorAll('.dock-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.tab = btn.dataset.tab;
        renderAll();
      });
    });

    document.getElementById('btn-open-add').addEventListener('click', () => openRecordSheet(null));
    document.getElementById('sheet-backdrop').addEventListener('click', closeOverlays);
    document.getElementById('submodal-backdrop').addEventListener('click', closeSubModal);
    const sharedTopBtn = document.getElementById('btn-shared-top');
    if (sharedTopBtn) {
      sharedTopBtn.addEventListener('click', () => {
        closeOverlays();
        ui.tab = 'bills';
        ui.billsMode = 'shared';
        ui.sharedMemberFilter = 'all';
        renderAll();
        if (window.innerWidth <= 960) {
          document.getElementById('preview-stage').scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    }
    document.getElementById('btn-sim-top').addEventListener('click', simulateAutoRecord);
    document.getElementById('btn-sim-hero').addEventListener('click', simulateAutoRecord);
    document.getElementById('btn-batch-top').addEventListener('click', () => openBatchScanModal('list'));
    document.getElementById('btn-batch-hero').addEventListener('click', () => openBatchScanModal('list'));
    document.getElementById('btn-reset-demo').addEventListener('click', () => {
      state = buildSeedState();
      saveState();
      ui.billsMonth = null;
      ui.billsMode = 'personal';
      ui.sharedMemberFilter = 'all';
      ui.homePeriod = 'month';
      ui.selectedWeekIdx = 6;
      closeOverlays();
      renderAll();
      showTallyPopup({
        brandText: '日常账本 · 演示已重置',
        title: '已恢复 v1.4.0 个人与情侣/寝室共享演示数据',
        subtitle: '可重新体验自动入账、共享 AA 与小蛋公告飞行动画',
        showView: false,
      });
    });

    const popupEl = document.getElementById('tally-popup');
    popupEl.addEventListener('mouseenter', () => clearTimeout(ui.popupTimer));
    popupEl.addEventListener('mouseleave', () => {
      if (popupEl.classList.contains('show')) schedulePopupAutoHide(2600);
    });
    popupEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-popup-action]');
      if (!btn) return;
      const action = btn.dataset.popupAction;
      if (action === 'close') {
        hideTallyPopup();
      } else if (action === 'view') {
        hideTallyPopup();
        closeOverlays();
        ui.tab = 'bills';
        renderAll();
      } else if (action === 'undo') {
        const ids = ui.popupContext?.undoIds || [];
        if (ids.length) {
          const idSet = new Set(ids);
          state.records = state.records.filter((r) => !idSet.has(r.id));
          state.diagnostics.unshift(`${formatTime(Date.now())} · 悬浮弹窗 · 已一键撤销 ${ids.length} 笔入账`);
          state.diagnostics = state.diagnostics.slice(0, 6);
          saveState();
          renderAll();
          showTallyPopup({
            brandText: '轻记已撤销',
            title: ids.length > 1 ? `已全部撤销刚才的 ${ids.length} 笔账单` : '已撤销刚才的自动入账',
            subtitle: '账本总额与统计曲线已即时回退',
            showView: false,
          });
        } else {
          hideTallyPopup();
        }
      }
    });

    document.getElementById('app-shell').addEventListener('click', (e) => {
      const target = e.target.closest('[data-action],[data-period],[data-week-idx],[data-edit-id],[data-edit-shared-id],[data-bill-month],[data-bills-mode],[data-shared-ledger],[data-shared-member],[data-stats-type],[data-stats-scope],[data-wave-idx],[data-ed-type],[data-ed-cat],[data-ed-delete],[data-cycle-target-ledger],[data-dorm-quick],[data-poke-egg],[data-key],[data-close-overlay]');
      if (!target) return;

      if (target.dataset.closeOverlay) return closeOverlays();
      if (target.dataset.billsMode) {
        ui.billsMode = target.dataset.billsMode;
        ui.sharedMemberFilter = 'all';
        return renderBills();
      }
      if (target.dataset.sharedLedger) {
        state.activeSharedLedgerId = target.dataset.sharedLedger;
        ui.sharedMemberFilter = 'all';
        saveState();
        return renderBills();
      }
      if (target.dataset.sharedMember) {
        ui.sharedMemberFilter = target.dataset.sharedMember;
        return renderBills();
      }
      if (target.dataset.cycleTargetLedger && ui.editor) {
        const list = getAllTargetLedgers();
        const curIdx = list.findIndex((t) => t.kind === ui.editor.targetKind && t.id === ui.editor.targetLedgerId);
        const next = list[(curIdx + 1) % list.length];
        ui.editor.targetKind = next.kind;
        ui.editor.targetLedgerId = next.id;
        return renderRecordSheet();
      }
      if (target.dataset.dormQuick !== undefined && ui.editor) {
        const tag = DORM_QUICK_TAGS[Number(target.dataset.dormQuick)];
        if (tag) {
          ui.editor.note = tag.note;
          ui.editor.category = tag.category;
          return renderRecordSheet();
        }
      }
      if (target.dataset.pokeEgg && ui.editor) {
        ui.eggBubble = EGG_QUIPS[Math.floor(Math.random() * EGG_QUIPS.length)];
        clearTimeout(ui.eggBubbleTimer);
        renderRecordSheet();
        const eggEl = document.getElementById('editor-egg');
        if (eggEl) {
          eggEl.classList.remove('squish');
          void eggEl.offsetWidth;
          eggEl.classList.add('squish');
        }
        ui.eggBubbleTimer = setTimeout(() => {
          ui.eggBubble = '';
          if (ui.editor) renderRecordSheet();
        }, 1800);
        return;
      }
      if (target.dataset.period) {
        ui.homePeriod = target.dataset.period;
        return renderHome();
      }
      if (target.dataset.weekIdx !== undefined) {
        ui.selectedWeekIdx = Number(target.dataset.weekIdx);
        ui.homePeriod = 'day';
        return renderHome();
      }
      if (target.dataset.billMonth !== undefined) {
        ui.billsMonth = target.dataset.billMonth === 'all' ? null : Number(target.dataset.billMonth);
        return renderBills();
      }
      if (target.dataset.statsType) {
        ui.statsType = target.dataset.statsType;
        ui.selectedWaveIdx = null;
        return renderStats();
      }
      if (target.dataset.statsScope) {
        ui.statsScope = target.dataset.statsScope;
        return renderStats();
      }
      if (target.dataset.waveIdx !== undefined) {
        ui.selectedWaveIdx = Number(target.dataset.waveIdx);
        return renderStats();
      }
      if (target.dataset.editId) {
        const rec = state.records.find((r) => r.id === Number(target.dataset.editId));
        if (rec) openRecordSheet(rec, false);
        return;
      }
      if (target.dataset.editSharedId) {
        const rec = (state.sharedRecords || []).find((r) => r.id === Number(target.dataset.editSharedId));
        if (rec) openRecordSheet(rec, true);
        return;
      }
      if (target.dataset.edType && ui.editor) {
        ui.editor.type = target.dataset.edType;
        return renderRecordSheet();
      }
      if (target.dataset.edCat && ui.editor) {
        ui.editor.category = target.dataset.edCat;
        return renderRecordSheet();
      }
      if (target.dataset.edDelete && ui.editor && ui.editor.id) {
        if (ui.editor.targetKind === 'shared') {
          state.sharedRecords = (state.sharedRecords || []).filter((r) => r.id !== ui.editor.id);
        } else {
          state.records = state.records.filter((r) => r.id !== ui.editor.id);
        }
        saveState();
        closeOverlays();
        return renderAll();
      }
      if (target.dataset.key) return handleKeypad(target.dataset.key);

      switch (target.dataset.action) {
        case 'open-announcement': openAnnouncementOverlay(); break;
        case 'open-shared-invite': openSharedInviteModal(); break;
        case 'open-shared-aa': openSharedAaModal(); break;
        case 'open-shared-manage': openSharedManageModal(); break;
        case 'open-create-shared': openCreateOrJoinSharedModal(); break;
        case 'goto-shared-bills':
          ui.tab = 'bills';
          ui.billsMode = 'shared';
          ui.sharedMemberFilter = 'all';
          renderAll();
          break;
        case 'open-ledgers': openLedgersModal(); break;
        case 'open-calendar': openCalendarModal(); break;
        case 'open-search': openSearchModal(); break;
        case 'open-budget': openBudgetModal(); break;
        case 'open-autorecord': openAutoRecordModal(); break;
        case 'open-batch-scan': openBatchScanModal('list'); break;
        case 'open-date-picker': openDatePickerSubModal(); break;
        case 'open-about': openAboutModal(); break;
        case 'goto-bills': ui.tab = 'bills'; renderAll(); break;
        case 'goto-stats': ui.tab = 'stats'; renderAll(); break;
        case 'simulate-auto': simulateAutoRecord(); break;
        case 'export-json': exportDemoJson(); break;
        case 'cycle-mascot': {
          const order = ['mint', 'mango', 'lavender', 'coral'];
          const idx = order.indexOf(state.mascotOverride || 'mint');
          state.mascotOverride = order[(idx + 1) % order.length];
          saveState();
          renderHome();
          break;
        }
        case 'edit-nickname': {
          const next = window.prompt('修改展示昵称：', state.nickname);
          if (next && next.trim()) {
            state.nickname = next.trim().slice(0, 12);
            saveState();
            renderMine();
          }
          break;
        }
      }
    });
  }

  function hydrateStaticIcons() {
    document.querySelectorAll('[data-vector]').forEach((el) => {
      el.innerHTML = vectorSvg(el.dataset.vector, 'currentColor');
    });
    document.querySelectorAll('[data-app-icon]').forEach((el) => {
      const cfg = APP_ICONS[el.dataset.appIcon];
      if (!cfg) return;
      el.style.background = cfg.bg;
      el.style.color = cfg.color;
      el.innerHTML = vectorSvg(cfg.vector, 'currentColor');
    });
  }

  function compareSemver(a, b) {
    const pa = String(a || '').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
    const pb = String(b || '').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
    const len = Math.max(pa.length, pb.length, 3);
    for (let i = 0; i < len; i += 1) {
      const diff = (pa[i] || 0) - (pb[i] || 0);
      if (diff !== 0) return diff;
    }
    return 0;
  }

  async function syncLatestReleaseFromSupabase() {
    try {
      const resp = await fetch(
        'https://mhwedkyksbdryvljljoc.supabase.co/rest/v1/app_releases?select=version_name,download_url,backup_url&active=eq.true&order=version_code.desc&limit=1',
        {
          headers: { apikey: 'sb_publishable_9unlwIjRpeahxEP7VaqpmQ_pc10ETRc' },
          cache: 'no-store',
        },
      );
      if (!resp.ok) return;
      const rows = await resp.json();
      const latest = Array.isArray(rows) ? rows[0] : null;
      if (!latest || !latest.version_name || !/^https:\/\//i.test(latest.download_url || '')) return;
      const ver = String(latest.version_name).trim();
      const staticVerEl = document.querySelector('[data-release-version]');
      const staticVer = staticVerEl ? staticVerEl.textContent.trim() : '';
      // 仅当远端版本不低于静态页面版本时热更新，避免预发布期旧版覆盖新版官网页面
      if (staticVer && compareSemver(ver, staticVer) < 0) return;
      const dlUrl = String(latest.download_url).trim();
      const backupUrl = typeof latest.backup_url === 'string' && /^https:\/\//i.test(latest.backup_url)
        ? latest.backup_url.trim()
        : '';

      document.title = `日常账本 ${ver} — 顺手、无广告的安卓记账软件`;
      document.querySelectorAll('[data-release-version]').forEach((el) => {
        el.textContent = ver;
      });
      const mainBtn = document.getElementById('btn-apk-download');
      if (mainBtn) {
        mainBtn.href = dlUrl;
        mainBtn.setAttribute('download', `daily-tally-${ver}.apk`);
      }
      const backupBtn = document.getElementById('btn-apk-backup');
      if (backupBtn) {
        if (backupUrl) {
          backupBtn.href = backupUrl;
          backupBtn.setAttribute('download', `daily-tally-${ver}.apk`);
          backupBtn.style.display = '';
        } else {
          backupBtn.style.display = 'none';
        }
      }
    } catch (_) {
      // 网络波动时保留页面静态版本与直链
    }
  }

  function init() {
    document.getElementById('brand-mascot').innerHTML = mascotSvg('mint');
    hydrateStaticIcons();
    const updateClock = () => {
      document.getElementById('status-time').textContent = formatTime(Date.now());
    };
    updateClock();
    setInterval(updateClock, 30000);

    if (/MicroMessenger|QQ\//i.test(navigator.userAgent)) {
      const tip = document.getElementById('wechat-tip');
      if (tip) {
        tip.style.borderColor = '#E05D44';
        tip.style.background = '#FFF5EE';
      }
    }

    bindEvents();
    renderAll();
    syncLatestReleaseFromSupabase();
  }

  init();
})();

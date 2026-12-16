(() => {
  'use strict';

  // 仅包含公开项目 URL 与 Publishable Key，所有数据隔离由 Supabase PostgreSQL RLS 强制守护
  const SUPABASE_URL = 'https://mhwedkyksbdryvljljoc.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_9unlwIjRpeahxEP7VaqpmQ_pc10ETRc';
  const H5_VERSION = 'h5-1.0.0';
  const SESSION_STORAGE_KEY = 'tally_h5_session_v1';
  const DEVICE_ID_KEY = 'tally_h5_device_id_v1';
  const HEARTBEAT_DAY_KEY = 'tally_h5_hb_day_v1';
  const IOS_TIP_DISMISSED_KEY = 'tally_h5_ios_tip_off_v1';
  const ALLOWED_CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

  const EXPENSE_CATS = [
    { key: 'daily', name: '日用', emoji: '🧴', bg: '#FFF5DD' },
    { key: 'dining', name: '餐饮', emoji: '🍜', bg: '#FFE8EA' },
    { key: 'shopping', name: '购物', emoji: '🛍️', bg: '#EFEAFE' },
    { key: 'communication', name: '水电网', emoji: '⚡', bg: '#FFEFE5' },
    { key: 'transport', name: '交通', emoji: '🚌', bg: '#E5F3FF' },
    { key: 'entertainment', name: '娱乐', emoji: '🎮', bg: '#E2F8F1' },
    { key: 'travel', name: '旅行', emoji: '✈️', bg: '#E3F6FC' },
    { key: 'clothing', name: '服饰', emoji: '👕', bg: '#E5F3FF' },
    { key: 'medical', name: '医疗', emoji: '💊', bg: '#E2F8F1' },
    { key: 'education', name: '学习', emoji: '🎓', bg: '#EFEAFE' },
    { key: 'other', name: '其他', emoji: '📦', bg: '#F2F4F3' },
  ];

  const INCOME_CATS = [
    { key: 'other_income', name: '公费收款', emoji: '💰', bg: '#E2F8F1' },
    { key: 'red_packet', name: '红包', emoji: '🧧', bg: '#FFE8EA' },
    { key: 'salary', name: '进账', emoji: '💵', bg: '#FFF5DD' },
  ];

  // 寝室 / 合租高频快捷备注，一点即填备注与对应分类
  const DORM_QUICK_TAGS = [
    { label: '⚡ 寝室电费', note: '寝室电费充值', category: 'communication' },
    { label: '💧 桶装水/水费', note: '寝室桶装水/水费', category: 'daily' },
    { label: '🧻 抽纸/日用品', note: '寝室抽纸/日用品', category: 'daily' },
    { label: '🌐 寝室网费', note: '寝室宽带网费', category: 'communication' },
    { label: '🍲 寝室聚餐', note: '寝室AA聚餐', category: 'dining' },
    { label: '🧹 清洁/垃圾袋', note: '垃圾袋/洗衣液等公用品', category: 'daily' },
  ];

  const MOOD_LIST = [
    { key: 'MINT_HAPPY', label: '薄荷蛋', cls: 'mint', color: '#3FC09B', soft: '#E2F8F1' },
    { key: 'CORAL_DIZZY', label: '草莓蛋', cls: 'coral', color: '#F06D7A', soft: '#FFE8EA' },
    { key: 'MANGO_CURIOUS', label: '芒果蛋', cls: 'mango', color: '#E09D24', soft: '#FFF5DD' },
    { key: 'LAVENDER_THINK', label: '芋泥蛋', cls: 'lavender', color: '#7B66E8', soft: '#EFEAFE' },
  ];

  const state = {
    config: {
      h5WebEnabled: true,
      sharedLedgerEnabled: true,
      sharedMaintenanceMsg: '',
      maxSharedLedgersPerUser: 3,
      maxMembersCouple: 2,
      maxMembersGroup: 10,
      syncPollIntervalSeconds: 10,
      sharedBannerNotice: '',
      h5ShareBaseUrl: 'https://share.xptally.dpdns.org/',
    },
    session: loadSession(),
    authTab: 'login',
    authError: '',
    authBusy: false,
    pendingCode: readInitialInviteCode(),
    ledgers: [],
    activeLedgerId: '',
    membersByLedger: {},
    recordsByLedger: {},
    cursorByLedger: {},
    filterMonth: currentYearMonth(), // 'ALL' or 'YYYY-MM'
    filterMemberId: '',
    loading: false,
    syncing: false,
    modal: null, // { type, ... }
    pollTimer: null,
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function moodMeta(key) {
    return MOOD_LIST.find(m => m.key === String(key || '').toUpperCase()) || MOOD_LIST[0];
  }

  function catMeta(typeKey, catKey) {
    const list = typeKey === 'income' ? INCOME_CATS : EXPENSE_CATS;
    return list.find(c => c.key === catKey) || (typeKey === 'income' ? INCOME_CATS[0] : EXPENSE_CATS[EXPENSE_CATS.length - 1]);
  }

  function yuan(cents) {
    const n = Number(cents || 0) / 100;
    return n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function formatSpacedCode(code) {
    return String(code || '').toUpperCase().split('').join(' ');
  }

  function normalizeCode(raw) {
    return String(raw || '').toUpperCase().split('').filter(c => ALLOWED_CODE_CHARS.includes(c)).join('').slice(0, 6);
  }

  function extractCode(raw) {
    if (!raw) return '';
    const labeled = String(raw).match(/(?:邀请码|口令)[：:\s]*([A-Za-z0-9]{6})/);
    if (labeled && normalizeCode(labeled[1]).length === 6) return normalizeCode(labeled[1]);
    const clean = normalizeCode(raw);
    return clean.length === 6 ? clean : '';
  }

  function readInitialInviteCode() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = extractCode(params.get('code') || params.get('invite') || '');
      if (fromUrl) {
        sessionStorage.setItem('tally_h5_pending_code', fromUrl);
        return fromUrl;
      }
      return sessionStorage.getItem('tally_h5_pending_code') || '';
    } catch {
      return '';
    }
  }

  function clearPendingCode() {
    state.pendingCode = '';
    try { sessionStorage.removeItem('tally_h5_pending_code'); } catch {}
    if (window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.delete('code');
      url.searchParams.delete('invite');
      window.history.replaceState({}, '', url.toString());
    }
  }

  function currentYearMonth() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  function todayDateInput() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function uuidV4() {
    if (crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, ch => {
      const r = (Math.random() * 16) | 0;
      const v = ch === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      return obj && obj.accessToken && obj.userId ? obj : null;
    } catch {
      return null;
    }
  }

  function saveSession(s) {
    state.session = s;
    try {
      if (s) localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(s));
      else localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {}
  }

  function detectClientPlatform() {
    const ua = navigator.userAgent || '';
    const isWeChat = /MicroMessenger/i.test(ua);
    const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isAndroid = /Android/i.test(ua);
    if (isIOS) {
      return { brand: 'H5-iOS', model: isWeChat ? 'WeChat-iOS' : 'Safari-iOS' };
    }
    if (isAndroid) {
      return { brand: 'H5-Android', model: isWeChat ? 'WeChat-Android' : 'Browser-Android' };
    }
    return { brand: 'H5-Desktop', model: isWeChat ? 'WeChat-Desktop' : 'Web-Desktop' };
  }

  async function reportH5HeartbeatOnceDaily() {
    try {
      const cnToday = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(new Date());
      if (localStorage.getItem(HEARTBEAT_DAY_KEY) === cnToday) return;
      let deviceId = localStorage.getItem(DEVICE_ID_KEY);
      if (!deviceId || !deviceId.startsWith('h5_')) {
        deviceId = 'h5_' + uuidV4();
        localStorage.setItem(DEVICE_ID_KEY, deviceId);
      }
      const { brand, model } = detectClientPlatform();
      const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/report_device_heartbeat`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          p_device_id: deviceId,
          p_app_version: H5_VERSION,
          p_version_code: 0,
          p_brand: brand,
          p_model: model,
          p_android_sdk: 0,
        }),
      });
      if (res.ok) localStorage.setItem(HEARTBEAT_DAY_KEY, cnToday);
    } catch {
      // 心跳静默失败不影响正常使用
    }
  }

  async function fetchFeatureConfig() {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/app_feature_config?select=config_key,config_value`, {
        headers: { apikey: SUPABASE_KEY },
      });
      if (!res.ok) return;
      const rows = await res.json();
      const map = {};
      for (const r of rows || []) map[r.config_key] = String(r.config_value ?? '');
      state.config = {
        h5WebEnabled: (map.h5_web_enabled || 'true').toLowerCase() !== 'false',
        sharedLedgerEnabled: (map.shared_ledger_enabled || 'true').toLowerCase() !== 'false',
        sharedMaintenanceMsg: (map.shared_maintenance_msg || '').trim(),
        maxSharedLedgersPerUser: parseInt(map.max_shared_ledgers_per_user, 10) || 3,
        maxMembersCouple: parseInt(map.max_members_couple, 10) || 2,
        maxMembersGroup: parseInt(map.max_members_group, 10) || 10,
        syncPollIntervalSeconds: Math.min(180, Math.max(8, parseInt(map.sync_poll_interval_seconds, 10) || 10)),
        sharedBannerNotice: (map.shared_banner_notice || '').trim(),
        h5ShareBaseUrl: (map.h5_share_base_url || 'https://share.xptally.dpdns.org/').trim() || 'https://share.xptally.dpdns.org/',
      };
    } catch {
      // 保留安全默认配置
    }
  }

  function friendlyApiError(status, body) {
    const rawMsg = (body && (body.msg || body.error_description || body.message || body.error)) || '';
    const msg = String(rawMsg).trim();
    if (/[\u4e00-\u9fa5]/.test(msg)) return msg;
    if (status === 401 || /invalid.*credentials/i.test(msg)) return '邮箱或密码不对，请核对后再试。';
    if (/already registered|already exists/i.test(msg)) return '这个邮箱已经注册过啦，请直接切到「登录」进去。';
    if (/password.*6/i.test(msg)) return '密码至少需要 6 位字符。';
    if (/invalid.*email/i.test(msg)) return '请输入正确的邮箱格式（如 xxx@qq.com）。';
    if (/rate limit/i.test(msg)) return '操作太频繁啦，请过 1 分钟再试。';
    if (/row-level security|permission denied/i.test(msg)) return '暂无权限操作该账单（默认只能修改/删除自己记的账）。';
    if (status >= 500) return '云端服务暂时繁忙，请稍后重试。';
    return '请求没成功，请检查网络后再试。';
  }

  async function refreshAccessTokenIfNeeded(force = false) {
    const s = state.session;
    if (!s) return null;
    if (!force && s.expiresAt && s.expiresAt - Date.now() > 120_000) return s;
    if (!s.refreshToken) return s;
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: s.refreshToken }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.access_token) {
      saveSession(null);
      throw new Error('登录状态已过期，请重新登录。');
    }
    const updated = {
      accessToken: data.access_token,
      refreshToken: data.refresh_token || s.refreshToken,
      expiresAt: Date.now() + Number(data.expires_in || 3600) * 1000,
      userId: (data.user && data.user.id) || s.userId,
      email: (data.user && data.user.email) || s.email,
    };
    saveSession(updated);
    return updated;
  }

  async function authedFetch(path, options = {}) {
    let session = await refreshAccessTokenIfNeeded(false);
    if (!session) throw new Error('请先登录邮箱账号。');
    const doReq = async (token) => {
      const headers = Object.assign(
        { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}` },
        options.headers || {},
      );
      if (options.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';
      const res = await fetch(`${SUPABASE_URL}${path}`, {
        method: options.method || 'GET',
        headers,
        body: options.body ? (typeof options.body === 'string' ? options.body : JSON.stringify(options.body)) : undefined,
      });
      const text = await res.text();
      let json = null;
      try { json = text ? JSON.parse(text) : null; } catch {}
      return { res, json };
    };

    let { res, json } = await doReq(session.accessToken);
    if (res.status === 401) {
      session = await refreshAccessTokenIfNeeded(true);
      ({ res, json } = await doReq(session.accessToken));
    }
    if (!res.ok) {
      throw new Error(friendlyApiError(res.status, json));
    }
    return json;
  }

  async function signInOrSignUp(isSignUp, email, password) {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail.includes('@')) throw new Error('请输入正确的邮箱地址（如 QQ/网易邮箱）。');
    if (password.length < 6) throw new Error('密码至少 6 位，请补全后再试。');

    const endpoint = isSignUp ? '/auth/v1/signup' : '/auth/v1/token?grant_type=password';
    const res = await fetch(`${SUPABASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: cleanEmail, password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(friendlyApiError(res.status, data));
    }
    if (!data.access_token) {
      throw new Error('注册成功！请切到「登录」输入刚才的邮箱和密码进入。');
    }
    saveSession({
      accessToken: data.access_token,
      refreshToken: data.refresh_token || '',
      expiresAt: Date.now() + Number(data.expires_in || 3600) * 1000,
      userId: (data.user && data.user.id) || '',
      email: (data.user && data.user.email) || cleanEmail,
    });
  }

  async function refreshAllLedgers(silent = false) {
    if (!state.session) return;
    if (!silent) { state.syncing = true; render(); }
    try {
      const rows = await authedFetch('/rest/v1/shared_ledgers?select=id,name,mode,owner_id,invite_code,invite_expires_at,budget_cents,allow_member_edit_all,status&status=eq.ACTIVE&order=created_at.asc');
      state.ledgers = Array.isArray(rows) ? rows : [];
      if (state.ledgers.length > 0 && !state.ledgers.some(l => l.id === state.activeLedgerId)) {
        state.activeLedgerId = state.ledgers[0].id;
      }
      if (state.ledgers.length === 0) state.activeLedgerId = '';
      if (state.activeLedgerId) {
        await refreshActiveLedgerData(state.activeLedgerId, false);
      }
    } catch (e) {
      if (!silent) showToast(e.message || '同步失败，请稍后重试');
    } finally {
      state.syncing = false;
      render();
    }
  }

  async function refreshActiveLedgerData(ledgerId, incremental = true) {
    if (!ledgerId || !state.session) return;
    const enc = encodeURIComponent(ledgerId);
    const members = await authedFetch(`/rest/v1/shared_ledger_members?select=ledger_id,user_id,role,display_name,avatar_mood,joined_at&ledger_id=eq.${enc}&order=joined_at.asc`);
    state.membersByLedger[ledgerId] = Array.isArray(members) ? members : [];

    const prevCursor = incremental ? (state.cursorByLedger[ledgerId] || '') : '';
    const cursorQuery = prevCursor ? `&updated_at=gt.${encodeURIComponent(prevCursor)}` : '';
    const rows = await authedFetch(`/rest/v1/shared_records?select=backup_key,ledger_id,creator_user_id,creator_name,type_key,category_key,note,amount_cents,recorded_at,updated_at,deleted_at&ledger_id=eq.${enc}${cursorQuery}&order=updated_at.asc&limit=500`);

    const map = new Map();
    const existing = incremental ? (state.recordsByLedger[ledgerId] || []) : [];
    for (const r of existing) map.set(r.backup_key, r);
    for (const r of rows || []) {
      if (r.deleted_at) map.delete(r.backup_key);
      else map.set(r.backup_key, r);
    }
    const merged = Array.from(map.values()).sort((a, b) => Number(b.recorded_at) - Number(a.recorded_at));
    state.recordsByLedger[ledgerId] = merged;
    if (rows && rows.length > 0) {
      state.cursorByLedger[ledgerId] = rows[rows.length - 1].updated_at;
    }
  }

  function activeLedger() {
    return state.ledgers.find(l => l.id === state.activeLedgerId) || null;
  }

  function activeMembers() {
    return state.membersByLedger[state.activeLedgerId] || [];
  }

  function activeRecords() {
    return state.recordsByLedger[state.activeLedgerId] || [];
  }

  function filteredRecords() {
    const all = activeRecords();
    return all.filter(r => {
      if (state.filterMonth !== 'ALL') {
        const d = new Date(Number(r.recorded_at));
        const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        if (ym !== state.filterMonth) return false;
      }
      if (state.filterMemberId && r.creator_user_id !== state.filterMemberId) return false;
      return true;
    });
  }

  function monthFilteredRecordsForAa() {
    const all = activeRecords();
    if (state.filterMonth === 'ALL') return all;
    return all.filter(r => {
      const d = new Date(Number(r.recorded_at));
      const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      return ym === state.filterMonth;
    });
  }

  // 与安卓 SharedLedgerSettlement.kt 完全一致的纯整型分最少转账 AA 算法
  function calculateAaSettlement(records, members) {
    const memberMap = new Map();
    for (const m of members) {
      memberMap.set(m.user_id, { name: m.display_name || '成员', mood: m.avatar_mood || 'MINT_HAPPY' });
    }
    for (const r of records) {
      const uid = r.creator_user_id || 'local';
      if (!memberMap.has(uid)) {
        memberMap.set(uid, { name: r.creator_name || '成员', mood: 'MINT_HAPPY' });
      }
    }
    const ids = Array.from(memberMap.keys());
    if (ids.length === 0) return { totalExpense: 0, perShare: 0, summaries: [], transfers: [] };

    const expenseBy = {};
    const countBy = {};
    let totalExpense = 0;
    for (const r of records) {
      const uid = r.creator_user_id || 'local';
      countBy[uid] = (countBy[uid] || 0) + 1;
      if (r.type_key === 'expense') {
        const amt = Number(r.amount_cents || 0);
        expenseBy[uid] = (expenseBy[uid] || 0) + amt;
        totalExpense += amt;
      }
    }

    const baseShare = Math.floor(totalExpense / ids.length);
    const rem = totalExpense % ids.length;
    const balances = {};
    ids.forEach((uid, idx) => {
      const quota = baseShare + (idx < rem ? 1 : 0);
      balances[uid] = (expenseBy[uid] || 0) - quota;
    });

    const summaries = ids.map(uid => {
      const info = memberMap.get(uid);
      const exp = expenseBy[uid] || 0;
      return {
        userId: uid,
        name: info.name,
        mood: info.mood,
        expense: exp,
        count: countBy[uid] || 0,
        ratio: totalExpense > 0 ? exp / totalExpense : 0,
        balance: balances[uid] || 0,
      };
    }).sort((a, b) => b.expense - a.expense);

    const creditors = ids.filter(u => balances[u] > 0).map(u => ({ u, amt: balances[u] })).sort((a, b) => b.amt - a.amt);
    const debtors = ids.filter(u => balances[u] < 0).map(u => ({ u, amt: -balances[u] })).sort((a, b) => b.amt - a.amt);
    const transfers = [];
    let ci = 0;
    let di = 0;
    while (ci < creditors.length && di < debtors.length) {
      const pay = Math.min(creditors[ci].amt, debtors[di].amt);
      if (pay >= 1) {
        transfers.push({
          fromName: memberMap.get(debtors[di].u).name,
          toName: memberMap.get(creditors[ci].u).name,
          amountCents: pay,
        });
      }
      creditors[ci].amt -= pay;
      debtors[di].amt -= pay;
      if (creditors[ci].amt === 0) ci++;
      if (debtors[di].amt === 0) di++;
    }
    return { totalExpense, perShare: baseShare, summaries, transfers };
  }

  function buildInviteShareText(ledger) {
    const modeLabel = ledger.mode === 'COUPLE' ? '情侣双人' : '多人共享';
    const base = state.config.h5ShareBaseUrl.endsWith('/') ? state.config.h5ShareBaseUrl : `${state.config.h5ShareBaseUrl}/`;
    const link = `${base}?code=${encodeURIComponent(ledger.invite_code)}`;
    return `【日常账本共享口令】我建好了「${ledger.name}」（${modeLabel}），邀请码：${ledger.invite_code}\n📱 安卓：复制这条消息打开【日常账本】App 自动弹窗一键加入\n🍎 苹果/电脑：直接点链接查看和记账 👉 ${link}`;
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(successMsg);
    } catch {
      showToast('复制失败，请手动长按复制');
    }
  }

  function startPolling() {
    clearInterval(state.pollTimer);
    const ms = (state.config.syncPollIntervalSeconds || 10) * 1000;
    state.pollTimer = setInterval(() => {
      if (document.hidden || !state.session || !state.activeLedgerId || state.modal) return;
      refreshActiveLedgerData(state.activeLedgerId, true).then(() => render()).catch(() => {});
    }, ms);
  }

  let lastFocusRefreshMs = 0;
  function bindResumeRefresh() {
    const trigger = () => {
      if (document.hidden || !state.session || state.modal) return;
      const now = Date.now();
      if (now - lastFocusRefreshMs < 3000) return;
      lastFocusRefreshMs = now;
      refreshAllLedgers(true).catch(() => {});
    };
    document.addEventListener('visibilitychange', trigger);
    window.addEventListener('focus', trigger);
  }

  function shouldShowIosInstallTip() {
    const ua = navigator.userAgent || '';
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    const standalone = window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
    const dismissed = localStorage.getItem(IOS_TIP_DISMISSED_KEY) === '1';
    return isIOS && !standalone && !dismissed;
  }

  function availableMonths() {
    const set = new Set([currentYearMonth()]);
    for (const r of activeRecords()) {
      const d = new Date(Number(r.recorded_at));
      set.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
    }
    return Array.from(set).sort().reverse();
  }

  function render() {
    const app = document.getElementById('app');
    if (!app) return;

    if (!state.config.h5WebEnabled || !state.config.sharedLedgerEnabled) {
      app.innerHTML = `
        <div class="boot-card">
          <div class="bean-avatar mango large"></div>
          <div class="boot-title">共享记账网页版维护中</div>
          <div class="boot-sub">${escapeHtml(state.config.sharedMaintenanceMsg || '系统正在升级维护，请稍后再回来查看，你的账单安全保存在云端。')}</div>
        </div>
      `;
      renderModal();
      return;
    }

    if (!state.session) {
      app.innerHTML = renderAuthView();
      bindAuthEvents();
      renderModal();
      return;
    }

    const ledger = activeLedger();
    const members = activeMembers();
    const me = members.find(m => m.user_id === state.session.userId);
    const bannerHtml = state.config.sharedBannerNotice
      ? `<div class="banner-notice">📢 ${escapeHtml(state.config.sharedBannerNotice)}</div>`
      : '';

    const topBarHtml = `
      <div class="top-bar">
        <div class="brand-left">
          <h1>共享账本</h1>
          <div class="brand-sub">${escapeHtml(state.session.email)} · 苹果/网页同步版</div>
        </div>
        <button class="icon-btn" id="btn-logout">退出账号</button>
      </div>
      ${bannerHtml}
    `;

    if (!ledger) {
      app.innerHTML = `
        ${topBarHtml}
        <div class="card empty-box">
          <div style="display:flex;justify-content:center;gap:12px;">
            <div class="bean-avatar mint"></div>
            <div class="bean-avatar coral"></div>
          </div>
          <h3>和寝室室友或对象一起记账</h3>
          <p>电费、桶装水、抽纸、AA 聚餐每一笔都清清楚楚，谁垫付的一目了然，月底一键算出谁转给谁。</p>
          <div class="btn-row">
            <button class="btn btn-primary" id="btn-open-create">新建共享本</button>
            <button class="btn btn-outline" id="btn-open-join">输入邀请码加入</button>
          </div>
        </div>
        <div class="card section-gap">
          <div style="font-size:13.5px;font-weight:800;margin-bottom:6px;">💡 3 步傻瓜上手</div>
          <div style="font-size:12.5px;color:var(--text-2);line-height:1.7;">
            1. 寝室一人建好「寝室公费账本」，复制邀请链接发到寝室群<br/>
            2. 苹果/电脑室友直接点链接 3 秒登录加入；安卓室友复制口令打开 App 自动加入<br/>
            3. 大家随时记电费、水费、日用品，点「AA 算账」直接出结账清单
          </div>
        </div>
        ${renderIosTipHtml()}
      `;
      bindMainEvents();
      renderModal();
      return;
    }

    const records = filteredRecords();
    const totalExp = records.filter(r => r.type_key === 'expense').reduce((s, r) => s + Number(r.amount_cents || 0), 0);
    const totalInc = records.filter(r => r.type_key === 'income').reduce((s, r) => s + Number(r.amount_cents || 0), 0);
    const budgetCents = Number(ledger.budget_cents || 0);
    const budgetHint = budgetCents > 0
      ? `共同预算 ¥${yuan(budgetCents)} · 剩 ${Math.max(0, Math.round(((budgetCents - totalExp) / budgetCents) * 100))}%`
      : `共 ${records.length} 笔共同账单`;

    const months = availableMonths();
    const monthLabel = state.filterMonth === 'ALL' ? '累计' : `${parseInt(state.filterMonth.split('-')[1], 10)}月`;

    const memberById = Object.fromEntries(members.map(m => [m.user_id, m]));
    const groups = groupByDay(records);

    app.innerHTML = `
      ${topBarHtml}

      <div class="ledger-strip">
        ${state.ledgers.map(l => {
          const isCur = l.id === ledger.id;
          const isCouple = l.mode === 'COUPLE';
          return `
            <button class="ledger-chip ${isCur ? 'active' : ''}" data-select-ledger="${escapeHtml(l.id)}">
              <div class="ledger-chip-top">
                <span class="mode-pill ${isCouple ? 'couple' : 'group'}">${isCouple ? '情侣' : '多人'}</span>
                ${isCur ? `<span class="ledger-chip-count">${members.length || 1}人</span>` : ''}
              </div>
              <div class="ledger-chip-name">${escapeHtml(l.name)}</div>
            </button>
          `;
        }).join('')}
        <button class="ledger-chip add-chip" id="btn-add-or-join">
          <div style="font-size:18px;line-height:1;">＋</div>
          <div style="margin-top:3px;">新建 / 加入</div>
        </button>
      </div>

      <div class="quick-actions">
        <button class="qa-btn mint" id="btn-invite">邀请室友 / TA</button>
        <button class="qa-btn mango" id="btn-aa">AA 算账</button>
        <button class="qa-btn lavender" id="btn-manage">管理账本</button>
      </div>

      <div class="filter-row">
        <button class="pill ${state.filterMonth === 'ALL' ? 'active' : ''}" data-month="ALL">全部时间</button>
        ${months.map(m => {
          const [yy, mm] = m.split('-');
          return `<button class="pill ${state.filterMonth === m ? 'active' : ''}" data-month="${m}">${yy}年${parseInt(mm, 10)}月</button>`;
        }).join('')}
      </div>

      ${members.length > 1 ? `
        <div class="filter-row">
          <button class="pill ${!state.filterMemberId ? 'active' : ''}" data-member="">全部成员 (${members.length})</button>
          ${members.map(m => `
            <button class="pill ${state.filterMemberId === m.user_id ? 'active' : ''}" data-member="${escapeHtml(m.user_id)}">
              ${escapeHtml(m.display_name || '成员')}
            </button>
          `).join('')}
        </div>
      ` : ''}

      <div class="summary-grid">
        <div class="summary-box">
          <div class="summary-label"><span class="dot coral"></span>${monthLabel}共同支出</div>
          <div class="summary-val">¥ ${yuan(totalExp)}</div>
          <div class="budget-sub">${escapeHtml(budgetHint)}</div>
        </div>
        <div class="summary-box">
          <div class="summary-label"><span class="dot mint"></span>${monthLabel}公费/收入</div>
          <div class="summary-val income">¥ ${yuan(totalInc)}</div>
          <div class="budget-sub">我的称呼：${escapeHtml((me && me.display_name) || '成员')}</div>
        </div>
      </div>

      ${groups.length === 0 ? `
        <div class="card empty-box section-gap">
          <div class="bean-avatar mango"></div>
          <h3>「${escapeHtml(ledger.name)}」这里还没有账单</h3>
          <p>点右下角 <b>＋</b> 记一笔电费、桶装水或聚餐，全员手机秒同步！</p>
        </div>
      ` : groups.map(g => `
        <div class="day-group">
          <div class="day-header">
            <span>${escapeHtml(g.title)}</span>
            <span>${escapeHtml(g.netText)}</span>
          </div>
          <div class="day-items">
            ${g.items.map(r => {
              const cat = catMeta(r.type_key, r.category_key);
              const creator = memberById[r.creator_user_id];
              const creatorName = (creator && creator.display_name) || r.creator_name || '成员';
              const mood = moodMeta(creator && creator.avatar_mood);
              const isInc = r.type_key === 'income';
              const timeStr = formatTime(r.recorded_at);
              return `
                <div class="bill-row" data-edit-key="${escapeHtml(r.backup_key)}">
                  <div class="cat-icon" style="background:${cat.bg}">${cat.emoji}</div>
                  <div class="bill-mid">
                    <div class="bill-top">
                      <span class="bill-cat">${escapeHtml(cat.name)}</span>
                      <span class="creator-tag" style="background:${mood.soft};color:${mood.color}">${escapeHtml(creatorName)}</span>
                    </div>
                    <div class="bill-note">${escapeHtml(r.note || cat.name)}</div>
                  </div>
                  <div class="bill-right">
                    <div class="bill-amount ${isInc ? 'income' : ''}">${isInc ? '+' : '-'} ¥ ${yuan(r.amount_cents)}</div>
                    <div class="bill-time">${timeStr}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `).join('')}

      ${renderIosTipHtml()}

      <div class="fab-bar">
        <div class="fab-dock">
          <div class="fab-dock-info">当前：${escapeHtml(ledger.name)}</div>
          <button class="fab-sync-btn" id="btn-sync-now">${state.syncing ? '同步中…' : '立即同步'}</button>
        </div>
        <button class="fab-add" id="btn-fab-add" aria-label="记一笔">＋</button>
      </div>
    `;

    bindMainEvents();
    renderModal();
  }

  function renderIosTipHtml() {
    if (!shouldShowIosInstallTip()) return '';
    return `
      <div class="ios-tip">
        <span>🍎 <b>小技巧：</b>点 Safari 底部「分享 → 添加到主屏幕」，就能像原生 App 一样从桌面一键打开！</span>
        <button id="btn-close-ios-tip">知道了</button>
      </div>
    `;
  }

  function renderAuthView() {
    const isReg = state.authTab === 'register';
    return `
      <div class="card auth-card">
        <div class="auth-head">
          <div style="display:flex;justify-content:center;gap:10px;">
            <div class="bean-avatar mint"></div>
            <div class="bean-avatar coral"></div>
          </div>
          <h2>日常账本 · 共享记账</h2>
          <p>苹果 / 电脑网页版 · 与安卓 App 实时互通<br/>寝室公费、情侣记账、AA 算账一目了然</p>
        </div>

        ${state.pendingCode ? `
          <div class="invite-hint-box">💌 收到共享账本邀请码：<b>${formatSpacedCode(state.pendingCode)}</b><br/>3 秒登录后自动加入！</div>
        ` : ''}

        <div class="seg-switch">
          <button class="seg-btn ${!isReg ? 'active' : ''}" data-auth-tab="login">邮箱登录</button>
          <button class="seg-btn ${isReg ? 'active' : ''}" data-auth-tab="register">3 秒注册</button>
        </div>

        ${state.authError ? `<div class="error-box">${escapeHtml(state.authError)}</div>` : ''}

        <form id="auth-form">
          <div class="field">
            <label>邮箱地址（QQ / 163 / 任意邮箱均可）</label>
            <input class="input" type="email" id="auth-email" required placeholder="例如 123456@qq.com" autocomplete="email" />
          </div>
          <div class="field">
            <label>密码（至少 6 位）</label>
            <input class="input" type="password" id="auth-pwd" required minlength="6" placeholder="请输入登录密码" autocomplete="${isReg ? 'new-password' : 'current-password'}" />
          </div>
          <button class="btn btn-primary" type="submit" ${state.authBusy ? 'disabled' : ''}>
            ${state.authBusy ? '正在进入…' : (isReg ? '免验证立即注册并进入' : '立即登录')}
          </button>
        </form>
        <div style="margin-top:12px;font-size:12px;color:var(--muted);text-align:center;">
          登录一次浏览器长期记住 · 个人私密账单互不可见
        </div>
      </div>
      ${renderIosTipHtml()}
    `;
  }

  function groupByDay(records) {
    const map = new Map();
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    for (const r of records) {
      const d = new Date(Number(r.recorded_at));
      const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      if (!map.has(key)) {
        map.set(key, {
          title: `${d.getMonth() + 1}月${d.getDate()}日 ${weekdays[d.getDay()]}`,
          items: [],
          net: 0,
        });
      }
      const g = map.get(key);
      g.items.push(r);
      const amt = Number(r.amount_cents || 0);
      g.net += r.type_key === 'income' ? amt : -amt;
    }
    return Array.from(map.values()).map(g => ({
      ...g,
      netText: g.net > 0 ? `+ ¥${yuan(g.net)}` : g.net < 0 ? `- ¥${yuan(-g.net)}` : '¥0.00',
    }));
  }

  function formatTime(ms) {
    const d = new Date(Number(ms));
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function bindAuthEvents() {
    document.querySelectorAll('[data-auth-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.authTab = btn.getAttribute('data-auth-tab');
        state.authError = '';
        render();
      });
    });
    const form = document.getElementById('auth-form');
    if (form) {
      form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        if (state.authBusy) return;
        const email = document.getElementById('auth-email').value;
        const pwd = document.getElementById('auth-pwd').value;
        state.authBusy = true;
        state.authError = '';
        render();
        try {
          await signInOrSignUp(state.authTab === 'register', email, pwd);
          state.authBusy = false;
          showToast('登录成功！');
          await refreshAllLedgers(true);
          startPolling();
          if (state.pendingCode) {
            openJoinModal(state.pendingCode);
          } else {
            render();
          }
        } catch (err) {
          state.authBusy = false;
          state.authError = err.message || '登录失败，请重试';
          render();
        }
      });
    }
    bindIosTipClose();
  }

  function bindIosTipClose() {
    const btn = document.getElementById('btn-close-ios-tip');
    if (btn) {
      btn.addEventListener('click', () => {
        try { localStorage.setItem(IOS_TIP_DISMISSED_KEY, '1'); } catch {}
        render();
      });
    }
  }

  function bindMainEvents() {
    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        if (!confirm('确认退出当前云账号吗？云端账单不会丢失。')) return;
        clearInterval(state.pollTimer);
        saveSession(null);
        state.ledgers = [];
        state.activeLedgerId = '';
        state.membersByLedger = {};
        state.recordsByLedger = {};
        state.cursorByLedger = {};
        render();
      });
    }

    const openCreate = document.getElementById('btn-open-create');
    if (openCreate) openCreate.addEventListener('click', () => openCreateModal());
    const openJoin = document.getElementById('btn-open-join');
    if (openJoin) openJoin.addEventListener('click', () => openJoinModal(''));

    document.querySelectorAll('[data-select-ledger]').forEach(el => {
      el.addEventListener('click', async () => {
        const id = el.getAttribute('data-select-ledger');
        if (!id || id === state.activeLedgerId) return;
        state.activeLedgerId = id;
        state.filterMemberId = '';
        render();
        try {
          await refreshActiveLedgerData(id, false);
          render();
        } catch (e) {
          showToast(e.message);
        }
      });
    });

    const addOrJoin = document.getElementById('btn-add-or-join');
    if (addOrJoin) addOrJoin.addEventListener('click', () => { state.modal = { type: 'add_or_join' }; renderModal(); });

    const inviteBtn = document.getElementById('btn-invite');
    if (inviteBtn) inviteBtn.addEventListener('click', () => { state.modal = { type: 'invite', ledger: activeLedger() }; renderModal(); });

    const aaBtn = document.getElementById('btn-aa');
    if (aaBtn) aaBtn.addEventListener('click', () => { state.modal = { type: 'aa' }; renderModal(); });

    const manageBtn = document.getElementById('btn-manage');
    if (manageBtn) manageBtn.addEventListener('click', () => { state.modal = { type: 'manage' }; renderModal(); });

    const syncBtn = document.getElementById('btn-sync-now');
    if (syncBtn) syncBtn.addEventListener('click', async () => {
      await refreshAllLedgers(false);
      showToast('已同步最新账单');
    });

    const fabAdd = document.getElementById('btn-fab-add');
    if (fabAdd) fabAdd.addEventListener('click', () => openRecordModal(null));

    document.querySelectorAll('[data-month]').forEach(el => {
      el.addEventListener('click', () => {
        state.filterMonth = el.getAttribute('data-month');
        render();
      });
    });

    document.querySelectorAll('[data-member]').forEach(el => {
      el.addEventListener('click', () => {
        state.filterMemberId = el.getAttribute('data-member') || '';
        render();
      });
    });

    document.querySelectorAll('[data-edit-key]').forEach(el => {
      el.addEventListener('click', () => {
        const key = el.getAttribute('data-edit-key');
        const rec = activeRecords().find(r => r.backup_key === key);
        if (rec) openRecordModal(rec);
      });
    });

    bindIosTipClose();
  }

  function openCreateModal() {
    state.modal = {
      type: 'create',
      scene: 'dorm', // couple | dorm | group
      name: '寝室公费账本',
      nick: (state.session && state.session.email.split('@')[0].slice(0, 10)) || '我',
      mood: 'MINT_HAPPY',
      budget: '',
      busy: false,
      error: '',
    };
    renderModal();
  }

  function openJoinModal(presetCode) {
    state.modal = {
      type: 'join',
      code: normalizeCode(presetCode || state.pendingCode || ''),
      nick: (state.session && state.session.email.split('@')[0].slice(0, 10)) || '室友',
      mood: 'CORAL_DIZZY',
      busy: false,
      error: '',
    };
    renderModal();
  }

  function openRecordModal(existingRecord) {
    const ledger = activeLedger();
    if (!ledger) return;
    const isEdit = Boolean(existingRecord);
    const canEdit = !isEdit ||
      existingRecord.creator_user_id === state.session.userId ||
      ledger.owner_id === state.session.userId ||
      Boolean(ledger.allow_member_edit_all);
    const d = isEdit ? new Date(Number(existingRecord.recorded_at)) : new Date();
    const dateVal = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    state.modal = {
      type: 'record',
      editing: isEdit,
      canEdit,
      backupKey: isEdit ? existingRecord.backup_key : '',
      creatorUserId: isEdit ? existingRecord.creator_user_id : state.session.userId,
      creatorName: isEdit ? existingRecord.creator_name : '',
      typeKey: isEdit ? existingRecord.type_key : 'expense',
      categoryKey: isEdit ? existingRecord.category_key : 'daily',
      amount: isEdit ? (Number(existingRecord.amount_cents) / 100).toFixed(2).replace(/\.00$/, '') : '',
      note: isEdit ? (existingRecord.note || '') : '',
      dateStr: dateVal,
      originalRecordedAt: isEdit ? Number(existingRecord.recorded_at) : 0,
      busy: false,
      error: '',
    };
    renderModal();
  }

  function closeModal() {
    state.modal = null;
    renderModal();
  }

  function renderModal() {
    const root = document.getElementById('modal-root');
    if (!root) return;
    const m = state.modal;
    if (!m) { root.innerHTML = ''; return; }

    let inner = '';
    if (m.type === 'add_or_join') {
      inner = `
        <div class="modal-title-row">
          <div class="modal-title">添加共享账本</div>
          <button class="close-x" data-close>✕</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <button class="btn btn-primary" id="m-go-create">新建寝室 / 情侣 / 多人共享本</button>
          <button class="btn btn-outline" id="m-go-join">输入 6 位邀请码加入</button>
        </div>
      `;
    } else if (m.type === 'create') {
      inner = `
        <div class="modal-title-row">
          <div class="modal-title">新建共享账本</div>
          <button class="close-x" data-close>✕</button>
        </div>
        <div class="scene-grid">
          <div class="scene-card ${m.scene === 'dorm' ? 'active' : ''}" data-scene="dorm">
            <div class="scene-emoji">🏠</div>
            <div class="scene-name">寝室公费</div>
            <div class="scene-sub">电费/水/日用</div>
          </div>
          <div class="scene-card ${m.scene === 'couple' ? 'active' : ''}" data-scene="couple">
            <div class="scene-emoji">💕</div>
            <div class="scene-name">情侣一起记</div>
            <div class="scene-sub">最多 ${state.config.maxMembersCouple} 人</div>
          </div>
          <div class="scene-card ${m.scene === 'group' ? 'active' : ''}" data-scene="group">
            <div class="scene-emoji">🎒</div>
            <div class="scene-name">旅游 / 聚会</div>
            <div class="scene-sub">最多 ${state.config.maxMembersGroup} 人</div>
          </div>
        </div>
        ${m.error ? `<div class="error-box">${escapeHtml(m.error)}</div>` : ''}
        <div class="field">
          <label>账本名称</label>
          <input class="input" id="m-name" maxlength="20" value="${escapeHtml(m.name)}" />
        </div>
        <div class="field">
          <label>我在这个账本里的称呼（如：302阿强 / 大宝）</label>
          <input class="input" id="m-nick" maxlength="16" value="${escapeHtml(m.nick)}" />
        </div>
        <div class="field">
          <label>共同月预算（元，不填也可以）</label>
          <input class="input" id="m-budget" inputmode="decimal" value="${escapeHtml(m.budget)}" placeholder="例如 500" />
        </div>
        ${renderMoodPickerHtml(m.mood)}
        <button class="btn btn-primary" id="m-submit-create" ${m.busy ? 'disabled' : ''}>
          ${m.busy ? '创建中…' : '创建并生成邀请链接'}
        </button>
      `;
    } else if (m.type === 'join') {
      inner = `
        <div class="modal-title-row">
          <div class="modal-title">加入共享账本</div>
          <button class="close-x" data-close>✕</button>
        </div>
        ${m.error ? `<div class="error-box">${escapeHtml(m.error)}</div>` : ''}
        <div class="field">
          <label>6 位邀请码（支持直接粘贴微信整段口令）</label>
          <input class="input" id="m-code" value="${escapeHtml(m.code)}" placeholder="例如 X87MRQ" style="font-weight:800;letter-spacing:2px;text-transform:uppercase;" />
        </div>
        <div class="field">
          <label>我在这个账本里的称呼（如：上铺小李 / 小宝）</label>
          <input class="input" id="m-nick" maxlength="16" value="${escapeHtml(m.nick)}" />
        </div>
        ${renderMoodPickerHtml(m.mood)}
        <button class="btn btn-primary" id="m-submit-join" ${m.busy ? 'disabled' : ''}>
          ${m.busy ? '加入中…' : '一键加入一起记'}
        </button>
      `;
    } else if (m.type === 'invite' && m.ledger) {
      const l = m.ledger;
      inner = `
        <div class="modal-title-row">
          <div class="modal-title">邀请室友 / TA 加入</div>
          <button class="close-x" data-close>✕</button>
        </div>
        <div style="text-align:center;">
          <div style="display:flex;justify-content:center;gap:10px;margin-bottom:8px;">
            <div class="bean-avatar mint"></div>
            <div class="bean-avatar coral"></div>
          </div>
          <div style="font-size:16px;font-weight:800;">「${escapeHtml(l.name)}」</div>
        </div>
        <div class="code-ticket">
          <div class="code-big">${escapeHtml(l.invite_code ? formatSpacedCode(l.invite_code) : '已暂停')}</div>
          <div class="code-sub">发到微信群后：安卓复制打开 App 自动进 · 苹果直接点链接进</div>
        </div>
        <button class="btn btn-primary" id="m-copy-invite" ${!l.invite_code ? 'disabled' : ''}>
          一键复制微信口令 + 苹果直达链接
        </button>
      `;
    } else if (m.type === 'aa') {
      const l = activeLedger();
      const aa = calculateAaSettlement(monthFilteredRecordsForAa(), activeMembers());
      const rangeText = state.filterMonth === 'ALL' ? '全部时间' : `${state.filterMonth} 月`;
      inner = `
        <div class="modal-title-row">
          <div class="modal-title">AA 算账 · ${escapeHtml(l ? l.name : '')}</div>
          <button class="close-x" data-close>✕</button>
        </div>
        <div style="font-size:12.5px;color:var(--text-2);margin-bottom:12px;">
          ${rangeText} · 共支出 <b>¥${yuan(aa.totalExpense)}</b> · 人均 <b>¥${yuan(aa.perShare)}</b>
        </div>
        ${aa.totalExpense === 0 ? `
          <div style="font-size:13px;color:var(--text-2);padding:12px 0;">当前范围还没有支出，记几笔电费/日用后会自动算出谁该转给谁！</div>
        ` : `
          ${aa.summaries.map(s => {
            const mood = moodMeta(s.mood);
            const pct = Math.round(s.ratio * 100);
            return `
              <div class="aa-member">
                <div class="aa-member-top">
                  <span>${escapeHtml(s.name)}（${s.count}笔）</span>
                  <span>¥${yuan(s.expense)} · ${pct}%</span>
                </div>
                <div class="bar-track">
                  <div class="bar-fill" style="width:${Math.max(4, pct)}%;background:${mood.color};"></div>
                </div>
              </div>
            `;
          }).join('')}
          <div class="aa-plan-box">
            <div class="aa-plan-title">最少转账结账建议</div>
            ${aa.transfers.length === 0
              ? '<div style="font-size:13px;font-weight:700;">大家花得差不多，已经结清啦！</div>'
              : aa.transfers.map(t => `
                <div class="aa-plan-row">
                  <span>${escapeHtml(t.fromName)} 转给 ${escapeHtml(t.toName)}</span>
                  <span style="color:var(--mint);">¥${yuan(t.amountCents)}</span>
                </div>
              `).join('')
            }
          </div>
          <button class="btn btn-primary" id="m-copy-aa">一键复制 AA 清单发微信群</button>
        `}
      `;
    } else if (m.type === 'record') {
      const cats = m.typeKey === 'income' ? INCOME_CATS : EXPENSE_CATS;
      inner = `
        <div class="modal-title-row">
          <div class="modal-title">${m.editing ? (m.canEdit ? '修改账单' : '账单详情（仅本人或本主可改）') : '记一笔共同账单'}</div>
          <button class="close-x" data-close>✕</button>
        </div>
        <div class="seg-switch">
          <button class="seg-btn ${m.typeKey === 'expense' ? 'active' : ''}" data-rec-type="expense" ${!m.canEdit ? 'disabled' : ''}>支出</button>
          <button class="seg-btn ${m.typeKey === 'income' ? 'active' : ''}" data-rec-type="income" ${!m.canEdit ? 'disabled' : ''}>公费/收入</button>
        </div>
        ${m.error ? `<div class="error-box">${escapeHtml(m.error)}</div>` : ''}
        <div class="field">
          <label>金额（元）</label>
          <input class="input" id="r-amount" inputmode="decimal" value="${escapeHtml(m.amount)}" placeholder="0.00" style="font-size:22px;font-weight:800;height:52px;" ${!m.canEdit ? 'readonly' : ''} />
        </div>
        ${m.typeKey === 'expense' && m.canEdit ? `
          <div style="font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px;">寝室常用快捷填（一点即填）：</div>
          <div class="dorm-tags">
            ${DORM_QUICK_TAGS.map((t, i) => `<button type="button" class="dorm-tag" data-dorm-tag="${i}">${t.label}</button>`).join('')}
          </div>
        ` : ''}
        <div class="cat-grid">
          ${cats.map(c => `
            <div class="cat-cell ${m.categoryKey === c.key ? 'active' : ''}" data-cat="${c.key}">
              <div class="cat-cell-emoji">${c.emoji}</div>
              <div class="cat-cell-name">${c.name}</div>
            </div>
          `).join('')}
        </div>
        <div class="field">
          <label>花在哪里去了（备注）</label>
          <input class="input" id="r-note" maxlength="40" value="${escapeHtml(m.note)}" placeholder="例如：寝室电费、桶装水、抽纸…" ${!m.canEdit ? 'readonly' : ''} />
        </div>
        <div class="field">
          <label>记账日期</label>
          <input class="input" type="date" id="r-date" value="${escapeHtml(m.dateStr)}" ${!m.canEdit ? 'readonly' : ''} />
        </div>
        ${m.canEdit ? `
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button class="btn btn-primary" id="r-save" ${m.busy ? 'disabled' : ''}>${m.busy ? '保存中…' : '保存并同步给全员'}</button>
            ${m.editing ? `<button class="btn btn-danger-outline" id="r-delete" ${m.busy ? 'disabled' : ''}>删除这条账单</button>` : ''}
          </div>
        ` : ''}
      `;
    } else if (m.type === 'manage') {
      const l = activeLedger();
      const members = activeMembers();
      const isOwner = l && l.owner_id === state.session.userId;
      const me = members.find(x => x.user_id === state.session.userId);
      const maxMem = l && l.mode === 'COUPLE' ? state.config.maxMembersCouple : state.config.maxMembersGroup;
      inner = l ? `
        <div class="modal-title-row">
          <div class="modal-title">账本管理 · ${escapeHtml(l.name)}</div>
          <button class="close-x" data-close>✕</button>
        </div>
        <div class="code-ticket" style="margin-top:0;">
          <div class="code-big" style="font-size:24px;">${escapeHtml(l.invite_code ? formatSpacedCode(l.invite_code) : '已暂停')}</div>
          <div style="display:flex;justify-content:center;gap:8px;margin-top:10px;">
            <button class="fab-sync-btn" id="mg-copy">复制邀请链接发微信</button>
            ${isOwner ? `<button class="fab-sync-btn" style="background:#efeafe;color:var(--lavender);" id="mg-rotate">换个新码</button>` : ''}
          </div>
        </div>

        <div style="font-size:13px;font-weight:800;margin-top:12px;">成员 (${members.length}/${maxMem})</div>
        <div class="member-grid">
          ${members.map(mem => {
            const mood = moodMeta(mem.avatar_mood);
            return `
              <div class="member-item">
                <div class="bean-avatar ${mood.cls}" style="width:42px;height:46px;"></div>
                <div class="member-name">${escapeHtml(mem.display_name || '成员')}</div>
                <div class="member-role">${mem.role === 'OWNER' ? '本主' : (mem.user_id === state.session.userId ? '我' : '')}</div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="field" style="margin-top:12px;">
          <label>我在此账本的称呼</label>
          <div style="display:flex;gap:8px;">
            <input class="input" id="mg-my-nick" maxlength="16" value="${escapeHtml((me && me.display_name) || '')}" />
            <button class="btn btn-primary" id="mg-save-nick" style="width:92px;flex-shrink:0;">保存</button>
          </div>
        </div>

        ${isOwner ? `
          <div class="field">
            <label>允许成员互相修改对方账单</label>
            <button class="btn btn-outline" id="mg-toggle-edit">
              当前：${l.allow_member_edit_all ? '✅ 允许全员互改（点击改为仅改自己）' : '🔒 仅本人与本主可改（点击开启互改）'}
            </button>
          </div>
        ` : ''}

        <button class="btn btn-danger-outline" id="mg-leave" style="margin-top:8px;">
          ${isOwner ? '解散此共享账本' : '退出此共享账本'}
        </button>
      ` : '';
    }

    root.innerHTML = `
      <div class="modal-mask" id="modal-mask">
        <div class="modal-sheet">${inner}</div>
      </div>
    `;
    bindModalEvents();
  }

  function renderMoodPickerHtml(selectedMood) {
    return `
      <div class="mood-row">
        ${MOOD_LIST.map(mo => `
          <div class="mood-opt ${selectedMood === mo.key ? 'active' : ''}" data-mood="${mo.key}">
            <div class="bean-avatar ${mo.cls} small"></div>
            <span>${mo.label}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  function bindModalEvents() {
    const mask = document.getElementById('modal-mask');
    if (mask) {
      mask.addEventListener('click', (e) => {
        if (e.target === mask) closeModal();
      });
    }
    document.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));

    const m = state.modal;
    if (!m) return;

    if (m.type === 'add_or_join') {
      document.getElementById('m-go-create')?.addEventListener('click', openCreateModal);
      document.getElementById('m-go-join')?.addEventListener('click', () => openJoinModal(''));
    } else if (m.type === 'create') {
      document.querySelectorAll('[data-scene]').forEach(el => {
        el.addEventListener('click', () => {
          const sc = el.getAttribute('data-scene');
          m.scene = sc;
          m.name = sc === 'couple' ? '甜蜜小账本' : (sc === 'dorm' ? '寝室公费账本' : '多人AA小账本');
          m.nick = document.getElementById('m-nick')?.value ?? m.nick;
          m.budget = document.getElementById('m-budget')?.value ?? m.budget;
          renderModal();
        });
      });
      document.querySelectorAll('[data-mood]').forEach(el => {
        el.addEventListener('click', () => {
          m.name = document.getElementById('m-name')?.value ?? m.name;
          m.nick = document.getElementById('m-nick')?.value ?? m.nick;
          m.budget = document.getElementById('m-budget')?.value ?? m.budget;
          m.mood = el.getAttribute('data-mood');
          renderModal();
        });
      });
      document.getElementById('m-submit-create')?.addEventListener('click', async () => {
        m.name = (document.getElementById('m-name')?.value || '').trim();
        m.nick = (document.getElementById('m-nick')?.value || '').trim() || '我';
        m.budget = (document.getElementById('m-budget')?.value || '').trim();
        if (!m.name) { m.error = '请填写账本名称'; renderModal(); return; }
        const budgetCents = Math.max(0, Math.round((parseFloat(m.budget) || 0) * 100));
        m.busy = true;
        m.error = '';
        renderModal();
        try {
          const created = await authedFetch('/rest/v1/rpc/create_shared_ledger', {
            method: 'POST',
            body: {
              p_name: m.name,
              p_mode: m.scene === 'couple' ? 'COUPLE' : 'GROUP',
              p_display_name: m.nick,
              p_avatar_mood: m.mood,
              p_budget_cents: budgetCents,
            },
          });
          state.activeLedgerId = created.id;
          await refreshAllLedgers(true);
          state.modal = { type: 'invite', ledger: created };
          render();
        } catch (err) {
          m.busy = false;
          m.error = err.message;
          renderModal();
        }
      });
    } else if (m.type === 'join') {
      document.getElementById('m-code')?.addEventListener('input', (e) => {
        const extracted = extractCode(e.target.value);
        m.code = extracted || normalizeCode(e.target.value);
      });
      document.querySelectorAll('[data-mood]').forEach(el => {
        el.addEventListener('click', () => {
          m.code = extractCode(document.getElementById('m-code')?.value) || normalizeCode(document.getElementById('m-code')?.value);
          m.nick = document.getElementById('m-nick')?.value ?? m.nick;
          m.mood = el.getAttribute('data-mood');
          renderModal();
        });
      });
      document.getElementById('m-submit-join')?.addEventListener('click', async () => {
        const rawCode = document.getElementById('m-code')?.value || '';
        m.code = extractCode(rawCode) || normalizeCode(rawCode);
        m.nick = (document.getElementById('m-nick')?.value || '').trim() || '室友';
        if (m.code.length !== 6) { m.error = '请输入正确的 6 位邀请码'; renderModal(); return; }
        m.busy = true;
        m.error = '';
        renderModal();
        try {
          const joined = await authedFetch('/rest/v1/rpc/join_shared_ledger_by_code', {
            method: 'POST',
            body: {
              p_invite_code: m.code,
              p_display_name: m.nick,
              p_avatar_mood: m.mood,
            },
          });
          clearPendingCode();
          state.activeLedgerId = joined.id;
          closeModal();
          await refreshAllLedgers(true);
          showToast(joined.already_joined ? `已在「${joined.name}」中，已为你打开` : `成功加入「${joined.name}」！`);
        } catch (err) {
          m.busy = false;
          m.error = err.message;
          renderModal();
        }
      });
    } else if (m.type === 'invite') {
      document.getElementById('m-copy-invite')?.addEventListener('click', () => {
        copyText(buildInviteShareText(m.ledger), '已复制！直接去微信群粘贴发送，苹果安卓都能直接进');
        closeModal();
      });
    } else if (m.type === 'aa') {
      document.getElementById('m-copy-aa')?.addEventListener('click', () => {
        const l = activeLedger();
        const aa = calculateAaSettlement(monthFilteredRecordsForAa(), activeMembers());
        const rangeText = state.filterMonth === 'ALL' ? '全部时间' : `${state.filterMonth} 月`;
        const lines = [
          '【日常账本 · AA 结账清单】',
          `账本：${l.name}（${rangeText}）`,
          `共同支出：¥${yuan(aa.totalExpense)}，人均：¥${yuan(aa.perShare)}`,
          ...aa.summaries.map(s => `- ${s.name}：花了 ¥${yuan(s.expense)}（${Math.round(s.ratio * 100)}%）`),
          ...(aa.transfers.length === 0
            ? ['结算建议：大家花得差不多，已经结清啦！']
            : ['结账建议：', ...aa.transfers.map(t => `👉 ${t.fromName} 转给 ${t.toName} ¥${yuan(t.amountCents)}`)]),
        ];
        copyText(lines.join('\n'), 'AA 结账清单已复制，快去微信群粘贴吧！');
      });
    } else if (m.type === 'record') {
      document.querySelectorAll('[data-rec-type]').forEach(el => {
        el.addEventListener('click', () => {
          m.amount = document.getElementById('r-amount')?.value ?? m.amount;
          m.note = document.getElementById('r-note')?.value ?? m.note;
          m.dateStr = document.getElementById('r-date')?.value ?? m.dateStr;
          m.typeKey = el.getAttribute('data-rec-type');
          m.categoryKey = m.typeKey === 'income' ? 'other_income' : 'daily';
          renderModal();
        });
      });
      document.querySelectorAll('[data-dorm-tag]').forEach(el => {
        el.addEventListener('click', () => {
          const tag = DORM_QUICK_TAGS[Number(el.getAttribute('data-dorm-tag'))];
          if (!tag) return;
          m.amount = document.getElementById('r-amount')?.value ?? m.amount;
          m.dateStr = document.getElementById('r-date')?.value ?? m.dateStr;
          m.note = tag.note;
          m.categoryKey = tag.category;
          renderModal();
        });
      });
      document.querySelectorAll('[data-cat]').forEach(el => {
        el.addEventListener('click', () => {
          if (!m.canEdit) return;
          m.amount = document.getElementById('r-amount')?.value ?? m.amount;
          m.note = document.getElementById('r-note')?.value ?? m.note;
          m.dateStr = document.getElementById('r-date')?.value ?? m.dateStr;
          m.categoryKey = el.getAttribute('data-cat');
          renderModal();
        });
      });
      document.getElementById('r-save')?.addEventListener('click', async () => {
        const amtStr = (document.getElementById('r-amount')?.value || '').trim();
        const amtCents = Math.round((parseFloat(amtStr) || 0) * 100);
        if (amtCents <= 0) { m.error = '请输入大于 0 的金额'; renderModal(); return; }
        const note = (document.getElementById('r-note')?.value || '').trim();
        const dateStr = document.getElementById('r-date')?.value || todayDateInput();
        const [yy, mm, dd] = dateStr.split('-').map(Number);
        const now = new Date();
        let recordedAt = new Date(yy, mm - 1, dd, now.getHours(), now.getMinutes(), now.getSeconds()).getTime();
        if (m.editing && m.originalRecordedAt) {
          const orig = new Date(m.originalRecordedAt);
          if (orig.getFullYear() === yy && orig.getMonth() + 1 === mm && orig.getDate() === dd) {
            recordedAt = m.originalRecordedAt;
          }
        }
        const me = activeMembers().find(x => x.user_id === state.session.userId);
        const creatorName = m.editing ? (m.creatorName || (me && me.display_name) || '成员') : ((me && me.display_name) || state.session.email.split('@')[0]);
        m.busy = true;
        m.error = '';
        renderModal();
        try {
          await authedFetch('/rest/v1/shared_records?on_conflict=backup_key', {
            method: 'POST',
            headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
            body: {
              ledger_id: state.activeLedgerId,
              backup_key: m.editing ? m.backupKey : `h5-${uuidV4()}`,
              creator_user_id: m.editing ? m.creatorUserId : state.session.userId,
              creator_name: creatorName,
              type_key: m.typeKey,
              category_key: m.categoryKey,
              note,
              amount_cents: amtCents,
              recorded_at: recordedAt,
              deleted_at: null,
            },
          });
          closeModal();
          await refreshActiveLedgerData(state.activeLedgerId, true);
          render();
          showToast(m.editing ? '已更新并同步给全员' : '已记入共享账本，全员手机可见！');
        } catch (err) {
          m.busy = false;
          m.error = err.message;
          renderModal();
        }
      });
      document.getElementById('r-delete')?.addEventListener('click', async () => {
        if (!confirm('确认删除这条共同账单吗？')) return;
        m.busy = true;
        m.error = '';
        renderModal();
        try {
          await authedFetch('/rest/v1/shared_records?on_conflict=backup_key', {
            method: 'POST',
            headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
            body: {
              ledger_id: state.activeLedgerId,
              backup_key: m.backupKey,
              creator_user_id: m.creatorUserId,
              creator_name: m.creatorName || '成员',
              type_key: m.typeKey,
              category_key: m.categoryKey,
              note: m.note,
              amount_cents: Math.max(1, Math.round((parseFloat(m.amount) || 0.01) * 100)),
              recorded_at: m.originalRecordedAt || Date.now(),
              deleted_at: new Date().toISOString(),
            },
          });
          closeModal();
          await refreshActiveLedgerData(state.activeLedgerId, true);
          render();
          showToast('已删除并同步全员');
        } catch (err) {
          m.busy = false;
          m.error = err.message;
          renderModal();
        }
      });
    } else if (m.type === 'manage') {
      const l = activeLedger();
      if (!l) return;
      document.getElementById('mg-copy')?.addEventListener('click', () => {
        copyText(buildInviteShareText(l), '已复制邀请口令与苹果链接！');
      });
      document.getElementById('mg-rotate')?.addEventListener('click', async () => {
        try {
          const res = await authedFetch('/rest/v1/rpc/rotate_shared_invite_code', {
            method: 'POST',
            body: { p_ledger_id: l.id, p_revoke: false },
          });
          await refreshAllLedgers(true);
          showToast(`已换好新邀请码：${res.invite_code}`);
          renderModal();
        } catch (e) { showToast(e.message); }
      });
      document.getElementById('mg-save-nick')?.addEventListener('click', async () => {
        const nick = (document.getElementById('mg-my-nick')?.value || '').trim();
        if (!nick) { showToast('称呼不能为空'); return; }
        const me = activeMembers().find(x => x.user_id === state.session.userId);
        try {
          await authedFetch('/rest/v1/rpc/update_my_shared_profile', {
            method: 'POST',
            body: {
              p_ledger_id: l.id,
              p_display_name: nick,
              p_avatar_mood: (me && me.avatar_mood) || 'MINT_HAPPY',
            },
          });
          await refreshActiveLedgerData(l.id, false);
          render();
          showToast('称呼已更新');
        } catch (e) { showToast(e.message); }
      });
      document.getElementById('mg-toggle-edit')?.addEventListener('click', async () => {
        try {
          await authedFetch('/rest/v1/rpc/update_shared_ledger_settings', {
            method: 'POST',
            body: { p_ledger_id: l.id, p_allow_member_edit_all: !l.allow_member_edit_all },
          });
          await refreshAllLedgers(true);
          showToast('权限设置已同步全员');
          renderModal();
        } catch (e) { showToast(e.message); }
      });
      document.getElementById('mg-leave')?.addEventListener('click', async () => {
        const isOwner = l.owner_id === state.session.userId;
        if (!confirm(isOwner ? `确认解散「${l.name}」吗？` : `确认退出「${l.name}」吗？`)) return;
        try {
          await authedFetch('/rest/v1/rpc/leave_or_manage_shared_ledger', {
            method: 'POST',
            body: { p_ledger_id: l.id, p_action: isOwner ? 'DISSOLVE' : 'LEAVE' },
          });
          closeModal();
          await refreshAllLedgers(true);
          showToast(isOwner ? '已解散共享账本' : '已退出共享账本');
        } catch (e) { showToast(e.message); }
      });
    }
  }

  async function boot() {
    bindResumeRefresh();
    await fetchFeatureConfig();
    reportH5HeartbeatOnceDaily();
    if (state.session) {
      await refreshAllLedgers(true);
      startPolling();
      if (state.pendingCode) {
        const already = state.ledgers.find(l => String(l.invite_code || '').toUpperCase() === state.pendingCode);
        if (already) {
          state.activeLedgerId = already.id;
          clearPendingCode();
          render();
        } else {
          render();
          openJoinModal(state.pendingCode);
        }
        return;
      }
    }
    render();
  }

  boot();
})();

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
        version: 'v1.6.2',
        status: 'live',
        platforms: ['Android'],
        accent: '#24A683',
        softBg: '#E8F6F0',
        icon: 'tally',
        tagline: '付完款自动记账，支持商户记忆、动态日预算、多图表统计与共享账本',
        badges: [
          { text: '无感记账：小米 / vivo / OPPO', tone: 'mint' },
          { text: '荣耀：仅支持手动截屏记账', tone: 'warn' },
        ],
        summary: '平时自用的安卓记账软件，无广告无会员。小米、vivo、OPPO 实测支持微信与支付宝无感自动记账；荣耀支持手动截屏单图多笔与多图离线识账。v1.6.2 升级自动记账商户分类智能记忆与浮窗 1 秒快捷改分类，完成 OPPO / 一加（ColorOS）4 层防掉线专项加固，新增统计页 4 种趋势图自由切换（含累计结余）、自定义发薪日账单月起始日（1–28 日）与离线月度/年度账单总结，并支持搜索点击直达账单与修复微信账单导入时间偏移；R8 混淆压缩加固包仅 25.1 MB。',
        highlights: [
          '自动记账更聪明 + 入账浮窗 1 秒改分类：修改账单分类后自动记住商户偏好下次直接命中，顶部弹窗支持横滑快切分类与换账户，可设未识别默认分类与默认钱包',
          'OPPO / 一加（ColorOS）4 层防掉线专项加固：正规低打扰前台守护 + 解锁自检 + 通知监听 1 秒自动重连 + 15 分钟轻量巡检提醒，小米 / vivo / OPPO 实测可用',
          '统计多图表 + 预算管理中心 + 发薪日账单月：4 种趋势图样式持久化切换（含累计结余），支持分类预算、动态日预算月历、1–28 日自定义月起始日与离线月度/年度总结',
          '蛋蛋桌面小卡片 + 多钱包资产管理 + 搜索直达编辑：5 款全尺寸桌面卡片、银行卡/花呗/房贷分期一屏管清、搜索带年份直跳编辑与微信官方账单精准导入',
          '情侣 / 寝室多人共享账本 + 苹果/电脑网页互通版 + 免费云同步 · R8 混淆加固仅 25.1 MB · 无广告',
        ],
        entryUrl: './apps/daily-tally/',
        entryLabel: '在线交互体验',
        downloadUrl: 'https://edgeone.gh-proxy.org/https://github.com/qazmlp369/my-products-site/releases/download/daily-tally-v1.6.2/daily-tally-v1.6.2.apk',
        downloadLabel: '国内免登录下载 (25.1 MB)',
        updatedAt: '2027-01-02',
      },
      {
        id: 'c-drive-cleaner',
        name: '扫扫团子 · C盘清理',
        version: 'v2.1.0',
        status: 'live',
        platforms: ['Windows'],
        accent: '#2563EB',
        softBg: '#EAF1FF',
        icon: 'cleaner',
        tagline: 'Apple 液态玻璃新界面，深度扫清 C 盘缓存与系统冗余',
        badges: [
          { text: 'Windows 10/11 64位', tone: 'mint' },
          { text: '深度大扫除 · 4重红线', tone: '' },
        ],
        summary: '平时自用的 Windows 桌面 C 盘清理与瘦身工具，无广告无后台常驻。v2.1.0 全新升级 Apple 液态玻璃磨砂界面，白名单扩展至 9 大类安全缓存，新增「深度大扫除」支持一键清理休眠文件、Windows 更新缓存、显卡旧驱动包与 DISM 组件精简，同时保留 C 盘大文件安全转存 D 盘。',
        highlights: [
          '全新 Apple 液态玻璃磨砂界面与双主题，极简清爽布局搭配实时清理进度与日志面板',
          '新增「深度大扫除」：一键清理休眠文件、系统更新缓存、旧显卡驱动包与 DISM 精简（清理前明示风险、单次 UAC 授权）',
          '4 重红线硬拦截系统与个人文件，9 大类安全缓存支持 120 项微批回收站与 24 路并发直删双模式',
          'C 盘大文件三步防丢转存 D 盘，附带 C 盘高占用软件排行与空文件夹整理，可安装至 D 盘',
        ],
        entryUrl: './apps/c-drive-cleaner/',
        entryLabel: '查看演示与介绍',
        downloadUrl: 'https://gh-proxy.com/https://github.com/qazmlp369/saosao-tuanzi/releases/download/v2.1.0/saosao-tuanzi-v2.1.0-setup.exe',
        downloadLabel: 'GitHub 加速下载 (92.7 MB)',
        updatedAt: '2026-12-19',
      },
      {
        id: 'birthday-card',
        name: '拾光礼匣 · 3D 拍立得贺卡',
        version: 'v2.0.1',
        status: 'live',
        platforms: ['Web', 'Android'],
        accent: '#E5482E',
        softBg: '#F5EDE4',
        icon: 'default',
        iconPath: './apps/birthday-card/icon.svg',
        tagline: '3D 实体拍立得吐片擦拭显影 + 58mm 热敏祝福长小票，支持生日与 2027 新年给老师',
        badges: [
          { text: '网页直开 / Android 仅 4.78 MB', tone: 'mint' },
          { text: '端到端加密 · 3 天自动销毁', tone: '' },
        ],
        summary: 'v2.0.1 全新升级实体拍立得暗房 + 58mm 热敏祝福打印机双幕互动体验，支持「2027 新年·给年轻老师」与「生日贺卡」双模式。所有照片与原声语音在浏览器端 AES-GCM 256 加密后直传 Cloudflare KV 边缘加速（发卡与读卡双端去重全并发解密，支持 32MB 级超大原图渐进压缩与微信/Safari 剪贴板降级兼容），Android 正式版开启 R8 强混淆压缩与自有正式签名加固仅 4.78 MB，发出后保存 3 天自动销毁。',
        highlights: [
          '全新 3D 实体拍立得相机：按红橙快门机械吐片，支持手指/鼠标真实擦拭显影与 180° 翻面阅读手写故事',
          '全新 58mm 热敏长小票打印机：把长信、三项祝福明细、原声语音与可刮兑换联印成复古小票，支持高清票根保存',
          '生日 + 2027 新年给老师双模式一键切换，4 套零 AI 味实体摄影配色（象牙白 / 钛银灰 / 雾灰鼠尾草 / 暗房黑）',
          '全量照片与语音独立端到端加密直传 Cloudflare KV 边缘加速，双端去重提速 45%、3 天自动销毁；Android 正式加固版仅 4.78 MB',
        ],
        entryUrl: './apps/birthday-card/',
        entryLabel: '立即在线制作 / 打开暗房',
        downloadUrl: 'https://dl.xptally.dpdns.org/birthday-card-v2.0.1/birthday-card-v2.0.1.apk',
        downloadLabel: '国内免登录下载 Android 版 (4.78 MB)',
        updatedAt: '2027-01-01',
      },
      {
        id: 'mbti-test',
        name: '棱镜人格 · MBTI 深度测评',
        version: 'v1.3.1',
        status: 'live',
        platforms: ['Web'],
        accent: '#6D28D9',
        softBg: '#F3EEFF',
        icon: 'default',
        iconPath: './apps/mbti-test/icon.svg',
        tagline: '真实双模式测评 + 手机 H5 深度适配、16 型动漫人设与典藏海报（MIT 开源）',
        badges: [
          { text: '手机 H5 深度适配 · 16 型动漫人设', tone: 'mint' },
          { text: 'MIT 开源 · 带人物高清海报', tone: '' },
        ],
        summary: '开源免费的原创 MBTI 深度测评网页。提供 28 题速测与 60 题专业版（五维严格 1:1 正反向平衡），支持 50%~56% 边缘双栖检测、荣格八维认知栈与高压失衡态自救；v1.3.1 升级三重本地断点续答与防误退保护（做到一半意外退出/刷新后重进自动直跳原题），并全面优化手机竖屏 H5 排版与单手答题手感，配备 16 型独立动漫人设、中文避头尾优化高清海报与文末火漆「潜意识观察档案」小彩蛋。',
        highlights: [
          '全面升级手机 H5 竖屏体验：顶栏精简防挤字、7 级圆点单手触控、2 列清爽画册与安全区适配，交卷极速直达深度报告',
          '16 型独立动漫人设立绘：融入报告顶部双栏舞台、16 型画册图鉴与 1080×1780 中文避头尾优化超清分享海报',
          '真实心理测量框架：28/60 题双模式、7 级连续谱、双栖边缘提醒、荣格八维栈与文末火漆「潜意识观察彩蛋」',
          'MIT 协议开源，零广告零上传，支持三重本地断点续答（误退重进直跳原题）、历次测评对比与手机长按保存高清海报',
        ],
        entryUrl: './apps/mbti-test/',
        entryLabel: '立即开始测评',
        downloadUrl: 'https://github.com/qazmlp369/prism-mbti',
        downloadLabel: 'GitHub 开源仓库 (MIT)',
        updatedAt: '2026-12-20',
      },
      {
        id: 'guluta-water',
        name: '咕噜獭 · 智能喝水助手',
        version: 'v2.0.1',
        status: 'live',
        platforms: ['Android'],
        accent: '#4484F4',
        softBg: '#EDF5FF',
        icon: 'default',
        iconPath: './apps/guluta-water/assets/app-icon.png',
        tagline: '柔彩极简 120Hz 丝滑喝水打卡，6 只萌宠养成 + 自定义小口锁屏打卡 + 5 款桌面卡片（MIT 开源）',
        badges: [
          { text: '全安卓适配 · 仅 3.70 MB', tone: 'mint' },
          { text: '锁屏小口自定义 · MIT 开源', tone: '' },
        ],
        summary: '基于 Jetpack Compose + Clean Architecture 打造的轻量级 120Hz 柔彩智能喝水助手，无广告无会员，R8 混淆压缩后仅 3.70 MB。v2.0.1 全链路放宽小口饮水下限至 10 ml，亮屏/锁屏提醒页支持自由自定义饮水量（内置 30–150 ml 小口快选胶囊与 ±10 ml 单手微调），精修圆形柔彩萌宠亮屏通知横幅且点击直达首页不再重复；保留 6 只手绘萌宠 4 阶成长、自定义 15 秒语音提醒、智能手表手环同步与 5 款多彩桌面快捷卡片。',
        highlights: [
          'v2.0.1 亮屏/锁屏自由自定义小口饮水量（10–1000 ml）：同步常用前三档 + 自定义胶囊/±10ml 微调，打卡自动记住个人喝水习惯',
          'v2.0.1 精修圆形萌宠亮屏通知横幅，亮屏点击直接进入首页概览不再重复跳锁屏页，同时完整保留智能手表/手环蓝牙同步震动',
          '柔彩四色 Bento 仪表 + 6 只手绘萌宠 4 阶成长（水獭/白獭/企鹅/小狗/小蛇/小鸟），4 档快捷杯量单击秒记、长按自定义',
          '日常 ↔ 燃橙冲刺双模式丝滑换肤，均严格遵守提醒时段与午休免打扰（响铃前双重校验硬门禁，彻底杜绝半夜误响）',
          '5 款全尺寸多彩桌面快捷卡片（4×2 / 4×1 / 2×2 / 2×1 / 1×2）+ 全形态窗口级屏幕适配 · 仅 3.70 MB · MIT 开源',
        ],
        entryUrl: './apps/guluta-water/',
        entryLabel: '在线交互体验',
        downloadUrl: 'https://dl.xptally.dpdns.org/guluta-water-v2.0.1/guluta-water-v2.0.1-official.apk',
        downloadLabel: '国内免登录下载 (3.70 MB)',
        updatedAt: '2026-12-25',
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
          <a href="${escapeHtml(p.entryUrl)}" class="mock-desktop-shots mock-lg-stage" style="display:grid;text-decoration:none;" aria-label="查看扫扫团子 v2.1.0 Apple 液态玻璃界面">
            <div class="lg-mini-sidebar">
              <div class="lg-mini-brand">
                <span class="lg-mini-logo"></span>
                <strong>扫扫团子</strong>
                <em>2.1</em>
              </div>
              <div class="lg-mini-nav">
                <span class="lg-nav-row active">✦ 临时缓存</span>
                <span class="lg-nav-row">⚡ 深度大扫除 <i>大空间</i></span>
                <span class="lg-nav-row">↗ C 盘瘦身</span>
                <span class="lg-nav-row">▢ 空文件夹</span>
              </div>
              <div class="lg-mini-foot">
                <span>☾ 外观</span>
                <span>⚙ 设置</span>
              </div>
            </div>
            <div class="lg-mini-main">
              <div class="lg-mini-status"><i class="lg-dot"></i>待机中 · Apple 液态玻璃 · 9 大类安全白名单</div>
              <div class="lg-mini-hero">
                <div class="lg-mini-ring">
                  <div class="lg-ring-inner">
                    <strong>205 GB</strong>
                    <span>C: 可用</span>
                  </div>
                </div>
                <div class="lg-mini-title">C: 盘状态健康，随时释放冗余缓存</div>
                <div class="lg-mini-pills">
                  <span>C: 56.8%</span>
                  <span>D: 63.7%</span>
                  <span>4 重红线</span>
                </div>
                <div class="lg-mini-btns">
                  <span class="lg-btn-blue">立即扫描临时缓存</span>
                  <span class="lg-btn-glass">⚡ 深度大扫除</span>
                </div>
              </div>
              <div class="lg-mini-drawer">
                <span>安全扫描白名单（9 类）· 绝对保护禁区（4 类）</span>
                <span>展开 ▾</span>
              </div>
            </div>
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

    if (p.id === 'mbti-test') {
      return `
        <a href="${escapeHtml(p.entryUrl)}" class="mock-prism-stage" style="text-decoration:none;" aria-label="开始棱镜人格 MBTI 深度测评">
          <div class="prism-stage-card">
            <div class="prism-stage-head">
              <span class="prism-stage-chip">✦ 手机 H5 适配 · 16 型动漫人设</span>
              <span class="prism-stage-chip subtle">MIT 开源</span>
            </div>
            <div class="prism-stage-hero prism-stage-with-avatars">
              <div>
                <div class="prism-stage-code">INTJ-A</div>
                <div class="prism-stage-meta-left">
                  <strong>建筑师 · Architect</strong>
                  <span>Ni · Te · Fi · Se</span>
                </div>
              </div>
              <div class="prism-mini-cast" aria-hidden="true">
                <img src="./apps/mbti-test/portraits/intj.webp" alt="" loading="lazy" />
                <img src="./apps/mbti-test/portraits/infp.webp" alt="" loading="lazy" />
                <img src="./apps/mbti-test/portraits/enfp.webp" alt="" loading="lazy" />
                <img src="./apps/mbti-test/portraits/esfp.webp" alt="" loading="lazy" />
              </div>
            </div>
            <div class="prism-stage-bars" aria-hidden="true">
              <div class="prism-bar-row"><span>I 78%</span><div class="prism-track"><i style="width:78%;background:#6D28D9"></i></div><span>E</span></div>
              <div class="prism-bar-row"><span>N 84%</span><div class="prism-track"><i style="width:84%;background:#0284C7"></i></div><span>S</span></div>
              <div class="prism-bar-row"><span>T 71%</span><div class="prism-track"><i style="width:71%;background:#059669"></i></div><span>F</span></div>
            </div>
            <div class="prism-stage-egg">
              <span class="prism-wax-dot"></span>
              <span>交卷直达报告 + 带人物超清海报 + 潜意识彩蛋</span>
              <em>去测评 ›</em>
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
          ${p.downloadUrl ? `<a class="apple-link-cta" href="${escapeHtml(p.downloadUrl)}">${escapeHtml(p.downloadLabel || '立即下载')}<span class="chev">›</span></a>` : ''}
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
    renderNavLinks(allProducts);

    const list = currentPlatform === 'all'
      ? allProducts
      : allProducts.filter((p) => Array.isArray(p.platforms) && p.platforms.includes(currentPlatform));

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">该平台分类下暂时还没有作品，敬请期待后续更新。</div>`;
      return;
    }

    grid.innerHTML = list.map((p, index) => {
      const isTrailingOdd = list.length > 1 && (list.length - 1) % 2 === 1 && index === list.length - 1;
      const isFeatured = index === 0 || isTrailingOdd;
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
                ? `<a class="apple-link-cta" href="${escapeHtml(p.downloadUrl)}">${escapeHtml(p.downloadLabel || '立即下载')}<span class="chev">›</span></a>`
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
    ['btn-copy-qq-group', 'footer-qq-btn'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', copyQqGroup);
    });

    // 顶栏「请喝杯咖啡」弹窗入口
    const supportBtn = document.getElementById('btn-open-support');
    if (supportBtn) {
      supportBtn.addEventListener('click', () => openSupportModal('wechat'));
    }
  }

  const SUPABASE_RELEASES_URL = 'https://mhwedkyksbdryvljljoc.supabase.co/rest/v1/app_releases?select=version_name,download_url,created_at&active=eq.true&order=version_code.desc&limit=1';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_9unlwIjRpeahxEP7VaqpmQ_pc10ETRc';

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
      const remoteVer = String(latest.version_name).trim();
      // 仅当远端版本不低于静态配置版本时热更新，避免预发布期旧版覆盖新版官网文案与下载链
      if (compareSemver(remoteVer, target.version) < 0) return;
      target.version = remoteVer;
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
      const resp = await fetch(`./products.json?t=${Date.now()}`, { cache: 'no-store' });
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

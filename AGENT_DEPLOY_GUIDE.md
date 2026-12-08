# XP 产品空间 · 智能体标准接入与自动部署手册（AGENT_DEPLOY_GUIDE）

> **本文档面向任意 AI 编程智能体（Antigravity / Claude Code / Cursor / Codex / OpenCode 等）编写。**
> 收到本文档后，你无需向用户反复询问空间结构或部署方式，直接按以下 4 个步骤即可把新产品（如 Windows「C盘空间清理工具」或任意其他软件）的介绍页和下载安装包无缝接入并发布上线。

---

## 1. 空间核心坐标（事实基准）

| 项目 | 精确值 |
|---|---|
| **本地空间根目录** | `D:\my-products-site` |
| **GitHub 公开托管仓库（发布源）** | `https://github.com/qazmlp369/my-products-site` |
| **GitHub 推送地址（`origin`）** | `https://github.com/qazmlp369/my-products-site.git` |
| **Gitee 私有备份仓库（`gitee`）** | `https://gitee.com/XiongPeng03/my-products-site.git`（换电脑国内极速拉取备份） |
| **部署分支与目录** | `main` 分支根目录 `/`（GitHub Pages 自动部署，推送后约 30～60 秒生效） |
| **线上总展厅网址** | `https://qazmlp369.github.io/my-products-site/` |
| **子产品访问规则** | `https://qazmlp369.github.io/my-products-site/apps/<product-slug>/` |
| **已上线示例：日常账本** | `https://qazmlp369.github.io/my-products-site/apps/daily-tally/` |
| **预留入口：C盘清理工具** | `https://qazmlp369.github.io/my-products-site/apps/c-drive-cleaner/` |
| **安装包托管位置（免费 2GB/文件）** | `https://github.com/qazmlp369/my-products-site/releases`（免登录公开直链下载） |

---

## 2. 目录结构与安全红线

```text
D:\my-products-site\
├── index.html                  # 产品总展厅首页（自动读取 products.json 渲染全部产品）
├── styles.css                  # 展厅公共样式（薄荷青雾 × 薰衣草柔雾 Bento 风格）
├── app.js                      # 展厅逻辑（优先 fetch products.json，内含 file:// 兜底数据）
├── products.json               # 【核心注册表】所有产品卡片的数据源
├── .nojekyll                   # 禁止 GitHub Pages 启用 Jekyll 过滤，严禁删除
├── AGENT_DEPLOY_GUIDE.md       # 本接入与部署文档
├── README.md                   # 仓库说明（与本文件同步）
└── apps/
    ├── daily-tally/            # 产品 1：日常账本（轻记）—— 禁止误删或篡改！
    │   ├── index.html
    │   ├── styles.css
    │   └── app.js
    └── c-drive-cleaner/        # 产品 2：C盘空间清理工具（直接覆盖此目录即可）
        └── index.html
```

### ⚠️ 严禁触碰的红线
1. **本仓库为 Public 公开纯静态展示库**：**绝对禁止**将业务源码、私钥、密钥、Token、`.env`、或大型二进制安装包（`.exe` / `.msi` / `.apk` / `.zip` > 5 MB）直接 `git add` 提交进仓库代码树！
2. **安装包（`.exe` / `.apk` / `.zip`）一律走 GitHub Releases 上传**（单文件最高支持 2 GB，免登录直链下载），绝不直接提交到 Git 分支里撑爆仓库。
3. **只修改你自己负责的产品目录 `apps/<your-slug>/` 与 `products.json` 对应条目**，严禁删除或破坏其他已上线产品目录（如 `apps/daily-tally/`）。
4. **纯静态免构建原则**：产品介绍页必须为可直接浏览器打开的纯静态产物（HTML + CSS + JS + 压缩图片/SVG），不要把 `node_modules/` 或未编译源码放进来；若使用 Vite/React/Vue，请先 `build`（设 `base: './'` 相对路径），仅将 `dist/` 产物复制到 `apps/<your-slug>/`。

---

## 3. 新产品接入与上线标准 4 步法（可直接执行）

以下以 **`c-drive-cleaner`（C盘空间清理工具）** 为例，其他新产品将 `<slug>` 替换为自己的英文 kebab-case 名称（如 `pdf-toolkit`）即可。

### 第 1 步：同步最新空间代码

在操作前先确保本地 `D:\my-products-site` 与远端 `main` 同步（如本机无此目录则先 `git clone`）：

```powershell
# 如果 D:\my-products-site 已存在：
Set-Location D:\my-products-site
git pull --rebase origin main

# 如果 D:\my-products-site 不存在：
git clone https://github.com/qazmlp369/my-products-site.git D:\my-products-site
Set-Location D:\my-products-site
```

### 第 2 步：放入产品纯静态介绍页

1. 将你的产品纯静态展示网页放入 `D:\my-products-site\apps\<slug>\`（例如 `D:\my-products-site\apps\c-drive-cleaner\`），确保入口文件名为 **`index.html`**。
2. 所有页面内部引用资源（CSS、JS、图片）必须使用**相对路径**（`./styles.css`、`./app.js`、`./assets/...`），**禁止**使用根绝对路径 `/assets/...`（因为线上部署在子路径 `/my-products-site/apps/<slug>/` 下）。
3. 推荐在页面顶部导航栏左上角放置一个返回总展厅的链接，保持全站体验连贯：
   ```html
   <a href="../../" style="text-decoration:none;">← 产品大厅</a>
   ```

### 第 3 步：上传安装包至 GitHub Releases 获取免登录直链（如有安装包）

如果产品提供 `.exe` / `.msi` / `.zip` / `.apk` 下载：

1. 前往 `https://github.com/qazmlp369/my-products-site/releases/new`（或用 `gh release create`）：
   - **Tag 命名规范**：`<slug>-vX.Y.Z`（例如 `c-drive-cleaner-v1.0.0`）
   - **Release 标题**：`<产品中文名> vX.Y.Z`（例如 `C盘空间清理工具 v1.0.0`）
   - **上传附件**：上传安装包（建议英文无空格文件名，如 `c-drive-cleaner-v1.0.0-setup.exe` 或 `c-drive-cleaner-v1.0.0-portable.zip`）
   - 点击 **Publish release**。
2. 公开免登录高速直链格式固定为：
   ```text
   https://github.com/qazmlp369/my-products-site/releases/download/<slug>-vX.Y.Z/<文件名>
   ```
   将此直链填入你介绍页的下载按钮 `href` 与下面 `products.json` 的 `downloadUrl`。

### 第 4 步：更新 `products.json` 并 `git push` 自动部署上线

1. 打开 `D:\my-products-site\products.json`，在 `products` 数组中更新已有条目（如 `c-drive-cleaner`）或追加一条新对象：

```json
{
  "id": "c-drive-cleaner",
  "name": "C盘空间清理工具",
  "version": "v1.0.0",
  "status": "live",
  "platforms": ["Windows"],
  "accent": "#4F7DF3",
  "softBg": "#E8F0FF",
  "icon": "cleaner",
  "tagline": "一句话核心卖点（15字以内）",
  "summary": "2 句话详细介绍产品解决的痛点与核心特性。",
  "highlights": [
    "核心亮点 1",
    "核心亮点 2",
    "核心亮点 3",
    "核心亮点 4"
  ],
  "entryUrl": "./apps/c-drive-cleaner/",
  "entryLabel": "查看详情与演示",
  "downloadUrl": "https://github.com/qazmlp369/my-products-site/releases/download/c-drive-cleaner-v1.0.0/c-drive-cleaner-v1.0.0.exe",
  "downloadLabel": "下载 Windows 版 (.exe · xx MB)",
  "updatedAt": "2026-12-08"
}
```

**字段说明**：
- `status`：`"live"`（显示绿色已上线徽章）或 `"coming-soon"`（显示紫色筹备中徽章）
- `platforms`：数组，可选 `"Android"` / `"Windows"` / `"macOS"` / `"Web"`（用于首页顶部筛选胶囊）
- `icon`：内置图标支持 `"tally"` / `"cleaner"` / `"default"`；如需自定义图标，可新增 `"iconPath": "./apps/<slug>/icon.svg"`（优先于 `icon` 显示）
- `downloadUrl`：可为空字符串 `""`（按钮自动显示为灰色敬请期待）；填入直链后自动显示可点击下载按钮。

2. （可选）同步更新 `D:\my-products-site\app.js` 顶部的 `FALLBACK_MANIFEST` 以支持直接双击本地 `index.html` 预览。
3. 验证 JSON 与 JS 无语法错误后，执行提交与推送：

```powershell
Set-Location D:\my-products-site
# 1. 校验 products.json 格式合法
node -e "JSON.parse(require('fs').readFileSync('products.json','utf8')); console.log('products.json OK')"

# 2. 检查仅改动了预期文件（严禁混入大体积安装包或密钥）
git status

# 3. 提交并推送至 GitHub（自动部署上线）并同步备份至 Gitee
git add -A
git commit -m "feat(<slug>): 上线 <产品名> vX.Y.Z 介绍页与下载链接"
git push origin main
git push gitee main
```

4. **上线验收**：
   - 等待约 30～60 秒，访问 `https://qazmlp369.github.io/my-products-site/` 确认首页已渲染你的新产品卡片且状态为「已上线」；
   - 点击卡片跳转 `https://qazmlp369.github.io/my-products-site/apps/<slug>/`，确认样式、图片、交互与下载按钮全部正常、控制台无 404 报错。

---

## 4. 给用户的转发提示词模板（发给下一个智能体直接用）

> 把下面这段话直接发给开发「C盘空间清理软件」的另一个智能体即可：
>
> ```text
> 请阅读 D:\my-products-site\AGENT_DEPLOY_GUIDE.md，帮我为刚做好的「C盘空间清理工具」制作一个高颜值的纯静态产品介绍与下载网页，按文档规范放到 D:\my-products-site\apps\c-drive-cleaner\，把安装包上传到该 GitHub 仓库的 Releases 获取公开直链，更新 D:\my-products-site\products.json（将 status 改为 live），然后 git push 到 main 分支自动部署上线并验收线上链接。
> ```

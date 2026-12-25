# Liquid Glass 交互式个人简历与作品集模板

一个**零构建依赖、单文件配置驱动**的交互式个人简历与作品集静态网站模板。  
采用 **Liquid Glass 液态玻璃质感 + 动态极光背景 + 暗黑 / 瓷白双画廊主题**，无需安装 Node.js 或任何前端框架，直接修改 `js/profile.config.js` 并双击 `index.html` 即可本地预览，上传 GitHub Pages 即可永久免费托管。

> **在线模板演示（不含任何个人信息）**：  
> 👉 [https://candy-985.github.io/interactive-resume-template/](https://candy-985.github.io/interactive-resume-template/)

---

## 核心视觉与交互特性

1. **暗黑画廊 / 瓷白画廊双主题切换**：支持右上角一键切换并自动记忆偏好（`localStorage`），动态极光球（Aurora Mesh）透过毛玻璃折射，支持 `prefers-reduced-motion` 无障碍降级。
2. **悬浮毛玻璃导航栏 + 阅读进度条 + Scroll-Spy**：滚动时顶部渐变进度条实时更新、导航锚点自动高亮、超屏自动弹出「返回顶部」按钮。
3. **非对称编辑感 Hero + 自动轮播实机舞台**：左侧展示身份标签、个人简介、4 宫格档案卡与一键复制联系方式；右侧内置带进度条自动轮播预览舞台（悬停暂停、点击切换）。
4. **光标追踪微光卡片（Spotlight Sheen）**：所有主卡片均支持鼠标移动时的实时液态反光跟随。
5. **旗舰作品交替影院展示（01 模块）**：支持左右反转布局、金色高亮展板、缩略图切换、主图全屏灯箱放大、**多章节联动切换器**、可选**扫码体验二维码栏**与标签条。
6. **可选双渠道影响力矩阵（02 模块）**：支持展示自媒体账号、技术博客或 GitHub 开源数据（含 5 格汇总 KPI、协同占比条、增长折线徽章与一键复制 ID）；不需要时一行配置即可隐藏。
7. **生态作品 Bento 画廊（03 模块）**：支持按领域标签瞬时筛选、实时统计显示数量，空分组自动隐藏，支持右侧嵌入迷你扫码框。
8. **交付方法论 + 可交互荣誉证书弹窗 + 技术栈矩阵（04 模块）**：点击任意荣誉弹出液态玻璃详情模态框，支持高清证书展示、底部证书缩略图直跳、全屏二次放大、键盘 `←` / `→` 切换与 `ESC` 分层关闭。
9. **一键复制联系方式 + 轻提示 Toast**：手机号、微信号、邮箱、账号 ID 点击即复制，手机端与桌面端完整响应式适配。

---

## 3 步快速生成你的专属简历网站

### 第 1 步：获取模板

- **方式 A（推荐）**：点击本仓库右上角绿色按钮 **`Use this template` → `Create a new repository`**，一键复制到你自己的 GitHub 账号下。
- **方式 B**：点击 **`Code` → `Download ZIP`** 下载到本地解压，或执行：
  ```bash
  git clone https://github.com/Candy-985/interactive-resume-template.git my-resume
  ```

### 第 2 步：替换你的内容与图片

你只需要关注两个地方：

1. **编辑 `js/profile.config.js`**：全站所有文案、指标、链接、荣誉证书、技术栈均集中在这一个文件中，并配有详细中文注释。
   - 支持轻量行内语法：`**加粗文字**`、`` `行内代码` ``、`\n`（换行）。
   - 示例中带有 `demoToast` 字段的链接点击会弹出示例提示；替换为你的真实链接后**删除 `demoToast` 即可正常跳转**。
   - **按需隐藏模块**：如果不需要某个板块（例如没有自媒体或开源数据矩阵），只需把对应模块的 `enabled: true` 改为 `enabled: false`，页面内容与顶部导航栏会自动同步隐藏。
2. **放入你的图片到 `assets/` 目录**：
   - 将项目截图、二维码、荣誉证书放入 `assets/`（建议 JPG 或 WebP 格式），然后在 `js/profile.config.js` 中替换对应的 `./assets/placeholders/xxx.svg` 路径即可。
   - **推荐图片比例**：
     - 旗舰作品主图 / 缩略图：`16:9` 横图（如 `1280×720` 或 `1600×900`，建议单张 `< 300KB`）
     - 生态画廊卡片封面：`16:9` 横图
     - 二维码：`1:1` 正方形 PNG
     - 荣誉证书：横竖版皆可，弹窗自动保持完整比例居中展示

### 第 3 步：本地预览 & 免费发布到 GitHub Pages

1. **本地预览**：直接双击 `index.html` 在浏览器中打开即可（无需启动本地服务器，也无跨域报错）。
2. **免费上线（GitHub Pages）**：
   - 将修改后的代码推送到你的 GitHub 仓库（如 `my-resume`）。
   - 打开仓库的 **`Settings` → `Pages`**。
   - 在 **Build and deployment → Source** 中选择 **`Deploy from a branch`**，分支选 **`main`**、目录选 **`/ (root)`**，点击 **Save**。
   - 等待约 1 分钟，即可通过 `https://<你的GitHub用户名>.github.io/<仓库名>/` 分享你的在线交互简历！

---

## 懒人技巧：用 AI 1 分钟帮你填好简历

你可以直接把**你现有的 PDF/Word 简历内容**连同本仓库的 `js/profile.config.js` 发给任意 AI 助手，并附上这段提示词：

```text
请根据我下面提供的个人简历信息，直接帮我改写 `js/profile.config.js`：
1. 保持文件原有的结构、字段名和 `window.PROFILE_CONFIG = { ... }` 格式不变；
2. 保留 `**加粗**` 与 `` `代码` `` 排版风格，把所有占位文案替换为我的真实经历、项目亮点与数据；
3. 如果我的简历里没有自媒体/开源频道数据，请把 `creatorMatrix.enabled` 设为 `false`；
4. 所有真实链接移除 `demoToast` 字段；暂缺截图的项目先保留 `./assets/placeholders/...` 占位路径并在注释里提醒我稍后替换；
5. 直接输出完整的 `js/profile.config.js` 代码，不要省略。
```

---

## 目录结构

```text
interactive-resume-template/
├── index.html                  # 页面骨架、荣誉弹窗与全屏灯箱结构
├── css/
│   └── style.css               # 完整 Liquid Glass 双主题样式与响应式规则
├── js/
│   ├── profile.config.js       # ⭐ 唯一需要修改的简历数据配置文件
│   └── app.js                  # 零依赖页面渲染与 9 大交互模块逻辑
├── assets/
│   ├── README.md               # 图片尺寸与替换说明
│   └── placeholders/           # 内置轻量矢量占位图（项目图 / 二维码 / 示例证书）
├── .nojekyll                   # 确保 GitHub Pages 静态资源完整直出
├── LICENSE                     # MIT 开源协议（可自由复用与修改）
└── README.md                   # 本使用文档
```

---

## 进阶自定义

- **切换默认主题**：在 `js/profile.config.js` 中修改 `site.defaultTheme` 为 `"light"` 或 `"dark"`。
- **自定义配色**：打开 `css/style.css` 顶部的 `:root` 与 `[data-theme="light"]` 变量区，修改 `--gold`、`--mint`、`--bg` 即可整体换肤。
- **删减荣誉证书**：在 `credentials.honors` 数组中增删对象即可；不带 `certImg` 的荣誉条目弹窗会自动切换为简洁文字详情卡片，如果所有荣誉均无证书图，右上角「查看证书」按钮会自动隐藏。

---

## 开源协议

本项目基于 [MIT License](./LICENSE) 开源，欢迎自由复刻、修改并用于个人求职、竞赛申报或作品集展示。

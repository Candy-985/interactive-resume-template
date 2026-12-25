/**
 * ============================================================================
 * 交互式个人简历与作品集配置文件（唯一需要编辑的文件）
 * ============================================================================
 * 使用说明：
 * 1. 修改下方文本、指标、链接与图片路径，保存后刷新 index.html 即可预览。
 * 2. 支持轻量行内格式：**加粗文字**、`行内代码`、\n（换行）。
 * 3. 任意模块不想展示时，将该模块的 `enabled` 改为 `false` 即可自动隐藏并同步导航栏。
 * 4. 带有 `demoToast` 的示例链接点击后会弹出提示；替换为真实网址时删除 `demoToast` 即可正常跳转。
 */

window.PROFILE_CONFIG = {
  // ================= 基础站点信息 =================
  site: {
    title: "林星河 LIN XINGHE · 交互式个人简历与作品集",
    description: "全栈研发与交互设计个人作品集：实时 3D 交互、AI 工程落地、开源生态与学术履历。",
    defaultTheme: "dark", // 可选："dark"（暗黑画廊）或 "light"（瓷白画廊）
  },

  // ================= 顶部悬浮导航栏 =================
  nav: {
    monogram: "LX",       // 品牌小方标缩写（建议 1~2 个字符）
    name: "林星河",        // 导航栏主名称
    enName: "LIN XINGHE", // 导航栏英文/拼音副标（小屏自动隐藏）
    secondaryAction: {
      label: "GitHub ↗",
      href: "https://github.com/your-username",
      demoToast: "示例链接：请在 js/profile.config.js 中替换为你的 GitHub 主页地址",
    },
    primaryAction: {
      label: "▶ 在线体验作品",
      href: "#flagship", // 可改为外部作品直玩链接，如 "https://your-demo.example.com"
    },
  },

  // ================= 首屏 HERO 区域 =================
  hero: {
    statusPill: "示例大学 · 计算机科学实验班 · 202X 级本科",
    name: "林星河",
    enName: "LIN XINGHE",
    role: "全栈研发工程师 · 实时 3D 交互 · 开源作者",
    bio: "专注 **AI 工程 × 实时图形与全栈产品落地**，能够独立完成「**需求建模 → 前端交互 / 后端服务 → 自动化测试与上线运维**」全链路交付，累计落地 **10+ 个** 可在线访问的交互作品与开源工具，持续输出高质量技术实践。",

    // 个人档案 4 宫格（支持 2 或 4 项；type: "contact" 用于一键复制联系方式）
    dossier: [
      {
        label: "ACADEMIC / RANK",
        value: "GPA 3.9+ · 专业前 3% · 综测第一",
        highlight: true,
      },
      {
        label: "TOP HONORS",
        value: "国家级学科竞赛一等奖 · 校级特等奖学金",
        highlight: true,
      },
      {
        label: "FOCUS & INTERESTS",
        value: "全栈 Web 工程 · 实时图形渲染\nAI Agent 工作流 · 嵌入式 / 跨端系统",
      },
      {
        type: "contact",
        label: "DIRECT CONTACT（点击复制）",
        items: [
          { label: "138-0000-0000", value: "138-0000-0000", toast: "已复制示例手机号 138-0000-0000" },
          { label: "WX your_wechat_id", value: "your_wechat_id", toast: "已复制示例微信号 your_wechat_id" },
          { label: "hello@example.com", value: "hello@example.com", toast: "已复制示例邮箱 hello@example.com" },
        ],
      },
    ],

    // 首屏按钮组（style 可选："primary" | "gold" | "subtle"）
    actions: [
      {
        label: "▶ 浏览核心旗舰作品",
        href: "#flagship",
        style: "primary",
      },
      {
        label: "▶ 在线 Demo 入口",
        href: "https://example.com/demo-live",
        style: "gold",
        demoToast: "示例入口：请在 js/profile.config.js 中替换为你的在线 Demo 地址",
      },
      {
        label: "荣誉与技术栈 ↓",
        href: "#credentials",
        style: "subtle",
      },
    ],

    // 右侧自动轮播实机舞台（支持 2~4 个展示项，悬停自动暂停）
    stage: {
      intervalMs: 5600,
      ctaLabel: "立即查看 ↗",
      slides: [
        {
          tabTitle: "项目一 · 3D 引擎",
          tabSub: "120 FPS · WebGL2",
          barLabel: "LIVE PREVIEW · REALTIME 3D ENGINE",
          title: "《项目名称一 · 实时 3D 交互引擎》v2.0",
          meta: "自定义着色器管线 · 零依赖静态部署 · 桌面/移动双端适配",
          img: "./assets/placeholders/project-01-main.svg",
          href: "#flagship",
        },
        {
          tabTitle: "项目二 · 交互叙事",
          tabSub: "多章节 · 双端体验",
          barLabel: "LIVE PREVIEW · INTERACTIVE GALLERY",
          title: "《项目名称二 · 多章节沉浸式交互画廊》",
          meta: "场景切换叙事 · 触控与重力交互 · 支持移动端扫码直达",
          img: "./assets/placeholders/project-02-main.svg",
          href: "#flagship",
        },
        {
          tabTitle: "项目三 · AI 平台",
          tabSub: "多 Agent · 自动化",
          barLabel: "LIVE PREVIEW · AI WORKFLOW PLATFORM",
          title: "《项目名称三 · 多 Agent 协同与自动化编排》",
          meta: "可视化任务编排 · 端到端回归测试 · 完整开源文档",
          img: "./assets/placeholders/project-03-main.svg",
          href: "#flagship",
        },
      ],
    },
  },

  // ================= 首屏下方 4 格核心数据带 =================
  statRibbon: [
    {
      num: "3.92",
      tone: "gold", // 可选："gold" | "mint" | ""
      label: "学业绩点与专业排名",
      sub: "专业前 3% · 多次获得国家/校级奖学金",
    },
    {
      num: "120 FPS",
      tone: "mint",
      label: "实时交互实测帧率",
      sub: "纯前端零外链运行 · 自动化回归零报错",
    },
    {
      num: "10 万+",
      tone: "gold",
      label: "社区传播与开源影响",
      sub: "跨平台累计互动 · 开源 Star 与技术专栏",
    },
    {
      num: "10+ / 20+",
      tone: "",
      label: "落地作品与开源组件",
      sub: "涵盖 3D 交互、全栈应用与工程效率工具",
    },
  ],

  // ================= 01 核心旗舰作品模块 =================
  flagship: {
    enabled: true,
    navLabel: "旗舰作品",
    kicker: "01 · FEATURED WORKS",
    kickerTone: "", // 可选：""（金色）或 "mint"
    title: "三大核心旗舰作品",
    desc: "点击缩略图切换实机画面，点击主图全屏放大，支持直达在线体验与源码仓库。",
    items: [
      // --- 旗舰作品 01 ---
      {
        plateLabel: "PLATE 01",
        indexLabel: "FLAGSHIP 01 · THREE.JS / WEBGL2",
        badge: { text: "120 FPS · 零报错", tone: "mint" },
        title: "《代表项目一 · 实时三维交互系统》v2.0",
        subtitle: "高性能 Web 端 3D 渲染与物理交互架构示例",
        reversed: false,
        featured: false,
        gallery: [
          {
            src: "./assets/placeholders/project-01-main.svg",
            thumbLabel: "主视觉",
            caption: "项目一 · 主场景实时渲染画面（点击全屏放大）",
            capTag: "WebGL2 · 120 FPS",
            capTagTone: "mint",
          },
          {
            src: "./assets/placeholders/project-01-b.svg",
            thumbLabel: "核心管线",
            caption: "自定义 Shader 着色器与交互节点细节",
            capTag: "GLSL · PBR",
            capTagTone: "mint",
          },
          {
            src: "./assets/placeholders/project-01-c.svg",
            thumbLabel: "性能基准",
            caption: "多端帧率监控与自动化压测回归面板",
            capTag: "0 Errors",
            capTagTone: "gold",
          },
        ],
        specs: [
          { value: "120 / 90 FPS", label: "桌面 / 移动端帧率", tone: "mint" },
          { value: "85K 面", label: "精细模型 · 优化拓扑" },
          { value: "20+ 模块", label: "可复用开源工具沉淀", tone: "gold" },
        ],
        description:
          "用一到两句话概括这个项目的**核心定位、解决的问题与落地形态**。支持直接写入技术亮点与可量化指标，方便面试官或合作方在 10 秒内看懂项目含金量。",
        points: [
          "**架构与核心技术**：简述你在渲染、算法、前后端架构或数据流水线中独立攻克的难点与创新实现。",
          "**质量保障与线上表现**：说明自动化测试覆盖、性能压测结果、真实用户量或社区反馈数据。",
        ],
        actions: [
          {
            label: "▶ 在线体验 Demo ↗",
            href: "https://example.com/project-1",
            style: "primary",
            demoToast: "示例链接：请在 js/profile.config.js 中替换为项目一的在线体验地址",
          },
          {
            label: "▸ 移动端预览 ↗",
            href: "https://example.com/project-1-mobile",
            style: "subtle",
            demoToast: "示例链接：请在 js/profile.config.js 中替换为移动端预览地址",
          },
          {
            label: "GitHub 源码 ↗",
            href: "https://github.com/your-username/project-1",
            style: "subtle",
            demoToast: "示例链接：请在 js/profile.config.js 中替换为你的开源仓库链接",
          },
        ],
      },

      // --- 旗舰作品 02（左右反转 + 金色高亮 + 5 章节联动切换器 + 二维码栏）---
      {
        plateLabel: "PLATE 02",
        indexLabel: "FLAGSHIP 02 · INTERACTIVE EXPERIENCE",
        badge: { text: "多端上线 · 特色展板", tone: "gold" },
        title: "《代表项目二 · 沉浸式交互叙事作品》",
        subtitle: "反向布局金色高亮卡片 · 支持章节切换器与扫码体验栏",
        reversed: true,  // 开启左右反转布局（文字在左，画廊在右）
        featured: true,  // 开启金色液态玻璃高亮边框与配色
        gallery: [
          {
            src: "./assets/placeholders/project-02-main.svg",
            thumbLabel: "主场景",
            caption: "序幕画廊 · 主界面与沉浸式入口",
            capTag: "单人 / 协作双版",
            capTagTone: "gold",
          },
          {
            src: "./assets/placeholders/project-02-b.svg",
            thumbLabel: "交互关卡",
            caption: "核心交互场景 · 支持点击下方章节标签联动预览",
            capTag: "Interactive",
            capTagTone: "gold",
          },
          {
            src: "./assets/placeholders/project-02-c.svg",
            thumbLabel: "协作模式",
            caption: "双端同步 / 分屏协作视图展示",
            capTag: "Cross-Device",
            capTagTone: "mint",
          },
        ],
        // 可选：多章节 / 多模块联动切换器（不需要时删掉 chapters 字段即可）
        chapters: [
          {
            tab: "01 场景一",
            thumbIndex: 0,
            detail: "**第一章节 · 场景导入**：在此介绍第一个核心功能模块、故事关卡或产品阶段的设计亮点与交互细节。",
          },
          {
            tab: "02 场景二",
            thumbIndex: 1,
            detail: "**第二章节 · 核心体验**：点击不同标签时会自动联动切换上方缩略图，非常适合展示多阶段/多版本作品。",
          },
          {
            tab: "03 场景三",
            thumbIndex: 2,
            detail: "**第三章节 · 视觉与反馈**：可以突出关键动画、音效反馈、数据可视化或移动端手势适配体验。",
          },
          {
            tab: "04 场景四",
            thumbIndex: 1,
            detail: "**第四章节 · 工程优化**：介绍资源压缩、离线缓存、首屏加载速度优化等关键工程指标。",
          },
          {
            tab: "05 协作版",
            thumbIndex: 2,
            detail: "**扩展形态（`v2.0`）**：展示多人联机、移动端小程序或插件生态等衍生版本的亮点能力。",
          },
        ],
        specs: [
          { value: "4 幕 + 扩展", label: "完整交互流程设计", tone: "gold" },
          { value: "< 6 MB", label: "轻量离线单页包体" },
          { value: "双端适配", label: "桌面键鼠 + 移动触控", tone: "mint" },
        ],
        description:
          "展示你最具创意或设计辨识度的代表作品。如果作品已上线**小程序、App 或移动端 Web**，可以保留下方的二维码栏，方便访客扫码直达；如果不需要，删除 `qrBar` 字段即可自动隐藏。",
        points: [
          "**版本 A（`demo-solo`）**：说明核心个人体验版的功能完备度、交互创新与性能表现。",
          "**版本 B（`demo-coop`）**：说明多人协作版、移动端适配版或服务端扩展能力。",
        ],
        // 可选：扫码体验栏（不需要时删除 qrBar 字段即可）
        qrBar: {
          items: [
            {
              src: "./assets/placeholders/qr-demo-a.svg",
              alt: "版本 A 示例二维码",
              lightboxCaption: "示例二维码 A：请在 assets/ 中替换为你的小程序或体验链接二维码",
            },
            {
              src: "./assets/placeholders/qr-demo-b.svg",
              alt: "版本 B 示例二维码",
              lightboxCaption: "示例二维码 B：点击二维码支持全屏高清放大扫码",
            },
          ],
          title: "手机扫码真机体验（点击二维码可全屏放大）",
          subtitle: "左：版本 A `app-demo-a` ｜ 右：版本 B `app-demo-b`",
        },
        actions: [
          {
            label: "▶ 浏览器体验主版本 ↗",
            href: "https://example.com/project-2-solo",
            style: "gold",
            demoToast: "示例链接：请在 js/profile.config.js 中替换为你的项目二在线地址",
          },
          {
            label: "▸ 查看设计文档 / 协作版 ↗",
            href: "https://example.com/project-2-duo",
            style: "subtle",
            demoToast: "示例链接：请在 js/profile.config.js 中替换为你的文档或协作版链接",
          },
        ],
      },

      // --- 旗舰作品 03（带模块标签条 Pill Strip）---
      {
        plateLabel: "PLATE 03",
        indexLabel: "FLAGSHIP 03 · FULL-STACK & AI WORKFLOW",
        badge: { text: "全栈平台 · 自动化流水线", tone: "" },
        title: "《代表项目三 · 智能工作流与协同平台》",
        subtitle: "模块化全栈系统架构 · 支持多模块标签条展示",
        reversed: false,
        featured: false,
        gallery: [
          {
            src: "./assets/placeholders/project-03-main.svg",
            thumbLabel: "系统总览",
            caption: "平台总览 · 工作流编排与节点状态监控",
            capTag: "Multi-Agent",
            capTagTone: "gold",
          },
          {
            src: "./assets/placeholders/project-03-b.svg",
            thumbLabel: "核心模块",
            caption: "插件化执行器与可视化调试面板",
            capTag: "TypeScript",
            capTagTone: "mint",
          },
          {
            src: "./assets/placeholders/project-03-c.svg",
            thumbLabel: "线上指标",
            caption: "自动化回归测试与生产监控看板",
            capTag: "CI/CD Verified",
            capTagTone: "mint",
          },
        ],
        specs: [
          { value: "5 大模块", label: "端到端闭环架构", tone: "gold" },
          { value: "99.9%", label: "自动化回归通过率" },
          { value: "< 120ms", label: "核心链路响应延迟", tone: "mint" },
        ],
        // 可选：模块/关卡/特性标签条
        tags: [
          "01 需求解析",
          "02 任务编排",
          "03 并行执行",
          "04 自动化校验",
          "05 一键发布",
        ],
        points: [
          "**核心架构设计**：介绍前后端技术选型、关键数据结构或状态同步机制，以及你负责的核心模块占比。",
          "**可验证的工程成果**：列出上线规模、效率提升幅度（如**提速 60%**）、开源贡献或自动化测试覆盖情况。",
        ],
        actions: [
          {
            label: "▶ 访问在线平台 ↗",
            href: "https://example.com/project-3",
            style: "primary",
            demoToast: "示例链接：请在 js/profile.config.js 中替换为你的项目三在线链接",
          },
          {
            label: "查看架构文档 ↗",
            href: "https://example.com/project-3-docs",
            style: "subtle",
            demoToast: "示例链接：请在 js/profile.config.js 中替换为你的文档或源码链接",
          },
        ],
      },
    ],
  },

  // ================= 02 影响力 / 双渠道数据矩阵（可选模块） =================
  // 如果你没有自媒体账号、技术专栏或开源影响数据，可将 enabled 改为 false 一键隐藏整个板块
  creatorMatrix: {
    enabled: true,
    navLabel: "影响矩阵",
    kicker: "02 · IMPACT & CONTENT MATRIX",
    kickerTone: "",
    title: "开源生态与内容影响力矩阵",
    desc: "支持展示自媒体双号数据、开源社区影响、技术博客或产品运营指标（不需要可关闭）。",

    // 顶部 5 格汇总 KPI
    kpis: [
      { value: "10 万+", label: "累计互动 / 获赞", tone: "gold" },
      { value: "3,200+", label: "关注者 / 订阅", tone: "mint" },
      { value: "500 万+", label: "累计阅读 / 播放", tone: "" },
      { value: "1,500+", label: "开源 Star / 收藏", tone: "" },
      { value: "60+ 篇", label: "公开作品与文章", tone: "gold" },
    ],

    // 协同占比条（可选，不需要可删除 ratioBar 字段）
    ratioBar: {
      label: "**双渠道协同结构**：**主阵地 A**（广域科普与技术传播 · 72%）× **垂直展厅 B**（硬核源码与深度项目 · 28%）",
      badge: "VERIFIED METRICS",
      segments: [
        { percent: 72, tone: "gold" },
        { percent: 28, tone: "mint" },
      ],
    },

    // 双卡片详细数据
    channels: [
      {
        tone: "gold", // "gold" 或 "mint"
        avatar: "A",
        name: "主阵地 · 技术频道",
        role: "技术科普 × 实战复盘（支持抖音 / B站 / 小红书）",
        copyBadge: {
          label: "ID 100000001 ⎘",
          value: "100000001",
          toast: "已复制示例频道 ID 100000001",
        },
        stats: [
          { value: "8.2 万", label: "累计获赞", highlight: true },
          { value: "2,400", label: "订阅粉丝" },
          { value: "420 万+", label: "累计阅读/播放", highlight: true },
          { value: "36", label: "公开内容" },
        ],
        highlights: [
          {
            title: "代表爆款文章 / 视频一（高互动率与收藏比）↗",
            href: "https://example.com/post-1",
            demoToast: "示例链接：替换为你的代表内容原文/原片地址",
            metric: "260 万播 · 5.4 万赞",
            percent: 100,
          },
          {
            title: "深度专题二《AI 工程实战与工具链拆解》↗",
            href: "https://example.com/post-2",
            demoToast: "示例链接：替换为你的专题内容链接",
            metric: "98 万播 · 1.6 万赞",
            percent: 74,
          },
          {
            title: "方法论分享三《从零上线一个实时交互网站》↗",
            href: "https://example.com/post-3",
            demoToast: "示例链接：替换为你的方法论文章/视频链接",
            metric: "42 万播 · 6,800 赞",
            percent: 48,
          },
          {
            title: "系列复盘四《黑客松 48 小时极速交付记录》",
            metric: "20 万播 · 3,200 赞",
            percent: 34,
          },
        ],
        footer: {
          linkLabel: "访问主阵地主页 ↗",
          linkHref: "https://example.com/channel-a",
          demoToast: "示例链接：请在 js/profile.config.js 中替换为你的真实主页地址",
          note: "高收藏 · 高转发互动",
        },
      },
      {
        tone: "mint",
        avatar: "OS",
        name: "开源主页 · 项目展厅",
        sparkBadge: "持续增长", // 可选：带上升折线图标的增长标签
        role: "GitHub 开源仓库 · 3D / 全栈项目演示阵地",
        copyBadge: {
          label: "@your-username ⎘",
          value: "@your-username",
          toast: "已复制示例账号 @your-username",
        },
        stats: [
          { value: "1,500+", label: "累计 Star", highlight: true },
          { value: "800+", label: "关注者" },
          { value: "24", label: "公开仓库", highlight: true },
          { value: "100+", label: "技术社群" },
        ],
        highlights: [
          {
            title: "开源项目一：交互式简历与作品集模板 ↗",
            href: "https://example.com/repo-1",
            demoToast: "示例链接：替换为你的开源项目链接",
            metric: "620 Stars",
            percent: 94,
          },
          {
            title: "开源项目二：WebGL / WebGPU 着色器实验合集 ↗",
            href: "https://example.com/repo-2",
            demoToast: "示例链接：替换为你的开源项目链接",
            metric: "480 Stars",
            percent: 82,
          },
          {
            title: "开源项目三：多 Agent 自动化测试脚本库 ↗",
            href: "https://example.com/repo-3",
            demoToast: "示例链接：替换为你的开源项目链接",
            metric: "310 Stars",
            percent: 68,
          },
          {
            title: "工程专栏：自动化部署与性能优化笔记 ↗",
            href: "https://example.com/blog",
            demoToast: "示例链接：替换为你的技术博客链接",
            metric: "20+ 篇长文",
            percent: 58,
          },
        ],
        footer: {
          linkLabel: "访问开源主页 ↗",
          linkHref: "https://github.com/your-username",
          demoToast: "示例链接：请在 js/profile.config.js 中替换为你的 GitHub 主页",
          note: "点击条目直达项目仓库",
        },
      },
    ],
  },

  // ================= 03 作品生态 Bento 画廊（带分类筛选） =================
  ecosystem: {
    enabled: true,
    navLabel: "作品生态",
    kicker: "03 · PROJECTS, EXPERIMENTS & PROTOTYPES",
    kickerTone: "mint",
    title: "交互作品 · 可视化实验与全栈应用生态",
    desc: "支持按领域瞬时筛选，可自由增删卡片数量与分类标签。",
    countLabelPrefix: "显示",
    countLabelSuffix: "项落地作品",

    // 筛选标签栏（第一项 key 保持 "all"）
    filters: [
      { key: "all", label: "全部作品" },
      { key: "3d", label: "3D 与可视化" },
      { key: "shader", label: "图形实验" },
      { key: "tool", label: "互动与工具" },
      { key: "ai", label: "AI 全栈应用" },
    ],

    // 分组网格（支持 columns: 2 或 3；某分组下没有匹配筛选的卡片时会自动整组隐藏）
    groups: [
      {
        columns: 2,
        equalTopHeight: true, // 桌面端首行等高对齐
        items: [
          {
            categories: ["3d", "tool"],
            img: "./assets/placeholders/eco-01.svg",
            imgAlt: "互动粒子实验作品",
            imgPill: "WEB + MOBILE",
            href: "https://example.com/eco-1",
            demoToast: "示例链接：替换为你的在线演示地址",
            // 可选：右侧迷你扫码框（不需要时删除 miniQr 字段即可恢复整宽图片）
            miniQr: {
              src: "./assets/placeholders/qr-demo-c.svg",
              alt: "移动端扫码体验示例",
              lightboxCaption: "示例移动端二维码：点击支持全屏高清放大",
              caption: "手机扫码\n体验移动端版",
            },
            tag: "CANVAS 2D 物理引擎 · 双端状态同步",
            title: "《生态作品一 · 实时物理光影交互实验》",
            desc: "支持在卡片右侧嵌入二维码扫码框，适合同时具备**桌面 Web 版**与**手机扫码版**的创意交互作品或小程序项目。",
            footerLinks: [
              { label: "▶ 在线体验 ↗", href: "https://example.com/eco-1", demoToast: "示例链接：替换为在线体验链接" },
              { label: "GitHub 源码 ↗", href: "https://github.com/your-username/eco-1", demoToast: "示例链接：替换为源码仓库链接" },
            ],
          },
          {
            categories: ["3d"],
            img: "./assets/placeholders/eco-02.svg",
            imgAlt: "三维数字孪生示例",
            imgPill: "BLENDER · 4K DEMO",
            href: "https://example.com/eco-2",
            demoToast: "示例链接：替换为你的作品展示地址",
            tag: "三维场景重建 · 交互式导览",
            title: "《生态作品二 · 建筑级 3D 数字孪生漫游》",
            desc: "介绍建模精度、光照烘焙、网页端轻量化加载与漫游导览方案，展示跨学科的视觉还原与工程交付能力。",
            footerLinks: [
              { label: "▶ 开源工程仓库 ↗", href: "https://github.com/your-username/eco-2", demoToast: "示例链接：替换为你的仓库地址" },
              { label: "▶ 观看演示视频 ↗", href: "https://example.com/eco-2-video", accent: "gold", demoToast: "示例链接：替换为演示视频链接" },
            ],
          },
        ],
      },
      {
        columns: 2,
        items: [
          {
            categories: ["shader", "3d"],
            img: "./assets/placeholders/eco-03.svg",
            imgAlt: "程序化图形实验 A",
            imgPill: "WGSL · 60 FPS",
            href: "https://example.com/eco-3",
            demoToast: "示例链接：替换为你的图形实验地址",
            tag: "WEBGPU + SHADER · 程序化生成",
            title: "图形实验《程序化光影几何场景 A》",
            desc: "纯代码驱动实时渲染与音频节奏联动，零外部模型依赖，探索实时图形与生成艺术边界。",
            footerLinks: [
              { label: "▶ 查看演示 ↗", href: "https://example.com/eco-3", demoToast: "示例链接：替换为演示链接" },
            ],
            footerNote: "纯代码 3D",
          },
          {
            categories: ["shader", "3d"],
            img: "./assets/placeholders/eco-04.svg",
            imgAlt: "程序化图形实验 B",
            imgPill: "SHADER LAB",
            href: "https://example.com/eco-4",
            demoToast: "示例链接：替换为你的图形实验地址",
            tag: "REALTIME RENDERING · 后期管线",
            title: "图形实验《城市光影与体积云着色器 B》",
            desc: "自研多通道后期光学管线、水面反射与动态运镜控制，实现电影级实时画面质感。",
            footerLinks: [
              { label: "▶ 查看演示 ↗", href: "https://example.com/eco-4", demoToast: "示例链接：替换为演示链接" },
            ],
            footerNote: "一镜到底",
          },
        ],
      },
      {
        columns: 3,
        items: [
          {
            categories: ["tool"],
            img: "./assets/placeholders/eco-05.svg",
            imgAlt: "轻量单页互动作品",
            imgPill: "SINGLE-FILE H5",
            href: "https://example.com/eco-5",
            demoToast: "示例链接：替换为你的项目地址",
            tag: "零依赖单文件 · 极速加载",
            title: "《轻量交互小品 / 开源组件 A》",
            desc: "单文件零外部依赖，适合展示你的创意机制原型、浏览器扩展或高复用前端组件。",
            footerLinks: [
              { label: "▶ 在线体验 ↗", href: "https://example.com/eco-5", demoToast: "示例链接：替换为在线体验链接" },
              { label: "源码 ↗", href: "https://github.com/your-username/eco-5", demoToast: "示例链接：替换为源码链接" },
            ],
          },
          {
            categories: ["tool", "ai"],
            img: "./assets/placeholders/eco-06.svg",
            imgAlt: "AI 交互工具应用",
            imgPill: "AI MINI APP",
            href: "https://example.com/eco-6",
            demoToast: "示例链接：替换为你的项目地址",
            tag: "LLM 评测 · 趣味交互",
            title: "《AI 智能审校与评测工具》",
            desc: "将大模型能力与轻量游戏化交互结合，支持快速触发边界用例与上下文压测体验。",
            footerLinks: [
              { label: "▶ 在线体验 ↗", href: "https://example.com/eco-6", demoToast: "示例链接：替换为在线体验链接" },
              { label: "源码 ↗", href: "https://github.com/your-username/eco-6", demoToast: "示例链接：替换为源码链接" },
            ],
          },
          {
            categories: ["tool"],
            img: "./assets/placeholders/eco-07.svg",
            imgAlt: "黑客松原型库",
            imgPill: "PROTOTYPE LAB",
            tag: "48H 黑客松 × 创意原型",
            title: "《黑客松创意原型合集》",
            desc: "汇总历次黑客松与个人实验的灵感原型，展示从 0 到 1 快速验证想法的执行力。",
            footerLabel: "原创原型库",
            footerLabelAccent: "gold",
            footerNote: "Canvas / Web",
          },
        ],
      },
      {
        columns: 2,
        items: [
          {
            categories: ["ai"],
            img: "./assets/placeholders/eco-08.svg",
            imgAlt: "AI 公益与无障碍 Web 应用",
            imgPill: "AI ACCESSIBILITY",
            imgPosition: "center top",
            href: "https://example.com/eco-8",
            demoToast: "示例链接：替换为你的 AI 应用在线地址",
            tag: "AI FOR GOOD · 无障碍辅助应用",
            title: "《AI 辅助沟通与无障碍 Web 应用》",
            desc: "面向真实社会需求设计，支持将零散输入快速整理为清晰自然的表达并一键语音播报，体现技术温度与产品同理心。",
            footerLinks: [
              { label: "▶ 在线体验应用 ↗", href: "https://example.com/eco-8", demoToast: "示例链接：替换为你的应用链接" },
            ],
            footerNote: "AI Web",
          },
          {
            categories: ["ai"],
            img: "./assets/placeholders/eco-09.svg",
            imgAlt: "轻量创意生成工具",
            imgPill: "CREATIVE TOOL",
            imgPosition: "center top",
            tag: "多模板引擎 · 安全合规链路",
            title: "《轻量化创意内容生成工具》",
            desc: "内置多套精选模板与一键导出能力，集成内容合规检测与极速前端渲染，满足高频轻量创作需求。",
            footerLabel: "已上线运行",
            footerLabelAccent: "gold",
            footerNote: "Mini App",
          },
        ],
      },
    ],
  },

  // ================= 04 学术背景、交付方法与技术栈 =================
  credentials: {
    enabled: true,
    navLabel: "背景与技术栈",
    kicker: "04 · BACKGROUND & ENGINEERING",
    kickerTone: "",
    title: "学术背景 · 交付方法与全栈技术矩阵",
    desc: "扎实的专业基础、清晰的工程交付方法论与全链路技术落地能力。",

    // 顶部 3 步方法论卡片（不需要时将数组设为空 [] 即可隐藏）
    methodology: [
      {
        step: "STEP 01 · SPEC & DESIGN",
        title: "需求拆解与架构规格先行",
        desc: "在编码前明确核心目标、数据结构与视觉规范，将高频工程流程沉淀为可复用的模块化模板与文档。",
      },
      {
        step: "STEP 02 · RAPID FULL-STACK BUILD",
        title: "AI 协同研发与端到端交付",
        desc: "结合现代 AI 编程工具链高效推进前后端开发、交互细节打磨与性能优化，确保快速产出可演示版本。",
      },
      {
        step: "STEP 03 · AUTOMATED QA",
        title: "自动化回归与零报错验收",
        desc: "通过无头浏览器回归测试、响应式多端校验与性能监控，保证线上版本稳定流畅、零控制台报错。",
      },
    ],

    // 左侧：教育背景与可交互荣誉证书面板
    education: {
      panelTitle: "教育背景与核心荣誉",
      period: "202X – PRESENT",
      institution: "示例大学 · 计算机科学实验班 · 计算机科学与技术（202X 级本科）",
      majorFocus: "主修方向：数据结构与算法、计算机图形学、人工智能系统、全栈 Web 工程与嵌入式开发",
      certGalleryBtnTemplate: "查看 {count} 份高清证书 ↗", // 自动统计带证书图片的荣誉数量
    },

    // 荣誉与证书列表（点击任意项均可弹出 Liquid Glass 详情弹窗；带 certImg 的项会显示证书图并出现在底部缩略图栏）
    honors: [
      {
        id: "rank",
        listTitle: "学业成绩 & 综合测评双第一（专业前 3%）",
        listBadge: "GPA 3.92 · 专业第 1",
        listBadgeTone: "gold",
        modalLevel: "GPA 3.92 · 专业第 1",
        modalBadgeTone: "gold",
        modalTitle: "专业学业与综合测评综合第一",
        certImg: "", // 无证书图片时，弹窗自动切换为紧凑文字详情视图
        desc: "在校期间始终保持拔尖的学业与综合素养，在核心专业课、课程设计与跨学科工程项目中均取得优异成绩。",
        details: [
          ["院校与学院", "示例大学 · 计算机学院"],
          ["专业年级", "计算机科学与技术 · 202X 级"],
          ["平均学分绩点", "GPA 3.92 / 4.0"],
          ["学业 / 综测排名", "专业前 3% · 综测第 1"],
          ["核心方向", "全栈工程 · 实时图形 · AI 应用"],
        ],
      },
      {
        id: "scholarship",
        listTitle: "202X–202X 学年校级特等奖学金 & 优秀学生标兵",
        listBadge: "双项荣誉",
        listBadgeTone: "gold",
        modalLevel: "校级特等奖学金",
        modalBadgeTone: "gold",
        modalTitle: "202X–202X 学年特等奖学金与学术表彰",
        certImg: "./assets/placeholders/cert-03.svg",
        certThumbTitle: "校级特等奖学金",
        certThumbSub: "综合测评优异 · CERT-2026-0003",
        desc: "凭借优异的学业表现、高水平学科竞赛获奖以及突出的工程创新成果，获评年度最高等级奖学金与优秀学生表彰。",
        details: [
          ["获奖者", "示例大学 · 林星河"],
          ["荣誉等级", "校级特等奖学金 · 优秀学生"],
          ["证书编号", "CERT-2026-0003"],
          ["颁发单位", "示例大学教务处"],
          ["颁发时间", "2026 年 5 月"],
        ],
      },
      {
        id: "national-contest",
        listTitle: "全国大学生创新建模与工程竞赛",
        listBadge: "国家级一等奖",
        listBadgeTone: "gold",
        modalLevel: "国家级一等奖",
        modalBadgeTone: "gold",
        modalTitle: "202X 全国大学生创新建模与工程竞赛",
        certImg: "./assets/placeholders/cert-01.svg",
        certThumbTitle: "全国创新建模竞赛",
        certThumbSub: "国家级一等奖 · CERT-2026-0001",
        desc: "围绕复杂工程优化与数据建模赛题，独立负责核心算法设计、代码实现与可视化报告撰写，斩获国家级一等奖。",
        details: [
          ["获奖团队", "示例大学 · 林星河 等"],
          ["奖项等级", "本科生组 国家级一等奖"],
          ["证书编号", "CERT-2026-0001"],
          ["发证单位", "示例赛事全国组委会"],
          ["颁发时间", "2026 年 8 月"],
        ],
      },
      {
        id: "provincial-algo",
        listTitle: "高校算法设计与程序设计挑战赛",
        listBadge: "省级一等奖",
        listBadgeTone: "mint",
        modalLevel: "省级一等奖",
        modalBadgeTone: "mint",
        modalTitle: "202X 高校算法设计与程序设计挑战赛",
        certImg: "./assets/placeholders/cert-02.svg",
        certThumbTitle: "算法设计挑战赛",
        certThumbSub: "省级一等奖 · CERT-2026-0002",
        desc: "在限时高强度算法竞赛中完成图论、动态规划与数值优化等核心赛题求解，以优异排名获得省级一等奖。",
        details: [
          ["获奖者", "示例大学 · 林星河"],
          ["参赛组别 / 奖项", "本科组 · 省级一等奖"],
          ["证书编号", "CERT-2026-0002"],
          ["主办单位", "示例学术竞赛委员会"],
          ["颁发时间", "2026 年 6 月"],
        ],
      },
      {
        id: "hackathon",
        listTitle: "全国大学生黑客松创新应用大赛",
        listBadge: "最佳工程奖",
        listBadgeTone: "mint",
        modalLevel: "最佳工程奖",
        modalBadgeTone: "mint",
        modalTitle: "全国大学生黑客松创新应用大赛",
        certImg: "",
        desc: "48 小时内从零完成 AI 交互产品架构、前后端联调与线上部署，凭借极高的完成度与现场演示表现斩获最佳工程奖。",
        details: [
          ["赛事级别", "全国高校黑客松"],
          ["奖项等级", "最佳工程实现奖"],
          ["核心职责", "全栈架构 · 前端交互 · 现场演示"],
        ],
      },
      {
        id: "opensource",
        listTitle: "年度开源社区新锐贡献者",
        listBadge: "社区荣誉",
        listBadgeTone: "",
        modalLevel: "开源社区荣誉",
        modalBadgeTone: "mint",
        modalTitle: "年度开源社区新锐贡献者",
        certImg: "",
        desc: "持续维护多个高质量开源模板与效率工具，积极参与社区 Issue 讨论、PR 审核与中文技术文档建设。",
        details: [
          ["贡献领域", "Web 交互 · 自动化工具 · 文档生态"],
          ["代表成果", "多个开源项目与可复用工程模板"],
        ],
      },
    ],

    // 右侧：多维技术栈矩阵
    techStack: {
      panelTitle: "全栈工程技术栈矩阵",
      subtitle: "END-TO-END PIPELINE",
      rows: [
        { tag: "3D", tone: "gold", items: "Three.js · WebGL2 · WebGPU · GLSL / WGSL · 实时交互渲染" },
        { tag: "FE", tone: "gold", items: "TypeScript · React / Vue · Canvas 2D · 现代响应式 CSS" },
        { tag: "AI", tone: "mint", items: "LLM 应用开发 · 多 Agent 工作流编排 · Prompt 工程与评测" },
        { tag: "BE", tone: "", items: "Node.js · Python · FastAPI / NestJS · WebSocket 实时通信" },
        { tag: "DB", tone: "", items: "PostgreSQL · Redis · 对象存储 · 静态站点 CDN 加速" },
        { tag: "DCC", tone: "", items: "Blender · 建模与烘焙 · Figma UI/UX 交互原型设计" },
        { tag: "QA", tone: "mint", items: "Playwright 端到端自动化测试 · 性能基准分析 · CI/CD" },
        { tag: "DEV", tone: "", items: "Git · Docker · Linux · GitHub Actions 自动化部署" },
      ],
    },
  },

  // ================= 底部联系栏 =================
  footer: {
    name: "林星河 · LIN XINGHE",
    tagline: "全栈研发 · 实时交互系统 · 开源项目作者",
    items: [
      { type: "copy", label: "TEL 138-0000-0000 ⎘", value: "138-0000-0000", toast: "已复制示例手机号 138-0000-0000" },
      { type: "copy", label: "WX your_wechat_id ⎘", value: "your_wechat_id", toast: "已复制示例微信号 your_wechat_id" },
      { type: "copy", label: "hello@example.com ⎘", value: "hello@example.com", toast: "已复制示例邮箱 hello@example.com" },
      {
        type: "link",
        label: "GitHub ↗",
        href: "https://github.com/your-username",
        demoToast: "示例链接：请在 js/profile.config.js 中替换为你的 GitHub 主页",
      },
      {
        type: "link",
        label: "技术博客 ↗",
        href: "https://example.com/blog",
        demoToast: "示例链接：请在 js/profile.config.js 中替换为你的博客或社媒主页",
      },
    ],
  },
};

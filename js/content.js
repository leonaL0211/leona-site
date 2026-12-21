/* ============================================================
   LEONA LIU · 网站内容总表
   换内容只改这个文件。标了 TODO 的都是占位，等素材替换。
   图片/视频放在 /media/ 下，这里写相对路径即可。
   ============================================================ */
window.SITE = {
  name: "Leona Liu",
  nameZh: "刘力源",
  role: "Creative × Brand × AI",
  city: "Shanghai",
  year: "2027",
  email: "badyuanzi416@gmail.com",
  portrait: "media/portrait-hd.webp", // 工牌照片 800×1000；media 是长期缓存，换图要换文件名
  presentFor: "DIY 品牌视觉 · 2026.12.22", // 演示模式封面右下角，换公司时改这里

  // 关于我（首页 About 区 & 演示模式第 2 页共用）
  about: {
    claim: ["Creative by nature.", "Strategic by practice."],
    zh: "用角色和视觉，把品牌的故事讲给对的人。",
    bio: [
      "我是刘力源，一个在上海做品牌视觉与内容的设计师。目前在捷成消费品 Wellness 市场部实习，参与 Vita Coco、巴黎水与圣培露三个国际饮品品牌的内容策划、IP 开发、达人合作与渠道视觉，单篇视频曝光 321 万+。",
      "我习惯先找用户洞察，再落到视觉和内容：原创 IP《三只鹦鹉的生活诗》让我学会经营一个角色，联合主创的两本绘本让我走完了商业出版的全流程，用 AI 独立做出 COMI，则把我的设计从画面延伸到了产品。",
    ],
    experience: [
      { time: "2026.07 — 至今", title: "多品牌营销实习", org: "捷成消费品（中国）· Wellness 市场部",
        line: "Vita Coco 椰子水 · Perrier 巴黎水 · S.Pellegrino 圣培露",
        tags: ["内容策划", "小椰子 IP", "达人合作", "渠道视觉", "数据复盘"] },
      { time: "2026 — 至今", title: "AI 产品设计与开发", org: "COMI · 个人项目",
        line: "多模型共享记忆工具，从 0 到 1 完成定义、设计与开发",
        tags: ["产品定义", "UI 设计", "品牌宣传片", "Vibe Coding"] },
      { time: "2025 — 至今", title: "原创 IP 主创与内容运营", org: "《三只鹦鹉的生活诗》",
        line: "“一颗汤圆”小红书 + 抖音双平台",
        tags: ["角色体系", "漫画叙事", "包装衍生", "账号运营"] },
      { time: "2023 — 至今", title: "出版与商业插画", org: "安徽少年儿童出版社 · 中国日报",
        line: "联合主创《超级游戏力》系列绘本 2 册 · 《三只鹦鹉的生活诗》出版筹备中 · 药食同源系列插画",
        tags: ["绘本", "商业插画"] },
    ],
    education: [
      { time: "2024 — 2027", school: "四川美术学院", degree: "硕士 · 美术与书法（美术教育与社会美育方向）" },
      { time: "2019 — 2020", school: "佛罗伦萨美术学院", degree: "插画专业 · 交换" },
      { time: "2017 — 2021", school: "四川美术学院", degree: "本科 · 艺术教育" },
    ],
    highlights: [
      { big: "2 册", text: "联合主创《超级游戏力》系列绘本，海外版权由美国圣智集团购买，输出新加坡" },
      { big: "5,000+", text: "原创 IP 双平台粉丝（小红书 + 抖音）" },
      { big: "6 万+", text: "累计获赞与收藏" },
      { big: "BIBF", text: "国际插画比赛包装赛道入围（长名单）" },
    ],
    focus: ["品牌视觉", "内容增长", "AI 创意应用"],
    skills: ["品牌主视觉", "IP 设计", "视觉叙事", "AIGC 工作流", "内容策划", "数据复盘", "交互设计", "Vibe Coding"],
    tools: ["Figma", "Photoshop", "Illustrator", "Procreate", "Midjourney", "Nano Banana", "ChatGPT", "Claude"],
  },

  // 大数字区：只放核实过的数
  stats: [
    { value: 321, suffix: "万+", label: "单篇视频曝光", note: "Vita Coco 品牌小号 · 职场主题原创视频" },
    { value: 202, suffix: "万+", label: "单篇视频观看", note: "同上" },
    { value: 53.9, suffix: "%", decimals: 1, label: "完播率", note: "同上" },
    { value: 1.38, suffix: "万+", decimals: 2, label: "单篇总互动", note: "同上" },
  ],

  // 洞洞板目录：每个挂件 = 一个板块
  // kind: key 钥匙牌 | frame 亚克力展示框 | id 证件卡套 | oval 椭圆吊牌 | note 纸质吊签 | mail 航空信封
  board: [
    { kind: "key", no: "01", title: "About Me", zh: "个人简介", href: "#about" },
    { kind: "frame", no: "02", title: "COMI", zh: "AI 陪伴产品 · 长期记忆", href: "#comi", mascot: "media/comi/mascot.webp",
      list: ["产品定义与设计", "长期记忆机制", "品牌宣传片"] },
    { kind: "id", no: "03", title: "Brand Cases", zh: "国际消费品牌营销", href: "#brand", sub: "Vita Coco · Perrier · S.Pellegrino" },
    { kind: "oval", no: "04", title: "Illustration", zh: "插画 · 出版 · 原创 IP", href: "#art", chips: ["原创 IP", "绘本", "包装", "商业插画"] },
    { kind: "mail", no: "05", title: "Contact", zh: "带走名片", href: "#contact" },
  ],
  legend: { title: "Leona Liu Portfolio", sub: "Where brand meets AI.", claim: ["Brands,", "Stories", "& <em>AI visuals.</em>"] },

  // 作品索引（首页列表 & 详情）
  projects: [
    {
      id: "comi",
      no: "01",
      title: "COMI",
      line: "换个模型，接着聊。",
      tags: ["AI 产品", "品牌宣传片", "交互设计"],
      year: "2026",
      cover: "media/comi-film-poster.jpg",
      video: "media/comi-film.mp4",
    },
    {
      id: "vitacoco",
      no: "02",
      title: "Vita Coco × 小椰子",
      line: "TODO 一句观点式标题（例：让品牌账号有一张会被记住的脸）",
      tags: ["品牌内容", "IP 开发", "社媒运营"],
      year: "2026",
      cover: null, // TODO
    },
    {
      id: "perrier",
      no: "03",
      title: "Perrier × S.Pellegrino",
      line: "TODO 一句观点式标题",
      tags: ["达人合作", "渠道视觉", "项目协调"],
      year: "2026",
      cover: null, // TODO
    },
    {
      id: "parrots",
      no: "04",
      title: "三只鹦鹉的生活诗",
      line: "把日常，画成能生长的角色。",
      tags: ["原创 IP", "插画", "包装", "内容运营"],
      year: "2025—",
      cover: null, // TODO
    },
    {
      id: "illustration",
      no: "05",
      title: "插画与出版",
      line: "TODO 一句观点式标题",
      tags: ["绘本", "商业插画", "中国日报"],
      year: "2023—",
      cover: null, // TODO
    },
  ],

  // 03 Brand Cases 入口：三张品牌卡叠在一起，点最前面那张 → 往下滑、叠回最后
  // tone 决定卡片颜色：blue Vita Coco / green(白底绿字) Perrier / pink S.Pellegrino；case 对应下面的案例
  brands: [
    { tone: "blue", no: "01", cat: "Coconut Water", name: "Vita Coco", zh: "椰子水 · 小椰子 IP",
      line: "账号、IP、数据与品牌协作，一条内容链路跑通。",
      rows: [["Role", "内容运营 / 品牌 IP"], ["Peak", "321.49 万曝光 · 202.72 万观看"]], case: "vitacoco" },
    { tone: "green", no: "02", cat: "Sparkling Mineral Water", name: "Perrier", zh: "巴黎水 · 圣诞 DIY",
      line: "让一瓶气泡水，成为节日创作的一部分。",
      rows: [["Role", "参与活动策划 / 节日内容创意"], ["Theme", "圣诞 DIY · 瓶身装饰"]], case: "perrier" },
    { tone: "pink", no: "03", cat: "Sparkling Natural Mineral Water", name: "S.Pellegrino", zh: "圣培露 · 山姆渠道",
      line: "从达人筛选到内容发布，推进种草内容落地。",
      rows: [["Role", "项目执行主导 / 达人合作"], ["Channel", "山姆会员店 · 小红书"]], case: "spellegrino" },
  ],
  // 两项案例下方的补充说明（不单独做成项目）
  brandSupport: {
    t: "日常品牌传播支持",
    d: "此外，我也参与双品牌的日常传播执行，包括达人资源筛选、合作合同流程跟进、产品与物料寄送协调，以及部分视频剪辑工作，支持不同传播任务持续推进。",
  },

  /* ----------------------------------------------------------
     03 Brand Cases · 圣培露 S.Pellegrino（主导执行）
     图片在 media/brands/：Brief 为圆圆独立撰写；聊天截图已隐去达人昵称、头像与收件信息
     不放未经提供的达人数量 / 曝光 / 互动 / 销售数据
     ---------------------------------------------------------- */
  spellegrino: {
    chapters: ["概览", "我的工作", "Brief", "沟通与审核"],
    title: "山姆渠道<br>小红书<em>达人推广</em>",
    sub: "从达人筛选到内容发布，推进品牌种草内容落地。",
    lead: "lead", tags: ["项目执行主导", "达人合作", "内容审核"],
    overview: "围绕圣培露气泡水在山姆渠道的推广需求，我主导小红书达人合作与内容落地，负责达人筛选、沟通与寄样，向达人提供内容创作要求，并跟进稿件审核、修改与发布。",
    work: [
      { k: "达人筛选与合作沟通", t: "根据活动需求筛选达人，沟通合作安排与内容要求，协调产品寄送，为后续拍摄与发布做好准备。" },
      { k: "创作指引与内容审核", t: "向达人提供内容简报，明确需要传递的产品信息与拍摄要求；审核图文或视频稿件，反馈修改意见，跟进内容调整。" },
      { k: "发布协调与进度跟进", t: "跟进各位达人的拍摄、交稿、修改与发布节点，协调过程中出现的问题，推进内容按计划上线。" },
    ],
    flow: ["达人筛选", "合作沟通", "寄样", "内容简报", "稿件审核", "发布上线"],
    summary: "这项工作让我完整负责了从达人接洽到内容发布的执行流程，也让我更熟悉如何把品牌需求转化为创作者能够理解和落实的内容要求。",
    brief: {
      line: "Brief 由我独立撰写与制作：把品牌需求整理成达人一看就能开拍的内容要求。",
      pages: [
        { img: "sp-brief-1", k: "封面", t: "上市时间 · 合作形式 · 寄送数量" },
        { img: "sp-brief-2", k: "合作说明", t: "产品、合作方式、发布时间与三选一内容角度" },
        { img: "sp-brief-3", k: "产品卖点", t: "三大卖点 + 可直接参考的 social 话术" },
        { img: "sp-brief-4", k: "内容建议", t: "推荐场景、拍摄建议、必带话题与注意事项" },
      ],
    },
    chats: [
      { img: "sp-chat-1", k: "发送 Brief", t: "确认合作形式与产品数量" },
      { img: "sp-chat-2", k: "说明合作方式", t: "回应达人关于投流的疑问" },
      { img: "sp-chat-3", k: "审核初稿", t: "确认风格，约定发布节点" },
    ],
    chatNote: "已隐去达人昵称、头像与收件信息",
  },

  /* ----------------------------------------------------------
     03 Brand Cases · 巴黎水 Perrier（参与策划）
     图片为团队素材：只标注为「活动创意示意」「DIY 样品展示」，不写成个人独立设计
     ---------------------------------------------------------- */
  perrier: {
    chapters: ["概览", "创意思路", "活动落地", "我的工作"],
    title: "圣诞主题<br><em>DIY</em> 达人内容策划",
    sub: "让一瓶气泡水，成为节日创作的一部分。",
    lead: "part", tags: ["参与活动策划", "节日内容创意", "达人执行支持"],
    overview: "参与巴黎水圣诞主题达人活动策划，将产品与节日手工创作结合。通过随产品提供 DIY 材料，让达人在拍摄中亲手装饰瓶身，围绕产品创作具有圣诞氛围的内容。",
    idea: "瓶身可以承载花环、圣诞树、帽子与围巾等节日装饰。通过 DIY 的参与方式，为达人提供具体的创作起点，让产品自然进入节日布置与手作场景，也为不同创作者保留自由发挥的空间。",
    diy: [
      { img: "pr-diy-1", k: "圣诞树" },
      { img: "pr-diy-2", k: "花环 · 毛线帽" },
      { img: "pr-diy-3", k: "毛线帽 · 围巾" },
      { img: "pr-diy-4", k: "毛线帽 · 围巾" },
    ],
    launch: {
      line: "活动最后以 Perrier巴黎水 官方小红书笔记上线：《巴黎水双口味玻璃瓶DIY教程》。圣诞款的三种装饰，每一种都配了材料清单和分步做法，让「瓶身就是画布」的想法，变成大家照着就能做的教程。",
      post: { img: "pr-post", k: "官方小红书笔记 · 巴黎水双口味玻璃瓶 DIY 教程" },
      tuts: [
        { img: "pr-tut-1", k: "Sapin de Noël · 圣诞树", t: "彩色毛球 · 扭扭棒 · 瓶口灯" },
        { img: "pr-tut-2", k: "Couronne · 圣诞冠环", t: "迷你圣诞帽 · 彩色毛球 · 扭扭棒" },
        { img: "pr-tut-3", k: "Trio Chalet · 木屋三人组", t: "迷你圣诞帽 · 迷你围巾 · 烫金圣诞贴" },
      ],
      note: "图片来自 Perrier巴黎水 官方小红书 · 团队成果",
    },
    work: [
      { k: "参与主题与创作方式讨论", t: "参与圣诞活动策划，围绕「产品＋手工材料」的组合，讨论达人如何通过 DIY 完成节日主题拍摄。" },
      { k: "配合达人与物料准备", t: "配合推进达人筛选、手工材料准备及寄送安排，让创意方案具备实际执行条件。" },
    ],
    summary: "这次项目中，我参与了从节日主题到达人创作方式的具体化过程：把一个活动想法转化为可以寄送、动手制作和拍摄的内容素材。",
  },

  /* ----------------------------------------------------------
     03 Brand Cases · Vita Coco 浮窗：六个章节，底部导航点过去
     数字口径与作品集一致（小红书后台，截图时累计）；图片在 media/coco/
     ---------------------------------------------------------- */
  vitacoco: {
    chapters: ["概览", "小椰子", "内容系统", "爆款", "双账号", "品牌协作"],
    overview: {
      org: "JEBSEN · VITA COCO",
      role: "市场部实习 · Vita Coco · 2026.07 — 至今",
      practice: [
        { k: "内容运营", t: "双账号运营、选题策划与日常发布" },
        { k: "品牌 IP", t: "“小椰子”角色内容与系列化延展" },
        { k: "数据与迭代", t: "内容表现复盘，调整选题策略" },
        { k: "品牌协作", t: "KOC / PR 流程、创作者推广、线下活动" },
      ],
      flow: [
        { k: "账号运营", t: "稳定发声 · 内容实验" },
        { k: "内容生产", t: "选题 · 拍摄 · 制作" },
        { k: "IP 表达", t: "小椰子 · 系列内容" },
        { k: "数据复盘", t: "表现分析 · Insight" },
        { k: "品牌协作", t: "KOC · Creator · 线下" },
      ],
    },
    ip: {
      line: "Vita Coco 原本是一个产品品牌。我发掘并完善了“小椰子”的角色表达，让它替打工人说话：上班的情绪、日常的场景、热点的梗，顺便聊聊椰子水。",
      emo: [
        { img: "emo-jail", cap: "被捉回来上班" },
        { img: "emo-work", cap: "打工中" },
        { img: "emo-password", cap: "密码错误" },
        { img: "emo-typing", cap: "盯着屏幕" },
        { img: "emo-offwork", cap: "准点下班" },
        { img: "emo-confused", cap: "大脑宕机" },
      ],
    },
    system: {
      series: [
        { img: "s-mydr", k: "摸鱼达人" },
        { img: "s-gwjj", k: "工位交际蝶" },
        { img: "s-zdxb", k: "准点下班" },
        { img: "s-hyys", k: "会议隐身" },
        { img: "s-ddlzs", k: "DDL 战神" },
        { img: "s-bgbw", k: "表格霸王" },
      ],
      stickers: [
        { img: "st-qidai", k: "好期待" },
        { img: "st-banzhuan", k: "努力搬砖中" },
      ],
    },
    hit: {
      img: "v-password",
      big: [
        { v: 321.49, u: "万", l: "曝光" },
        { v: 202.72, u: "万", l: "观看" },
      ],
      small: [
        { v: "12.9%", l: "封面点击率" },
        { v: "53.9%", l: "全片完播率" },
        { v: "9,820", l: "点赞" },
        { v: "1,383", l: "收藏" },
      ],
      steps: [
        { k: "接手账号", t: "以办公室日常与打工人情绪作为内容切入点。" },
        { k: "主导创作", t: "把“同事请假 × 电脑密码”做成场景化笑点。" },
        { k: "跟踪数据", t: "跟踪观看、互动与涨粉，支持后续选题判断。" },
      ],
      src: "数据来源：小红书单条笔记后台（截图时累计）",
    },
    accounts: [
      { k: "官方账号 · Official", name: "VITACOCO", role: "承接品牌表达", pts: ["品牌内容输出", "Global 内容本地化", "官方语气与视觉统一"], fans: "5,221", likes: "2 万", prof: "acct-official" },
      { k: "小号 · Sub-account", name: "奥黛丽 Co 本", role: "验证内容方向", pts: ["热点内容测试", "打工人语境", "IP / 创意内容实验"], fans: "360", likes: "1.5 万", prof: "acct-sub", videos: ["v-attitude", "v-third"] },
    ],
    growth: [
      { k: "曝光数", v: "330.2 万", d: "+11316%" },
      { k: "观看数", v: "202.5 万", d: "+39830%" },
      { k: "封面点击率", v: "12.8%", d: "+6%" },
    ],
    collab: {
      chain: ["达人筛选", "合作邀约", "寄样", "内容审核", "发布", "数据回收"],
      koc: "长期接触部门 KOC / PR 流程，参与复盘讨论，了解从达人筛选到数据回收的完整链路。",
      creator: "我自己的账号也接过品牌合作：把品牌需求翻译成用户愿意看的原生内容。",
      cases: [
        { img: "creator-reach", k: "传播规模", nums: "6.2 万浏览 · 3,376 赞 · 1,286 收藏" },
        { img: "creator-engage", k: "互动密度", nums: "4,040 浏览 · 534 赞 · 互动率 17.5%" },
      ],
      offline: "参与 Bundaberg × Vita Coco 联名线下活动的现场内容采集，把产品露出和互动氛围转成后续的社交素材。",
    },
  },

  /* ----------------------------------------------------------
     02 COMI 浮窗：八个章节，底部导航一页页点过去（第 1 章是小电脑短片，写在 index.html 里）
     内容口径与 pm.leona-liu.com 一致；状态标签：done 已实现 / designed 已设计 / explore 探索中
     原则：先看图，再看字；每张卡一句话
     ---------------------------------------------------------- */
  comi: {
    site: "https://pm.leona-liu.com",
    chapters: ["短片", "样子", "桌宠", "问题", "能力", "记忆", "测试", "决策"],
    ui: {
      line: "温柔不是装饰，而是让每一次打开、输入和等待都更自然。",
      screens: [
        { k: "welcome", cap: "欢迎页" },
        { k: "menu", cap: "更多菜单" },
        { k: "aboutme", cap: "关于你" },
      ],
    },
    pet: {
      states: [
        { gif: "typing", k: "思考中", old: "Loading 菊花", now: "打字" },
        { gif: "celebrate", k: "回答完成", old: "消息推送", now: "雀跃蹦跳" },
        { gif: "melt-error", k: "API 失败", old: "Error 弹窗", now: "趴下" },
      ],
      idle: ["bounce", "peek", "coffee-break", "sleepy"],
    },
    why: {
      cards: [
        { k: "用户困扰", t: "每换一个 AI，都要重新介绍一遍自己。" },
        { k: "产品问题", t: "AI 只为单次会话优化，没有跨时间的理解。" },
        { k: "设计问题", t: "怎样记住有用的上下文，又不变成负担？" },
      ],
      principle: "让个人记忆属于用户，而不是属于某一个模型。",
    },
    features: [
      { s: "done", t: "关于你", d: "自动沉淀记忆，可查看、编辑、删除。" },
      { s: "done", t: "对话内切换模型", d: "GPT 聊到一半，换 Claude 接着说。" },
      { s: "done", t: "跨对话共享记忆", d: "Claude 记下的偏好，GPT 也读得到。" },
      { s: "explore", t: "多模型交叉验证", d: "让分歧可见，再依据证据收敛。" },
    ],
    memory: {
      steps: ["用户消息", "读取记忆", "组装上下文", "生成回复", "提取长期信息", "创建 / 更新 / 忽略", "写入记忆库"],
      actions: [
        { k: "创建", t: "明确表达、可长期复用的新信息" },
        { k: "更新", t: "用户纠正了已有的事实" },
        { k: "忽略", t: "临时情绪、一次性任务、重复信息" },
      ],
    },
    test: {
      who: ["P1 重度陪伴 + 工作", "P2 AI 新用户", "P3 轻度聊天", "P4 重度多模型"],
      evidence: [
        { img: "memory", k: "记忆控制", t: "修正记忆需要两条路径：对话里纠正，记忆库里改。" },
        { img: "context", k: "共享上下文", t: "要延续的是结论和初心，不是全部聊天记录。" },
        { img: "companion", k: "陪伴体验", t: "表情包、短回复让它像活人，但挂件不能挡字。" },
      ],
      signals: [
        { big: "25", t: "人主动私信问怎么做" },
        { big: "340+", t: "点赞" },
        { big: "120+", t: "收藏" },
      ],
    },
    decisions: [
      { k: "下线", t: "“小屋”功能", from: "日记共写空间", to: "对话里自然沉淀" },
      { k: "隐身", t: "摘要功能", from: "前台摘要卡片", to: "后台静默处理" },
      { k: "收敛", t: "视觉风格", from: "强少女风", to: "中性偏女性化" },
    ],
    principle: "每一次迭代都在问：这个功能，让用户离 AI 更近了，还是更远了？",
    stack: ["PWA", "Claude API", "Claude Code", "Figma MCP", "Codex", "Clawd on desk"],
  },

  /* ----------------------------------------------------------
     04 插画浮窗：顶部三个入口 + 各自的内容
     ready: false 的入口会显示"整理中"，素材到了改成 true 并补内容
     ---------------------------------------------------------- */
  art: {
    entries: [
      { id: "parrots", no: "01", kind: "原创 IP", title: "三只鹦鹉把生活烘焙成诗", en: "Life Poetry of Three Parrots",
        thumb: "media/parrots/cover-night.webp", ready: true },
      { id: "books", no: "02", kind: "出版绘本", title: "《超级游戏力》系列", en: "Picture Books",
        thumb: "media/books/bath-thumb.webp", ready: true },
      { id: "chinadaily", no: "03", kind: "特约插画", title: "中国日报特约插画", en: "China Daily",
        thumb: "media/cdaily/chenpi.webp", ready: true },
      { id: "munch", no: "04", kind: "IP 孵化", title: "味蕾奇遇记", en: "Munch Monsters",
        thumb: "media/books/munch-thumb.webp", ready: true },
    ],

    parrots: {
      year: "2025—",
      title: ["三只鹦鹉", "把生活烘焙成诗"],
      en: "Life Poetry of Three Parrots · Illustrated Short Poems",
      line: "牡丹鹦鹉绿豆、虎皮鹦鹉汤圆、玄凤鹦鹉茉莉，三只性格各异的鸟，把日常里的小事画成一首首短诗。",
      facts: [
        { big: "5,000+", text: "粉丝 · 小红书 + 抖音" },
        { big: "6 万+", text: "累计赞藏" },
        { big: "BIBF", text: "烘焙主题包装入围 2026 国际插画比赛包装赛道长名单" },
        { big: "出版", text: "图书筹备中" },
      ],
      // 手风琴轮播：每一条是一个系列，展开后显示该系列的全部作品，点图放大
      series: [
        { en: "Characters", zh: "角色档案", desc: "三只鸟的身份卡：名字、星座、MBTI 和爱好，先把性格立住。",
          images: [
            { src: "media/parrots/id-lvdou.webp", cap: "绿豆 · 牡丹鹦鹉" },
            { src: "media/parrots/id-tangyuan.webp", cap: "汤圆 · 虎皮鹦鹉" },
            { src: "media/parrots/id-moli.webp", cap: "茉莉 · 玄凤鹦鹉" },
          ] },
        { en: "At Home", zh: "宅家小像", desc: "三只鸟各自的宅家时刻，一只一张小像。",
          images: [
            { src: "media/parrots/home-1.webp", cap: "绿豆的宅家时刻" },
            { src: "media/parrots/home-2.webp", cap: "汤圆的宅家时刻" },
            { src: "media/parrots/home-3.webp", cap: "茉莉的宅家时刻" },
          ] },
        { en: "Rooms", zh: "生活小屋", desc: "浴室、厨房、卧室，三只鸟一起过日子的房间。",
          images: [
            { src: "media/parrots/room-bath.webp", cap: "浴室" },
            { src: "media/parrots/room-kitchen.webp", cap: "厨房" },
            { src: "media/parrots/room-bed.webp", cap: "卧室" },
          ] },
        { en: "Life Poetry", zh: "生活诗", desc: "椭圆画框里的三首小诗：合奏、雨天、相伴。",
          images: [
            { src: "media/parrots/poem-1.webp", cap: "合奏" },
            { src: "media/parrots/poem-2.webp", cap: "雨天" },
            { src: "media/parrots/poem-3.webp", cap: "相伴" },
          ] },
        { en: "Nights", zh: "夜晚", desc: "被窝帐篷、楼梯下的夜晚、周末电影夜。",
          images: [
            { src: "media/parrots/night-1.webp", cap: "被窝帐篷" },
            { src: "media/parrots/night-2.webp", cap: "楼梯下的夜晚" },
            { src: "media/parrots/night-3.webp", cap: "电影夜" },
          ] },
        { en: "Parfum", zh: "香氛概念", desc: "给三只鸟各配一款香水：一只鸟 × 一种花，写成三张香水标签。",
          images: [
            { src: "media/parrots/parfum-1.webp", cap: "N°1 Bloom Loud · 把夜晚活成节日 · 绿豆 × 郁金香" },
            { src: "media/parrots/parfum-2.webp", cap: "N°2 Whisper in Petals · 把秘密说给铃兰听 · 汤圆 × 铃兰" },
            { src: "media/parrots/parfum-3.webp", cap: "N°3 Hold the Light · 把日常活成仪式 · 茉莉 × 百合" },
          ] },
      ],
    },

    books: {
      title: "《超级游戏力》系列绘本",
      line: "与导师联合主创《浴室里的奇妙舞会》《天线超人漫游记》。导师负责故事和排版，我负责角色设计、分镜和插画。",
      facts: ["安徽少年儿童出版社", "海外版权由美国圣智集团购买", "输出新加坡"],
      // wide: 跨页横图，两列排；其余三列排
      series: [
        { en: "The Book", zh: "封面与实体书", desc: "《浴室里的奇妙舞会》封面、出版后的实体书和展览现场。",
          images: [
            { src: "media/books/bath-cover.webp", cap: "《浴室里的奇妙舞会》封面" },
            { src: "media/books/books-photo.webp", cap: "实体书实拍" },
            { src: "media/books/books-expo.webp", cap: "展览现场" },
          ] },
        { en: "Bath Time", zh: "故事开场", desc: "不想洗澡的小女孩，和一间慢慢活过来的浴室。", wide: true,
          images: [
            { src: "media/books/bath-03.webp", cap: "《浴室里的奇妙舞会》内页 · 不想洗澡" },
            { src: "media/books/bath-04.webp", cap: "《浴室里的奇妙舞会》内页 · 走进浴室" },
            { src: "media/books/bath-05.webp", cap: "《浴室里的奇妙舞会》内页 · 沐浴露企鹅" },
            { src: "media/books/bath-06.webp", cap: "《浴室里的奇妙舞会》内页 · 冰山与海豹" },
          ] },
        { en: "Adventure", zh: "想象冒险", desc: "拖鞋变鳄鱼、浴球变海星，浴室里的东西各自去冒险。", wide: true,
          images: [
            { src: "media/books/bath-08.webp", cap: "《浴室里的奇妙舞会》内页 · 拖鞋鳄鱼" },
            { src: "media/books/bath-09.webp", cap: "《浴室里的奇妙舞会》内页 · 海边山洞" },
            { src: "media/books/bath-10.webp", cap: "《浴室里的奇妙舞会》内页 · 胡萝卜小屋" },
            { src: "media/books/bath-13.webp", cap: "《浴室里的奇妙舞会》内页 · 太空小羊" },
          ] },
        { en: "The Ball", zh: "浴室舞会", desc: "大家回到浴室，泡泡里开起一场舞会。", wide: true,
          images: [
            { src: "media/books/bath-07.webp", cap: "《浴室里的奇妙舞会》内页 · 吹风机与花洒" },
            { src: "media/books/bath-14.webp", cap: "《浴室里的奇妙舞会》内页 · 牙刷们" },
            { src: "media/books/bath-15.webp", cap: "《浴室里的奇妙舞会》内页 · 浴室舞会" },
            { src: "media/books/bath-16.webp", cap: "《浴室里的奇妙舞会》内页 · 泡泡" },
          ] },
        { en: "Cast", zh: "角色演员表", desc: "每个角色都来自浴室里的一件日用品：先画物件，再给它性格。", wide: true,
          images: [
            { src: "media/books/bath-17.webp", cap: "《浴室里的奇妙舞会》演员表 · 上" },
            { src: "media/books/bath-18.webp", cap: "《浴室里的奇妙舞会》演员表 · 下" },
          ] },
        { en: "Antenna Hero", zh: "天线超人漫游记", desc: "系列第二本：封面与内页精选跨页。", wide: true,
          images: [
            { src: "media/books/antenna-cover.webp", cap: "《天线超人漫游记》封面" },
            { src: "media/books/antenna-spreads.webp", cap: "《天线超人漫游记》内页精选跨页" },
          ] },
      ],
    },
    munch: {
      title: "《味蕾奇遇记》",
      en: "Munch Monsters · Designer Toy · Original IP",
      line: "从零孵化的原创 IP：打开冰箱找吃的小女孩，吃了辣条变成小火怪，吃了冰淇淋变成小冰怪。从角色设定、表情、三视图，到绘本叙事和手办雏形。",
      facts: ["原创 IP", "盲盒 · 设计师玩具", "角色设定 · 绘本叙事"],
      series: [
        { en: "Key Visual", zh: "主视觉", desc: "No.00 打开冰箱的小女孩，No.01 小火怪，No.02 小冰怪。", wide: true,
          images: [
            { src: "media/books/munch-1.webp", cap: "《味蕾奇遇记》主视觉 · Munch Monsters" },
          ] },
        { en: "Posters", zh: "角色海报", desc: "三款盲盒各一张海报：基础形态，和偷吃后的两种变身。",
          images: [
            { src: "media/books/munch-poster-1.webp", cap: "No.00 Midnight Snack · 午夜觅食 · 偷吃会变成小怪兽哦！" },
            { src: "media/books/munch-poster-3.webp", cap: "Spice Burst · 火焰小怪兽 · 辣条吃多会上火哦！" },
            { src: "media/books/munch-poster-2.webp", cap: "No.02 Frost Bite · 冰霜小怪物 · 冰的吃太快会冻坏哦！" },
          ] },
        { en: "Character", zh: "角色设定", desc: "三视图、表情设计和手办雏形。",
          images: [
            { src: "media/books/munch-2.webp", cap: "《味蕾奇遇记》角色三视图" },
            { src: "media/books/munch-3.webp", cap: "《味蕾奇遇记》表情设计" },
            { src: "media/books/munch-4.webp", cap: "《味蕾奇遇记》手办雏形" },
          ] },
        { en: "Story", zh: "叙事与迭代", desc: "绘本叙事内页，以及从草稿到成稿的迭代。", wide: true,
          images: [
            { src: "media/books/munch-5.webp", cap: "《味蕾奇遇记》绘本叙事内页" },
            { src: "media/books/munch-6.webp", cap: "《味蕾奇遇记》迭代过程 · 草稿 → 成稿" },
          ] },
      ],
    },
    chinadaily: {
      title: "中国日报特约插画",
      line: "为中国日报绘制的两组竖版插画：「中国智慧 · 药食同源」系列，把食材画进各自的风土和故事里；以及一组城市地标。",
      facts: ["药食同源系列 · 6 张", "城市地标系列 · 3 张"],
      series: [
        { en: "Food as Medicine I", zh: "药食同源 · 一", desc: "银杏白果、陈皮、姜糖。",
          images: [
            { src: "media/cdaily/baiguo.webp", cap: "药食同源 · 银杏白果" },
            { src: "media/cdaily/chenpi.webp", cap: "药食同源 · 陈皮" },
            { src: "media/cdaily/jiangtang.webp", cap: "药食同源 · 姜糖" },
          ] },
        { en: "Food as Medicine II", zh: "药食同源 · 二", desc: "莲子、荔枝、椰子。",
          images: [
            { src: "media/cdaily/lianzi.webp", cap: "药食同源 · 莲子" },
            { src: "media/cdaily/lizhi.webp", cap: "药食同源 · 荔枝" },
            { src: "media/cdaily/yeqing.webp", cap: "药食同源 · 椰子" },
          ] },
        { en: "Process", zh: "创作过程", desc: "以「陈皮」为例：线稿 → 上色 → 成稿。",
          images: [
            { src: "media/cdaily/step-1.webp", cap: "创作过程 · 线稿" },
            { src: "media/cdaily/step-2.webp", cap: "创作过程 · 上色" },
            { src: "media/cdaily/step-3.webp", cap: "创作过程 · 成稿" },
          ] },
        { en: "Landmarks", zh: "城市地标", desc: "兰州中山桥、布达拉宫、雷峰塔。",
          images: [
            { src: "media/cdaily/lm-lanzhou.webp", cap: "城市地标 · 兰州中山桥" },
            { src: "media/cdaily/lm-potala.webp", cap: "城市地标 · 布达拉宫" },
            { src: "media/cdaily/lm-leifeng.webp", cap: "城市地标 · 雷峰塔" },
          ] },
      ],
    },
  },

  /* ----------------------------------------------------------
     面试演示模式（present.html）页序
     type: cover | statement | story | video | stats | case | grid | end
     ---------------------------------------------------------- */
  slides: [
    {
      type: "cover",
    },
    {
      type: "statement",
      kicker: "About",
      title: "Creative by nature. Strategic by practice.",
      body: "在捷成消费品做 Vita Coco、巴黎水与圣培露的品牌内容与视觉；业余经营原创 IP《三只鹦鹉的生活诗》，联合主创两本绘本，也用 AI 独立做出了 COMI。",
    },
    {
      type: "story",
      kicker: "我也是 DIY 用户",
      title: "一台为作品集配的电脑",
      points: [
        "小白起步：让 AI 按预算推荐配置，二手配齐",
        "华硕 B460M + i5-10400F + RTX 3060",
        "BIOS 识别不到固态 → 退换致态 → 学会拆塔式散热器",
        "笔记本电池、导热片也是自己换的",
      ],
      image: null, // TODO 自己电脑的照片（可选）
    },
    {
      type: "video",
      kicker: "01 · COMI",
      title: "换个模型，接着聊。",
      src: "media/comi-film.mp4",
      poster: "media/comi-film-poster.jpg",
    },
    {
      type: "case",
      kicker: "01 · COMI",
      title: "把“记忆”做成看得见的结构",
      image: "media/comi-layers.jpg",
      points: ["对话 / 记忆 / 上下文 / 模型 分层示意", "从扁平陪伴感，到玻璃质感的发布片语言", "TODO 补一条"],
    },
    {
      type: "stats",
      kicker: "02 · Vita Coco",
      title: "一条职场视频的数据",
    },
    {
      type: "case",
      kicker: "02 · 小椰子",
      title: "TODO 小椰子 IP",
      image: null,
      points: ["从品牌视觉元素提炼角色", "人设与比例规范", "科普动画 · 9 款动态表情 · 桌宠原型"],
    },
    {
      type: "case",
      kicker: "03 · Perrier × S.Pellegrino",
      title: "TODO",
      image: null,
      points: ["10 位垂类达人筛选与合作", "天猫专供组合装视觉", "山姆渠道搭配售卖"],
    },
    {
      type: "grid",
      kicker: "04 · 三只鹦鹉的生活诗",
      title: "把日常，画成能生长的角色。",
      images: ["media/parrots/id-moli.webp", "media/parrots/poem-2.webp", "media/parrots/night-2.webp", "media/parrots/parfum-1.webp"],
    },
    {
      type: "end",
      title: "谢谢",
    },
  ],
};
